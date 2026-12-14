# Changed — Bundle Modifications Report (Part 033 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `33 / 98` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L12-L15` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L30) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L12-L15)

```diff
-   42146: (xx, Ex, Hx) => {
-     function Kx(xx) {
-       return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
-     }
+   38616: (pp, op, gp) => {
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L18` → after: `L35-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L35-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L35-L60) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L18)

```diff
-     })
+     });
+     var Zp = gp(6018);
+     async function Tp(pp, op, gp) {
+       let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const zp = Op(await pp.getItem(Zp.d, op));
+       if (null === zp || Tp()) return null;
+       const Dp = await pp.getItem(Zp.h, op);
+       return Tp() ? null : (await async function(pp) {
+         await Promise.all([pp.removeItem(Zp.d), pp.removeItem(Zp.h)])
+       }(pp).catch(gp), {
+         pack: zp,
+         source: "string" === typeof Dp ? Dp : null
+       })
+     }
+ 
+     function zp(pp) {
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L20-L179` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L62-L65) · [Before (L20-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L20-L179)

```diff
-   42086: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => jx,
-       f: () => Gx,
-       g: () => dx,
-       j: () => Yx
-     });
-     var Kx = Hx(30),
-       rx = Hx(42092),
-       vx = Hx(40091),
-       Bx = Hx(42100),
-       ox = Hx(42079),
-       fx = Hx(42103),
-       cx = Hx(42115);
- 
-     function Tx(xx) {
- ... (144 more removed lines; see GitHub link above)
+   55597: (pp, op, gp) => {
+     function Zp(pp) {
+       return null === pp.gameSource ? "player" : "customGame"
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L185-L206` → after: `L72-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L72-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L72-L141) · [Before (L185-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L185-L206)

```diff
-     var Kx = Hx(42067),
-       rx = Hx(7143),
-       vx = Hx(40091);
- 
-     function Bx() {
-       var xx;
-       const Ex = null === (xx = (0, vx.i)()) || void 0 === xx ? void 0 : xx.api.localId;
-       return void 0 === Ex || Ex === Kx.Vc ? null : String(Ex)
-     }
- 
-     function ox(xx) {
-       const Ex = (0, vx.i)();
-       if (null !== Ex) return xx(Ex);
-       let Hx = null;
-       const Kx = (0, rx.x)((() => {
-         const Ex = (0, vx.i)();
- ... (6 more removed lines; see GitHub link above)
+     const Tp = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
+ 
+     function zp(pp) {
+       return "" === pp || "string" === typeof pp && Tp.test(pp)
+     }
+ 
+     function Op(pp) {
+       return "object" === typeof pp && null !== pp && ("earth" === pp.type || Object.entries(pp).every((pp => {
+         let [op, gp] = pp;
+         return "type" === op || zp(gp)
+       })))
+     }
+     const Dp = /(?:src|image|image-set|cross-fade)\(/i,
+       ap = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       Bp = /url\(/gi,
+       Ip = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+ ... (54 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L210-L223` → after: `L145-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L145-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L145-L160) · [Before (L210-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L210-L223)

```diff
-       return {
-         current: () => {
-           const Hx = (0, vx.i)();
-           return null === Hx ? Ex : xx(Hx)()
-         },
-         watch: Ex => ox((Kx => {
-           const rx = xx(Kx);
-           let vx = rx();
-           return Ex(vx), Hx((() => {
-             const xx = rx();
-             xx !== vx && (vx = xx, Ex(xx))
-           }))
-         }))
-       }
+       const Zp = Object.entries(ip(pp) ? pp : {}),
+         Tp = Zp.filter((pp => {
+           let [, gp] = pp;
+           return !op(gp)
+         }));
+       if (Tp.length > 0) {
+         const pp = Tp.map((pp => {
+           let [op] = pp;
+           return op
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${gp} files that name another site: ${pp.join(", ")}`)
+       }
+       return Object.fromEntries(Zp.filter((pp => {
+         let [, gp] = pp;
+         return op(gp)
+       })))
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L226-L719` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L163) · [Before (L226-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L226-L719)

```diff
-   42121: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => cx
-     });
-     var Kx = Hx(40091),
-       rx = Hx(42129),
-       vx = Hx(42136);
- 
-     function Bx() {
-       var xx, Ex;
-       return null !== (xx = null === (Ex = (0, Kx.i)()) || void 0 === Ex ? void 0 : Ex.itemBridgeSources) && void 0 !== xx ? xx : vx.c
-     }
- 
-     function ox(xx) {
-       return {
-         current: () => Bx().states[xx].current(),
- ... (478 more removed lines; see GitHub link above)
+   55603: (pp, op, gp) => {
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L722-L726` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L166-L167) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L722-L726)

```diff
-       g: () => Tx,
-       i: () => Bx,
-       j: () => rx,
-       k: () => ox,
-       o: () => cx
+       e: () => dp,
+       h: () => rp
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L728-L773` → after: `L169-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L169-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L169-L183) · [Before (L728-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L728-L773)

```diff
-     class Kx extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function rx(xx) {
-       return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
-     }
-     const vx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function Bx(xx) {
-       var Ex;
-       return xx instanceof WebAssembly.RuntimeError || xx instanceof Kx || rx(xx) && vx.test(null !== (Ex = xx.stack) && void 0 !== Ex ? Ex : "")
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+     var Zp = gp(792),
+       Tp = gp(2994),
+       zp = gp(6010),
+       Op = gp(6018),
+       Dp = gp(38619),
+       ap = gp(38616),
+       Bp = gp(55597),
+       Ip = gp(43193),
+       lp = gp(43186),
+       bp = gp(7649);
+     const jp = {
+       pack: null,
+       gameSource: null
+     };
+     class qp {
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L775-L828` → after: `L185-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L185-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L185-L440) · [Before (L775-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L775-L828)

```diff
-         super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
-           cause: xx
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
-       }
-     }
-     let rx = null,
-       vx = null,
-       Bx = null;
-     const ox = [];
-     let fx = null;
- 
-     function cx(xx, Ex) {
-       try {
-         xx(Ex)
-       } catch (Hx) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", Hx)
- ... (38 more removed lines; see GitHub link above)
+         this.host = pp, this.ready = void 0, this.state = jp, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(pp) {
+         return Promise.race([this.ready, new Promise((op => {
+           setTimeout(op, pp)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
+         }
+       }
+ ... (240 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L831-L843` → after: `L443-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L443-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L443-L457) · [Before (L831-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L831-L843)

```diff
-       const Ex = vx;
-       if ((null === Ex || void 0 === Ex ? void 0 : Ex.running) !== xx) throw new Error("the core's session has ended");
-       const Hx = await hx(Ex.shell.audio).catch((xx => {
-         throw new Kx(xx)
-       }));
-       if (null !== Bx) return Bx;
-       if (vx !== Ex || xx.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (Bx = Hx.startGameHost(xx, Ex.shell), null === Bx) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return Bx
-     }
- 
-     function Sx() {
-       null !== Bx && (null !== fx ? fx.endGameHost(Bx) : Bx.closeGame()), Bx = null, vx = null
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.b;
+       if (null === pp.pack) return null;
+       const {
+         packAssets: Zp
+       } = await Promise.all([gp.e(287), gp.e(59)]).then((() => gp(66146)));
+       return Zp(pp, op)
+     }
+ 
+     function dp(pp) {
+       const op = (0, Op.t)();
+       return null === op ? () => {} : (op.onmessage = op => {
+         pp.readPlayerPack((0, Dp.f)(op.data))
+       }, () => {
+         op.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/286.js#L4-L150) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   40192: (xx, Ex, Hx) => {
+   38635: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Cp,
+       f: () => qp,
+       i: () => Up,
+       k: () => Op,
+       o: () => Dp,
+       q: () => zp,
+       u: () => ip,
+       x: () => bp,
+       A: () => jp,
+       E: () => ap,
+       I: () => lp
+     });
+     const Zp = 1179937895,
+       Tp = 1313821514;
+ ... (131 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/286.js#L152-L155) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/286.js#L6)

```diff
-       default: () => nx
+       packDisplayName: () => Cp,
+       packModelMessage: () => ip,
+       packModelSummary: () => rp,
+       refusedPackModels: () => Up
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L34` → after: `L157-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L157-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/286.js#L157-L278) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/286.js#L8-L34)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(76),
-       Bx = Hx(1857),
-       ox = Hx(1293),
-       fx = Hx(139),
-       cx = Hx(1391),
-       Tx = Hx(2457),
-       px = Hx(1772),
-       hx = Hx(1845),
-       Px = Hx(6036),
-       Zx = Hx(1700),
-       jx = Hx(5980),
-       Yx = Hx(1482);
-     const Sx = 2;
- 
- ... (11 more removed lines; see GitHub link above)
+     var Zp = gp(38631),
+       Tp = gp(38635);
+     const zp = "DRACO",
+       Op = 0,
+       Dp = 1,
+       ap = 0,
+       Bp = 1,
+       Ip = 32768;
+ 
+     function lp(pp) {
+       const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
+       let gp = 0;
+       const Zp = () => {
+           if (gp >= pp.byteLength) throw new RangeError("past the stream");
+           return pp[gp++]
+         },
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L36-L177` → after: `L280-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/286.js#L280-L292) · [Before (L36-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/286.js#L36-L177)

```diff
-         game: Ex,
-         showPlaceholder: Hx
-       } = xx;
-       return null !== Ex ? (0, Yx.jsx)(jx.d, {
-         source: dx(Ex),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : Hx ? (0, Yx.jsx)(jx.c, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
- 
-     function ux(xx) {
-       var Ex;
- ... (126 more removed lines; see GitHub link above)
+         strictDraco: zp = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const Op = {};
+       for (const [Dp, ap] of Object.entries(op)) {
+         let op;
+         if (ap.startsWith("data:")) try {
+           const pp = new Uint8Array((0, Tp.x)(ap));
+           if (op = (0, Zp.d)(pp), null === op) {
+             const {
+               json: gp,
+               bin: Zp
+             } = (0, Tp.I)(pp);
+             op = bp(gp, Zp, zp)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L179-L519` → after: `L294-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L294-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/286.js#L294-L307) · [Before (L179-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/286.js#L179-L519)

```diff
-         }), [Kx]), Qx && (0, ox.v)(xx) ? (0, ox.t)(xx, Ex) : null
-       }(Hx.customGamePlace), Sx = Hx.customGamePlace;
-       if (!(0, ox.v)(Sx)) return (0, Yx.jsx)(hx.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const dx = fx.d[Sx],
-         Gx = ox.d[Sx],
-         ax = null !== (xx = null === Zx || void 0 === Zx ? void 0 : Zx[Sx]) && void 0 !== xx ? xx : null,
-         nx = tx[Sx],
-         wx = Gx.map(((xx, Hx) => {
-           var Kx;
-           return {
-             id: xx.id,
-             category: xx.category,
-             title: Ex(xx.displayTranslationKey),
-             tintColour: xx.tintColour,
- ... (325 more removed lines; see GitHub link above)
+         } catch {
+           op = "is not a binary glTF 2.0 file"
+         } else op = "loads data from outside the file";
+         op && (Op[Dp] = op, gp && console.warn(ip(pp, Dp, op)))
+       }
+       return Op
+     }
+ 
+     function rp(pp, op) {
+       const gp = Object.keys(op);
+       if (0 === gp.length) return null;
+       if (1 === gp.length) return ip(pp, gp[0], op[gp[0]]);
+       const Zp = gp.map((pp => `"${pp}" ${op[pp]}`)).join("; ");
+       return `Texture pack "${pp}": ${gp.length} models were not loaded (${Zp}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   40215: (xx, Ex, Hx) => {
+   38631: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/287.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/287.js#L6)

```diff
-       e: () => Sx
+       d: () => Mp,
+       g: () => kp,
+       i: () => Lp
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L19` → after: `L10-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L10-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/287.js#L10-L91) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/287.js#L8-L19)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(40217),
-       ox = Hx(4199),
-       fx = Hx(4202);
-     const cx = new Map([
-       [fx.eb, () => Hx.e(325).then((() => Hx(53031))).then((xx => xx.default))]
-     ]);
-     var Tx = Hx(1700),
-       px = Hx(1482);
-     const hx = new Map;
+     var Zp = gp(38635);
+     const Tp = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       zp = {
+         items: 1024,
+         perFile: 1024,
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L23-L163` → after: `L95-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L95-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/287.js#L95-L125) · [Before (L23-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/287.js#L23-L163)

```diff
-       const [Hx, rx] = (0, Kx.useState)(null);
-       return (0, Kx.useEffect)((() => {
-         if (null === xx || hx.has(xx) || ! function(xx) {
-             return cx.has(xx)
-           }(xx)) return;
-         let Ex = !0;
-         return async function(xx) {
-           const Ex = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx).get(xx);
-           return Ex ? Ex().catch((Ex => (console.error(`Failed to load achievement art for ${xx}`, Ex), null))) : null
-         }(xx).then((Hx => {
-           null !== Hx && (hx.set(xx, Hx), Ex && rx({
-             scope: xx,
-             art: Hx
-           }))
-         })), () => {
-           Ex = !1
- ... (125 more removed lines; see GitHub link above)
+       return `${pp.normalized?"normalized ":""}${null!==(op=Zp.f[pp.componentType])&&void 0!==op?op:pp.componentType} ${pp.type}`
+     }
+ 
+     function Rp(pp) {
+       const op = op => {
+         var gp;
+         return null !== (gp = pp[op]) && void 0 !== gp ? gp : -1
+       };
+       return 255 === op(0) && 216 === op(1) ? "JPEG" : 82 === op(0) && 73 === op(1) && 87 === op(8) && 69 === op(9) ? "WebP" : 171 === op(0) && 75 === op(1) && 84 === op(2) && 88 === op(3) ? "KTX2" : "non-PNG"
+     }
+ 
+     function Fp(pp) {
+       return pp.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((op, gp) => pp[gp] === op)) && 73 === pp[12] && 72 === pp[13] && 68 === pp[14] && 82 === pp[15]
+     }
+ 
+     function Ap(pp) {
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L166-L240` → after: `L128-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/287.js#L128-L143) · [Before (L166-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/287.js#L166-L240)

```diff
-       return xx(`achievements:set_${Ex}`)
-     }
-     const ox = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function fx(xx, Ex, Hx) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const vx = xx(ox[Ex], {
-         game: Bx(xx, Hx),
- ... (59 more removed lines; see GitHub link above)
+       var gp, Tp, zp;
+       const Op = Zp.u[op.type],
+         Dp = Zp.c[op.componentType];
+       if (!Op || !Dp || !Number.isInteger(op.count) || op.count < 0) return !1;
+       if (void 0 === op.bufferView) return !0;
+       const ap = null === (gp = pp.bufferViews) || void 0 === gp ? void 0 : gp[op.bufferView],
+         Bp = null !== (Tp = op.byteOffset) && void 0 !== Tp ? Tp : 0;
+       if (!ap || !dp(Bp) || Bp % Dp !== 0) return !1;
+       const Ip = Op * Dp,
+         lp = null !== (zp = ap.byteStride) && void 0 !== zp ? zp : Ip;
+       if (lp < Ip) return !1;
+       return (0 === op.count ? 0 : Bp + lp * (op.count - 1) + Ip) <= ap.byteLength
+     }
+ 
+     function Lp(pp) {
+       return pp > Tp.fileBytes ? `is ${(pp/Op).toFixed(1)} MiB (the limit is ${Tp.fileBytes/Op} MiB)` : null
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L244-L395` → after: `L147-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L147-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/287.js#L147-L379) · [Before (L244-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/287.js#L244-L395)

```diff
-       return xx(`achievements:difficulty_${Ex}`)
-     }
- 
-     function jx(xx, Ex) {
-       return Ex.hidden ? xx("achievements:secretTitle") : Ex.definition.title
-     }
- 
-     function Yx(xx, Ex) {
-       return xx("achievements:tier", {
-         tier: `${Ex.index}/${Ex.count}`
-       })
-     }
- 
-     function Sx(xx, Ex) {
-       return Ex.hidden ? Ex.definition.hint ? xx("achievements:secretHint", {
-         hint: Ex.definition.hint
- ... (136 more removed lines; see GitHub link above)
+       try {
+         return function(pp, op) {
+           var gp, Op, lp, ip, dp, Lp, kp, Mp, np, Xp, mp, Wp, cp, Gp, wp, Pp, Hp;
+           const Yp = Array.isArray(pp.extensionsUsed) && pp.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(pp, op) {
+               var gp, Zp;
+               const {
+                 items: Tp,
+                 perFile: Op,
+                 surfaces: Dp,
+                 few: ap,
+                 bounds: Bp,
+                 attributeMembers: Ip
+               } = zp;
+               if (Vp(pp.extensionsRequired, ap) || Vp(pp.animations, 1 / 0) || Vp(pp.skins, 1 / 0)) return !0;
+               if (null !== (gp = pp.animations) && void 0 !== gp && gp.length || null !== (Zp = pp.skins) && void 0 !== Zp && Zp.length) return !1;
+ ... (217 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L400-L452` → after: `L384-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L384-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/287.js#L384-L394) · [Before (L400-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/287.js#L400-L452)

```diff
-       const {
-         userContext: Ex,
-         isUserContextUpdating: Hx
-       } = (0, hx.c)(), rx = null === xx || void 0 === xx ? void 0 : xx.playerUrlId, vx = null === xx || void 0 === xx ? void 0 : xx.playerLowerCaseName, Bx = null === xx || void 0 === xx ? void 0 : xx.achScope, ox = null === xx || void 0 === xx ? void 0 : xx.achAll, fx = xx && Yx … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [px, Px] = (0, Kx.useState)(0);
-       return (0, Kx.useEffect)((() => {
-         const xx = () => {
-           Px((xx => xx + 1))
-         };
-         return Zx.add(xx), () => {
-           Zx.delete(xx)
- ... (37 more removed lines; see GitHub link above)
+       const op = Lp(pp.byteLength);
+       if (op) return op;
+       try {
+         const {
+           json: op,
+           bin: gp
+         } = (0, Zp.I)(pp);
+         return kp(op, gp)
+       } catch (gp) {
+         if (gp instanceof Zp.q) return gp.reason;
+         throw gp
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L10` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L5-L8) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L4-L10)

```diff
-   40221: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Tx,
-       e: () => hx,
-       g: () => px
-     });
-     var Kx = Hx(4202);
+   41808: (pp, op, gp) => {
+     function Zp() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L11) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L13)

```diff
-       return Number.isInteger(xx) && xx > 0 && xx <= Kx.q
+       return pp instanceof Uint8Array && (!Zp() || !Buffer.isBuffer(pp))
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16-L18` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L14-L15) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L16-L18)

```diff
-     function vx(xx, Ex, Hx, vx) {
-       const fx = (0, Kx.ob)(Ex);
-       return void 0 === Ex.reward || vx && rx(Ex.reward) || fx.push(`reward must be an integer 1-${Kx.q}, in a set with a reward`), (0, Kx.jb)(xx) || fx.push(`id must match ${Kx.h} and not be a prototype key`), Ex.progress && (Object.hasOwn(Hx, Ex.progress.counter) || fx.push(`pr … [truncated]
+     function zp(pp) {
+       return pp instanceof ArrayBuffer
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L23` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L19) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L23)

```diff
-       return void 0 === xx || /(Z|[+-]\d\d:\d\d)$/.test(xx) && !Number.isNaN(Date.parse(xx))
+       return !!Zp() && Buffer.isBuffer(pp)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L27-L694` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L44-L45) · [Before (L27-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L27-L694)

```diff
-       return void 0 === Ex || void 0 !== xx.retiresAt && Date.parse(xx.retiresAt) <= Date.parse(Ex) ? xx : {
-         ...xx,
-         retiresAt: Ex
-       }
-     }
-     const cx = function(xx) {
-         var Ex, Hx, cx, Tx, px;
-         const hx = null !== (Ex = xx.counters) && void 0 !== Ex ? Ex : {},
-           Px = function(xx) {
-             const Ex = [],
-               Hx = xx.scope === Kx.eb;
-             (0, Kx.jb)(xx.scope) || Ex.push(`scope must match ${Kx.h} and not be a prototype key`), Hx !== (xx.games === Kx.w) ? Ex.push(`games is "${Kx.w}" exactly for the ${Kx.eb} set`) : 0 === xx.games.length && Ex.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: rx = null
-             } = xx;
-             null === rx || Number.isInteger(rx) && rx > 0 || Ex.push("seedVersion must be a positive integer");
- ... (652 more removed lines; see GitHub link above)
+       return 506832829 * pp >>> op
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L697-L700` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L48) · [Before (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L697-L700)

```diff
-       var Hx;
-       let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const rx = null === (Hx = Tx.find((Ex => Ex.set.scope === xx))) || void 0 === Hx ? void 0 : Hx.set;
-       return void 0 !== rx && Object.hasOwn("achievement" === Kx ? rx.achievements : rx.counters, Ex)
+       return pp[op] + (pp[op + 1] << 8) + (pp[op + 2] << 16) + (pp[op + 3] << 24)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L722-L723` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L51-L52) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L722-L723)

```diff
-     function cx(xx) {
-       return xx < Bx ? fx[xx + 1] - fx[xx] : vx
+     function zp(pp, op, gp) {
+       return pp[op] === pp[gp] && pp[op + 1] === pp[gp + 1] && pp[op + 2] === pp[gp + 2] && pp[op + 3] === pp[gp + 3]
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L726-L727` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L55-L60) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L726-L727)

```diff
-     function Tx(xx) {
-       return xx <= Bx ? fx[Math.max(xx, 1)] : fx[Bx] + (xx - Bx) * vx
+     function Op(pp, op, gp, Zp, Tp) {
+       return gp <= 60 ? (Zp[Tp] = gp - 1 << 2, Tp += 1) : gp < 256 ? (Zp[Tp] = 240, Zp[Tp + 1] = gp - 1, Tp += 2) : (Zp[Tp] = 244, Zp[Tp + 1] = gp - 1 & 255, Zp[Tp + 2] = gp - 1 >>> 8, Tp += 3),
+         function(pp, op, gp, Zp, Tp) {
+           var zp;
+           for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
+         }(pp, op, Zp, Tp, gp), Tp + gp
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L730-L760` → after: `L63-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L63-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L63-L106) · [Before (L730-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L730-L760)

```diff
-     function px(xx) {
-       let Ex;
-       if (xx >= fx[Bx]) Ex = Bx + Math.floor((xx - fx[Bx]) / vx);
-       else
-         for (Ex = 1; fx[Ex + 1] <= xx;) Ex++;
-       return {
-         level: Ex,
-         xpIntoLevel: xx - Tx(Ex),
-         xpForNextLevel: cx(Ex)
-       }
-     }
-     const hx = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
- ... (15 more removed lines; see GitHub link above)
+     function Dp(pp, op, gp, Zp) {
+       return Zp < 12 && gp < 2048 ? (pp[op] = 1 + (Zp - 4 << 2) + (gp >>> 8 << 5), pp[op + 1] = 255 & gp, op + 2) : (pp[op] = 2 + (Zp - 1 << 2), pp[op + 1] = 255 & gp, pp[op + 2] = gp >>> 8, op + 3)
+     }
+ 
+     function ap(pp, op, gp, Zp) {
+       for (; Zp >= 68;) op = Dp(pp, op, gp, 64), Zp -= 64;
+       return Zp > 64 && (op = Dp(pp, op, gp, 60), Zp -= 60), Dp(pp, op, gp, Zp)
+     }
+ 
+     function Bp(pp, op, Dp, Bp, Ip) {
+       for (var lp = 1; 1 << lp <= Dp && lp <= 14;) lp += 1;
+       var bp = 32 - (lp -= 1);
+       "undefined" === typeof gp[lp] && (gp[lp] = new Uint16Array(1 << lp));
+       var jp, qp = gp[lp];
+       for (jp = 0; jp < qp.length; jp++) qp[jp] = 0;
+       var Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap = op + Dp,
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L763-L769` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L109) · [Before (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L763-L769)

```diff
-       return Px[function(xx) {
-         var Ex;
-         return (null !== (Ex = hx.findLast((Ex => {
-           let [, Hx] = Ex;
-           return xx >= Hx
-         }))) && void 0 !== Ex ? Ex : hx[0])[0]
-       }(xx)]
+       this.array = pp
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L772-L789` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L128-L129) · [Before (L772-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L772-L789)

```diff
-   40228: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => fx,
-       f: () => ox,
-       h: () => hx,
-       l: () => cx,
-       p: () => Px
-     });
-     var Kx = Hx(142),
-       rx = Hx(4199),
-       vx = Hx(4202),
-       Bx = Hx(4196);
-     const ox = 3,
-       fx = 64,
-       cx = 20,
-       Tx = 64,
- ... (2 more removed lines; see GitHub link above)
+   41811: (pp, op) => {
+     var gp = [0, 255, 65535, 16777215, 4294967295];
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L791-L805` → after: `L131-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L131-L138) · [Before (L791-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L791-L805)

```diff
-     function hx() {
-       return {
-         unlocks: (0, Kx.f)(),
-         claims: (0, Kx.f)(),
-         counters: (0, Kx.f)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, Kx.f)(),
-         companions: (0, Kx.f)(),
-         announcedOutOfGame: [],
-         schema: px,
-         unknownFields: (0, Kx.f)()
-       }
+     function Zp(pp, op, gp, Zp, Tp) {
+       var zp;
+       for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
+     }
+ 
+     function Tp(pp, op, gp, Zp) {
+       var Tp;
+       for (Tp = 0; Tp < Zp; Tp++) pp[op + Tp] = pp[op - gp + Tp]
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L809` → after: `L142-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L142-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L142-L182) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L809)

```diff
-       const Ex = new Set(xx.filter((xx => {
+       this.array = pp, this.pos = 0
+     }
+     zp.prototype.readUncompressedLength = function() {
+       for (var pp, op, gp = 0, Zp = 0; Zp < 32 && this.pos < this.array.length;) {
+         if (pp = this.array[this.pos], this.pos += 1, (op = 127 & pp) << Zp >>> Zp !== op) return -1;
+         if (gp |= op << Zp, pp < 128) return gp;
+         Zp += 7
+       }
+       return -1
+     }, zp.prototype.uncompressToBuffer = function(pp) {
+       for (var op, zp, Op, Dp, ap = this.array, Bp = ap.length, Ip = this.pos, lp = 0; Ip < ap.length;)
+         if (op = ap[Ip], Ip += 1, 0 === (3 & op)) {
+           if ((zp = 1 + (op >>> 2)) > 60) {
+             if (Ip + 3 >= Bp) return !1;
+             Op = zp - 60, zp = 1 + ((zp = ap[Ip] + (ap[Ip + 1] << 8) + (ap[Ip + 2] << 16) + (ap[Ip + 3] << 24)) & gp[Op]), Ip += Op
+           }
+ ... (25 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L811-L814` → after: `L184-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L184-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L184-L199) · [Before (L811-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L811-L814)

```diff
-           return "string" === typeof xx && (null === (Ex = (0, rx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope) === vx.eb
-         }))),
-         Hx = Bx.c.filter((xx => Ex.has(xx)));
-       return [...new Set([...Hx, ...Ex])].slice(0, Tx)
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
+           }
+           var Op = Tp.URL || Tp.webkitURL,
+             Dp = Op.createObjectURL(zp),
+             ap = new Tp[op](Dp, gp);
+           return Op.revokeObjectURL(Dp), ap
+         } catch (Bp) {
+           return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
+         }
+       } catch (Bp) {
+         if (!Zp) throw Error("Inline worker is not supported");
+         return new Tp[op](Zp, gp)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L817` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L202) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L817)

```diff
-   40217: (xx, Ex, Hx) => {
+   41952: (pp, op, gp) => {
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L819-L820` → after: `L204-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L204-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L204-L306) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L819-L820)

```diff
-       b: () => Bx,
-       c: () => ox
+       d: () => zp,
+       f: () => Tp,
+       j: () => Bp,
+       n: () => jp,
+       r: () => Op,
+       v: () => qp
+     });
+     var Zp = gp(41960);
+     const Tp = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       zp = [-1, 1, 2, 3, 4, 5, 6, 8],
+       Op = pp => {
+         if (!pp || pp.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const op = new Zp.b(pp),
+           gp = Dp(op),
+           {
+             frequencyIndex: Tp,
+ ... (87 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L827-L845` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L310) · [Before (L827-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L827-L845)

```diff
-         this.sets = xx, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const Ex = xx.filter((xx => xx.games === rx.w));
-         if (1 !== Ex.length) throw new Error(`Expected one global achievement set, got ${Ex.length}`);
-         this.globalSet = Ex[0];
-         for (const Hx of xx) this.add(Hx);
-         for (const Hx of this.setsByGame.values()) Hx.sort(((xx, Ex) => xx.games.length - Ex.games.length))
-       }
-       add(xx) {
-         if (this.setByScope.has(xx.scope) || (0, Kx.g)(xx.scope)) throw new Error(`Achievement set scope ${xx.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(xx.scope, xx), xx.games !== rx.w)
-           for (const Hx of xx.games) {
-             var Ex;
-             const Kx = null !== (Ex = this.setsByGame.get(Hx)) && void 0 !== Ex ? Ex : [];
-             Kx.push(xx), this.setsByGame.set(Hx, Kx)
-           }
-       }
- ... (3 more removed lines; see GitHub link above)
+         this.bytes = pp, this.pos = 0
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L847-L849` → after: `L312-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L312-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L312-L336) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L847-L849)

```diff
-       getAchievementSetsForGame(xx) {
-         var Ex;
-         return null !== (Ex = this.setsByGame.get(xx)) && void 0 !== Ex ? Ex : []
+       seekToByte(pp) {
+         this.pos = 8 * pp
+       }
+       readBit() {
+         const pp = Math.floor(this.pos / 8),
+           op = this.bytes[pp] ?? 0,
+           gp = 7 - (7 & this.pos),
+           Zp = (op & 1 << gp) >> gp;
+         return this.pos++, Zp
+       }
+       readBits(pp) {
+         if (1 === pp) return this.readBit();
+         let op = 0;
+         for (let gp = 0; gp < pp; gp++) op <<= 1, op |= this.readBit();
+         return op
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L851-L853` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L338-L342) · [Before (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L851-L853)

```diff
-       getModeKey(xx) {
-         var Ex, Hx;
-         return null !== (Ex = null === (Hx = this.getAchievementSetsForGame(xx)[0]) || void 0 === Hx ? void 0 : Hx.scope) && void 0 !== Ex ? Ex : xx
+       copyBits(pp, op) {
+         let gp = 0;
+         for (; gp < pp - 7; gp += 8) this.writeBits(8, op.readBits(8));
+         const Zp = pp - gp;
+         Zp > 0 && this.writeBits(Zp, op.readBits(Zp))
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L855-L858` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L344-L348) · [Before (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L855-L858)

```diff
-       getDefinition(xx) {
-         const Ex = (0, Kx.i)(xx),
-           Hx = Ex && this.getAchievementSet(Ex.scope);
-         return Hx && Object.hasOwn(Hx.achievements, Ex.name) ? Hx.achievements[Ex.name] : null
+       readAlignedByte() {
+         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
+         const pp = this.pos / 8,
+           op = this.bytes[pp] ?? 0;
+         return this.pos += 8, op
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L860-L863` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L350-L351) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L860-L863)

```diff
-       getReward(xx) {
-         const Ex = (0, Kx.i)(xx),
-           Hx = Ex && this.getAchievementSet(Ex.scope);
-         return Hx ? (0, rx.V)(Hx, Ex.name) : null
+       skipBits(pp) {
+         this.pos += pp
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L865-L869` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L353-L354) · [Before (L865-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L865-L869)

```diff
-       isClaimableIn(xx, Ex) {
-         var Hx;
-         if (null === this.getReward(xx)) return !0;
-         const rx = null === (Hx = (0, Kx.i)(xx)) || void 0 === Hx ? void 0 : Hx.scope;
-         return void 0 !== rx && Ex.includes(rx)
+       getBitsLeft() {
+         return 8 * this.bytes.length - this.pos
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L871-L872` → after: `L356-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L356-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/288.js#L356-L8302) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/288.js#L871-L872)

```diff
-       getKnownKeys(xx) {
-         return xx.filter((xx => null !== this.getDefinition(xx)))
+       clone() {
+         const pp = new Zp(this.bytes);
+         return pp.pos = this.pos, pp
+       }
+     }
+   },
+   41976: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => po,
+       f: () => ap,
+       i: () => oo,
+       l: () => fp,
+       n: () => Bp,
+       r: () => xp,
+       s: () => io,
+       w: () => Up,
+ ... (7931 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L183` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/289.js#L4-L183)

```diff
-   40270: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Tx,
-       e: () => ox,
-       g: () => cx,
-       i: () => fx,
-       k: () => Gx
-     });
-     var Kx = Hx(738),
-       rx = Hx(2199),
-       vx = Hx(7158);
-     class Bx {
-       constructor(xx, Ex) {
-         this.width = xx, this.capacity = Ex, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Ex)
-       }
-       push(xx) {
- ... (164 more removed lines; see GitHub link above)
+   44581: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L185-L189` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/289.js#L6) · [Before (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/289.js#L185-L189)

```diff
-       LOOK_DEBUG_HEADER: () => Tx,
-       endLookDebugTake: () => Sx,
-       noteLookDroppedCopy: () => dx,
-       saveLookCapture: () => Gx,
-       startLookDebug: () => Yx
+       default: () => zp
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L191-L207` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/289.js#L8-L9) · [Before (L191-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/289.js#L191-L207)

```diff
-     var Kx = Hx(7158),
-       rx = Hx(2888),
-       vx = Hx(2391);
-     const Bx = new Map(Object.entries(Kx.j).map((xx => {
-       let [Ex, Hx] = xx;
-       return [Hx, Ex]
-     })));
- 
-     function ox(xx) {
-       return (0, vx.w)(xx).toFixed(1)
-     }
- 
-     function fx(xx, Ex) {
-       return `camera set by ${Bx.get(xx[Ex+1])}: heading ${`${ox(xx[Ex+2])} -> ${ox(xx[Ex+4])}`} deg, pitch ${`${ox(xx[Ex+3])} -> ${ox(xx[Ex+5])}`} deg, at ${xx[Ex].toFixed(1)} ms`
-     }
-     var cx = Hx(40270);
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(40553),
+       Tp = gp.n(Zp);
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L209-L231` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/289.js#L11-L12) · [Before (L209-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/289.js#L209-L231)

```diff
-     function px(xx) {
-       return Number.isFinite(xx) ? String(Math.round(10 * xx) / 10) : String(xx)
-     }
- 
-     function hx(xx) {
-       return Number.isFinite(xx) ? xx.toFixed(1) : String(xx)
-     }
-     class Px {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.bEx = 0, this.pastLimit = 0, this.lockSkips = 0, this.vP = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.bEx > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
- ... (7 more removed lines; see GitHub link above)
+     function zp() {
+       return Tp()('/*! For license information please see replayMoments.worker.f4eb3110.worker.js.LICENSE.txt */\n(()=>{var pp={13:(pp,op,gp)=>{var Zp=gp(21),Tp=gp(40);pp.exports={Protocol:Zp.Service,assemble:Zp.assembleProtocol},Tp.copyOwnProperties(Zp,pp.exports)},21:(pp,op,gp) … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L233-L264` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/289.js#L14-L19) · [Before (L233-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/289.js#L233-L264)

```diff
-     class Zx {
-       constructor() {
-         var xx = this;
-         this.topicOn = (0, rx.q)("look"), this.remote = (0, rx.s)(), this.tally = new Px, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Ex) {
-           let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (cx.k.step(Ex, Hx), !xx.topicOn) return;
-           const Kx = Ex[Hx],
-             rx = Ex[Hx + 1],
-             vx = Ex[Hx + 2],
-             Bx = Ex[Hx + 3],
-             ox = Ex[Hx + 4],
-             fx = Ex[Hx + 5],
-             Tx = Ex[Hx + 6],
-             Px = Ex[Hx + 7],
-             Zx = Ex[Hx + 8],
-             jx = Ex[Hx + 9],
- ... (16 more removed lines; see GitHub link above)
+   },
+   40553: pp => {
+     pp.exports = function(pp, op, gp, Zp) {
+       var Tp = self || window;
+       try {
+         try {
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L266-L294` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/289.js#L21-L24) · [Before (L266-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/289.js#L266-L294)

```diff
-           const Hx = null !== document.pointerLockElement;
-           if (cx.k.mouseMove(xx, Hx), !this.topicOn) return;
-           const Kx = this.tally,
-             {
-               movementX: rx,
-               movementY: vx
-             } = xx;
-           Kx.events++, Kx.pointers.set(this.pointerType, (null !== (Ex = Kx.pointers.get(this.pointerType)) && void 0 !== Ex ? Ex : 0) + 1);
-           const Bx = Math.max(Math.abs(rx), Math.abs(vx));
-           Kx.eventMax = Math.max(Kx.eventMax, Bx), Bx > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Kx.pointerMoves++, Bx >= 200 && (Kx.bigEvents++, this.eventOutlier(`big mousemove (${rx}, ${vx}) at ${hx(xx.timeStamp)} ms, lock ${Hx?"held":"free"}`))
-         }, this.onLockChange = () => {
-           const xx = document.pointerLockElement;
-           xx ? cx.k.lockGained() : cx.k.change(cx.b.lockLost), this.topicOn && (0, rx.m)("look", `pointer lock ${xx?`gained (${xx.tagName.toLowerCase()})`:"lost"} at ${hx(performance.now())} ms`)
-         }, this.onLockError = () => {
-           cx.k.change(cx.b.lockError), this.topicOn && (0, rx.m)("look", `pointer lock request failed at ${hx(performance.now())} ms`)
-         }, this.onVisibility = () => {
- ... (13 more removed lines; see GitHub link above)
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L296-L319` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/289.js#L26-L31) · [Before (L296-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/289.js#L296-L319)

```diff
-           const Ex = xx.looked > 0 ? xx.dtSum / xx.looked : NaN,
-             Hx = [`${xx.frames} frames (${xx.looked} looked, ${xx.idle} idle${"wasm"===cx.k.client?`, ${xx.vP} carried`:""})`, `dt avg ${hx(Ex)} min ${hx(xx.dtMin)} max ${hx(xx.dtMax)}, ${xx.longFrames} long`, `${xx.events} mousemoves (max ${px(xx.eventMax)} px, ${xx.bigEvents} b … [truncated]
-           xx.dropped > 0 && Hx.push(`${xx.dropped} doubled spike copies dropped`), xx.cameraSets > 0 && Hx.push(`${xx.cameraSets} camera sets`), xx.cameraSetsLost > 0 && Hx.push(`${xx.cameraSetsLost} camera set records lost`), xx.lost > 0 && Hx.push(`${xx.lost} records lost`), xx … [truncated]
-           const Kx = [];
-           xx.events > 0 && Kx.push(`moves by pointer: ${Array.from(xx.pointers,(xx=>{let[Ex,Hx]=xx;return`${Ex} ${Hx}`})).join(", ")}`), "wasm" === cx.k.client && Kx.push(`menu ${xx.menuFrames}, frozen ${xx.frozenFrames}, lockless ${xx.locklessFrames} frames`, `moves dropped: unp … [truncated]
-         }
-       }
-       start(xx, Ex) {
-         if (cx.k.start(xx, null !== document.pointerLockElement), this.takes = Ex, this.topicOn) {
-           const {
-             screen: Ex
-           } = window;
-           (0, rx.m)("look", `start: ${xx} client, dpr ${window.devicePixelRatio}, screen ${Ex.width}x${Ex.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
- ... (8 more removed lines; see GitHub link above)
+           var Op = Tp.URL || Tp.webkitURL,
+             Dp = Op.createObjectURL(zp),
+             ap = new Tp[op](Dp, gp);
+           return Op.revokeObjectURL(Dp), ap
+         } catch (Bp) {
+           return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/290.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/290.js#L4-L6)

```diff
-   40280: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       showInterestPopup: () => fx
+   65177: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       loadGlbAsset: () => Lo,
+       loadGlbTree: () => Jo
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L13` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/290.js#L9-L22) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/290.js#L8-L13)

```diff
-     Hx(6532);
-     var Kx = Hx(76),
-       rx = Hx(1662),
-       vx = Hx(6537),
-       Bx = Hx(6191),
-       ox = Hx(1482);
+     var Zp = gp(42373),
+       Tp = gp(848),
+       zp = gp(1536);
+ 
+     function Op(pp) {
+       return (0, Tp.isThroughDiscordProxy)() ? `https://${zp.e.discordDomain}/${pp.href}` : pp.href
+     }
+     const Dp = {
+       scriptUrl: Op(new gp.U(gp(65179))),
+       wasmBinaryUrl: Op(new gp.U(gp(65181)))
+     };
+     var ap = gp(3341),
+       Bp = gp(40553),
+       Ip = gp.n(Bp);
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16-L17` → after: `L25-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L25-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/290.js#L25-L484) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/290.js#L16-L17)

```diff
-       const xx = {
-         saved: !1
+       return Ip()('(()=>{class pp extends Error{}function op(op,gp){const Zp=op._malloc(gp);if(0===Zp)throw new pp(`Draco: the decoder\'s heap refused ${gp} bytes`);return Zp}function gp(gp,Zp,Tp,zp){let Op=null,Dp=null,ap=null;try{Op=new gp.Decoder,Dp=new gp.DecoderBuffer,Dp.Ini … [truncated]
+     }
+     var bp = gp(106),
+       jp = gp(6558),
+       qp = gp(1050);
+     const Cp = 2;
+     const ip = 1e3;
+     let Up = null,
+       rp = null;
+     const dp = [],
+       Vp = [];
+     let vp = 0;
+     const Sp = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+ ... (444 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L19-L22` → after: `L486-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L486-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/290.js#L486-L642) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/290.js#L19-L22)

```diff
-       return rx.NotificationProvider.showCustomPopup({
-         body: Ex => (0, ox.jsx)(cx, {
-           onSave: Hx => {
-             xx.saved = !0, (0, Bx.j)(Hx), Ex()
+ 
+     function Kp(pp) {
+       var op, gp, Zp, Tp;
+       const zp = null !== (op = pp.minFilter) && void 0 !== op ? op : 9987;
+       return 9729 === (null !== (gp = pp.magFilter) && void 0 !== gp ? gp : 9729) ? null !== (Zp = ep[zp]) && void 0 !== Zp ? Zp : 3 : null !== (Tp = fp[zp]) && void 0 !== Tp ? Tp : 4
+     }
+     const Np = {
+       33071: 0,
+       33648: 2
+     };
+ 
+     function po(pp) {
+       var op;
+       return null !== (op = Np[null !== pp && void 0 !== pp ? pp : 10497]) && void 0 !== op ? op : 1
+     }
+ 
+ ... (141 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L24-L47` → after: `L644-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L644-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/290.js#L644-L1087) · [Before (L24-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/290.js#L24-L47)

```diff
-           onSkip: Ex
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           xx.saved || (0, Bx.k)("popup")
-         }
-       })
-     }
- 
-     function cx(xx) {
-       let {
-         onSave: Ex,
-         onSkip: Hx
-       } = xx;
- ... (8 more removed lines; see GitHub link above)
+           sets: {
+             wrapU: po(zp.wrapS),
+             wrapV: po(zp.wrapT),
+             ...Ip,
+             coordinatesIndex: null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.texCoord) && void 0 !== gp ? gp : 0,
+             hasAlpha: op
+           }
+         }
+       }
+     }
+     async function zo(pp, op, gp, Zp, Tp, zp) {
+       let Op = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const Dp = function(pp, op, gp) {
+           return "string" !== typeof op ? {
+             url: "",
+             rootUrl: pp,
+ ... (428 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   40387: (xx, Ex, Hx) => {
+   65186: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/291.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/291.js#L6)

```diff
-       PartyStripFigures: () => ux
+       default: () => zp
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L16` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/291.js#L8-L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/291.js#L8-L16)

```diff
-     var Kx = Hx(76),
-       rx = Hx(6599),
-       vx = Hx(37555),
-       Bx = Hx(40395),
-       ox = Hx(40418),
-       fx = Hx(6587),
-       cx = Hx(39773),
-       Tx = Hx(39781),
-       px = Hx(6597);
+     var Zp = gp(40553),
+       Tp = gp.n(Zp);
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L18-L201` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/291.js#L11-L12) · [Before (L18-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/291.js#L18-L201)

```diff
-     function hx(xx) {
-       return (0, cx.d)(xx)
-     }
-     class Px {
-       constructor(xx, Ex, Hx) {
-         this.container = xx, this.onDone = Hx, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.zp = () => {
-           this.frame++;
-           let xx = !1,
-             Ex = 0;
-           if (this.keys.forEach(((Hx, Kx) => {
-               var rx;
-               if (void 0 !== px.e.current().still(Hx)) return;
-               Ex++;
-               const vx = function(xx, Ex, Hx) {
-                 const Kx = xx.getBoundingClientRect(),
-                   rx = Kx.left + Ex * Kx.width / Hx,
- ... (168 more removed lines; see GitHub link above)
+     function zp() {
+       return Tp()('/*! For license information please see wzxp2c.procGen.worker.6a32796e.worker.js.LICENSE.txt */\n(()=>{var pp={62:pp=>{const op="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,gp=()=>op.now(),Zp=pp=>pp===1/0||(pp= … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L204-L251` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/291.js#L15-L24) · [Before (L204-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/291.js#L204-L251)

```diff
-   40395: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => hx,
-       c: () => px,
-       g: () => fx
-     });
-     var Kx = Hx(40402),
-       rx = Hx(40397);
- 
-     function vx(xx, Ex) {
-       let [Hx, Kx, rx] = xx;
-       return [0, .5, 1].map((xx => ({
-         timeFraction: xx,
-         rotation: {
-           kr: "catmull-rom-spline",
-           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
- ... (32 more removed lines; see GitHub link above)
+   40553: pp => {
+     pp.exports = function(pp, op, gp, Zp) {
+       var Tp = self || window;
+       try {
+         try {
+           var zp;
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L75` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L4-L75)

```diff
-   53407: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       PostMatchWinners: () => Px
-     });
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(37555),
-       ox = Hx(40395),
-       fx = Hx(40418),
-       cx = Hx(2487),
-       Tx = Hx(40704),
-       px = Hx(40707),
-       hx = Hx(1482);
-     const Px = (0, Kx.memo)((function(xx) {
-       var Ex, Hx;
- ... (56 more removed lines; see GitHub link above)
+   40646: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L77-L94` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L6-L13) · [Before (L77-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L77-L94)

```diff
-       const vx = (0, Kx.useRef)(null),
-         {
-           width: Bx,
-           height: ox
-         } = (0, rx.d)(xx);
-       (0, Kx.useEffect)((() => {
-         const Hx = Ex(xx.current);
-         return vx.current = Hx, () => {
-           Hx.close(), vx.current = null
-         }
-       }), [xx, Ex]), (0, Kx.useEffect)((() => {
-         Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
-       }), [Bx, ox]), (0, Kx.useEffect)((() => {
-         vx.current.show(Hx)
-       }), [Hx])
-     }
- ... (2 more removed lines; see GitHub link above)
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
+       const Zp = document.createElement("canvas");
+       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
+     }
+ 
+     function Tp(pp, op) {
+       return pp.getContext("2d", op)
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L100-L101` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L897-L898) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L100-L101)

```diff
-     var Kx = Hx(40402),
-       rx = Hx(40397);
+     var Zp = gp(5600),
+       Tp = gp(5598);
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L104-L114` → after: `L901-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L901-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L901-L909) · [Before (L104-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L104-L114)

```diff
-       let [Hx, Kx, rx] = xx;
-       return [0, .5, 1].map((xx => ({
-         timeFraction: xx,
-         rotation: {
-           kr: "catmull-rom-spline",
-           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
-         }
-       })))
-     }
- 
-     function Bx(xx, Ex, Hx) {
+       if (void 0 === pp.builtIn) return function(pp, op) {
+         const gp = pp.filter((pp => (0, Zp.n)([pp], op))),
+           Tp = pp => gp.some((op => op[pp]));
+         return {
+           sceneDepth: Tp("sceneDepth"),
+           sunShadow: Tp("sunShadow"),
+           airShadow: Tp("airShadow")
+         }
+       }(pp.variants, op);
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L116-L151` → after: `L911-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L911-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L911-L929) · [Before (L116-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L116-L151)

```diff
-         Vr: 3200,
-         loop: !0,
-         lr: {
-           Root: {
-             timeline: [0, .5, 1].map((xx => ({
-               timeFraction: xx,
-               position: {
-                 kr: "catmull-rom-spline",
-                 point: [0, .5 === xx ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((xx => ({
-               timeFraction: xx,
-               rotation: {
- ... (20 more removed lines; see GitHub link above)
+         sceneDepth: (0, Tp.l)(op) && Tp.c[pp.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
+     }
+ 
+     function Op(pp, op) {
+       return op && function(pp) {
+         return Dp.test(pp)
+       }(pp) ? `${pp}_spot` : pp
+     }
+     const Dp = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
+ 
+     function ap(pp) {
+       if (void 0 === pp.builtIn) return "compiled";
+       const op = pp.plantless ? "builtin_plantless" : "builtin",
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L153` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L931) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L153)

```diff
-   40397: (xx, Ex, Hx) => {
+   40569: (pp, op, gp) => {
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L156` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L934-L935) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L156)

```diff
-       f: () => vx
+       h: () => zp,
+       j: () => Bp
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L158-L162` → after: `L937-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L937-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L937-L945) · [Before (L158-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L158-L162)

```diff
-     const Kx = new WeakMap;
- 
-     function rx(xx, Ex) {
-       return Kx.set(xx, Ex), xx
-     }
+     var Zp = gp(8);
+     const Tp = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function zp(pp) {
+       if (pp instanceof WebAssembly.RuntimeError) return !0;
+       const op = pp instanceof Error ? pp.stack : void 0;
+       return "string" === typeof op && Tp.test(op)
+     }
+     const Op = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L166` → after: `L949-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L949-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/292.js#L949-L971) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/292.js#L166)

```diff
-       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
+       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(pp instanceof Error) || !Op.test(pp.message)) return {};
+       if (!("detached" in gp)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Zp.S)(null === (op = (0, Zp.L)(gp, "detached")) || void 0 === op ? void 0 : op.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const ap = 500;
+ 
+     function Bp(pp) {
+       let op = "[object Object]";
+       try {
+         op = String(pp)
+       } catch {}
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/293.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/293.js#L4-L8)

```diff
-   40409: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => ox,
-       f: () => Bx,
-       j: () => rx
+   40588: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       ITEM_FILES_WITHOUT_SPRITE: () => Dp,
+       ITEM_SPRITES: () => zp,
+       ITEM_SPRITES_WITHOUT_FILE: () => Op,
+       ITEM_SPRITE_RUNS: () => Tp,
+       MAX_SPRITE_ITEM_ID: () => Zp
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L10-L390` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/293.js#L12-L16) · [Before (L10-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/293.js#L10-L390)

```diff
-     const Kx = 1024,
-       rx = 16,
-       vx = 36e4;
-     class Bx {
-       constructor(xx) {
-         this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let xx = 0; xx < this.boneCount; xx++)
-           if (0 !== this.touched[xx])
-             for (let Ex = 3 * xx; Ex < 3 * xx + 3; Ex++) {
-               const xx = this.rotation[Ex],
-                 Hx = this.position[Ex],
-                 Bx = this.scale[Ex];
-               xx >= -36e4 && xx <= vx || (this.rotation[Ex] = fx(xx, vx)), Hx >= -1024 && Hx <= Kx || (this.position[Ex] = fx(Hx, Kx)), Bx >= -rx && Bx <= rx || (this.scale[Ex] = fx(Bx, rx, 1))
-             }
- ... (365 more removed lines; see GitHub link above)
+     const Zp = 10397,
+       Tp = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       zp = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Op = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       Dp = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/294.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/294.js#L4-L6)

```diff
-   40424: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       settleGuestBackupConflict: () => Px
+   40627: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       rasterNametag: () => Op
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L56` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/294.js#L8-L33) · [Before (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/294.js#L8-L56)

```diff
-     var Kx = Hx(1382),
-       rx = Hx(2367),
-       vx = Hx(1524),
-       Bx = Hx(2300),
-       ox = Hx(25),
-       fx = Hx(2736),
-       cx = Hx(1404),
-       Tx = Hx(1102),
-       px = Hx(1331),
-       hx = Hx(2747);
-     async function Px() {
-       try {
-         await Bx.c;
-         const Ex = await px.userContextManager.getCurrentUserContext(),
-           Hx = Tx.c.heldConflict();
-         if (null === Hx) return;
- ... (33 more removed lines; see GitHub link above)
+     var Zp = gp(40636),
+       Tp = gp(40642),
+       zp = gp(40728);
+     async function Op(pp) {
+       var op;
+       await zp.j.load();
+       const gp = {
+           name: pp.name,
+           info: null,
+           colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
+           ranks: pp.ranks,
+           effects: [],
+           health: null,
+           Wa: null,
+           hideNameSeed: null,
+           player: !pp.isYou && void 0 === pp.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L62-L63` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/294.js#L60-L62) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/294.js#L62-L63)

```diff
-         whamm: Hx,
-         type: vx
+         canvas: gp,
+         x: Zp,
+         width: Tp
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L65` → after: `L64-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L64-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/294.js#L64-L191) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/294.js#L65)

```diff
-       return Hx === Ex.pageAccountId && null !== vx && (vx === Kx.d.ANONYMOUS || (0, rx.d)(vx)) && !(0, ox.g)(ox.d.get("gameState"))
+       if (0 === Tp || 0 === gp.height) return null;
+       if (jp ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === jp) return null;
+       const zp = jp.canvas;
+       zp.height = Math.min(gp.height, op), zp.width = Math.max(1, Math.round(Tp * zp.height / gp.height));
+       const Op = jp;
+       return Op.imageSmoothingQuality = "high", Op.drawImage(gp, Zp, 0, Tp, gp.height, 0, 0, zp.width, zp.height), {
+         cols: zp.width,
+         rows: zp.height,
+         pixels: Op.getImageData(0, 0, zp.width, zp.height).data
+       }
+     }
+     var Cp = gp(812),
+       ip = gp(4494);
+     const Up = 30,
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L69-L79` → after: `L195-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L195-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/294.js#L195-L218) · [Before (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/294.js#L69-L79)

```diff
-       let {
-         unread: Hx,
-         pageAccountId: Kx,
-         backup: rx
-       } = Ex;
-       (0, vx.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: xx,
-         unread: Hx ? "1" : "0",
-         page: Kx,
-         backup: rx.accountId
-       })
+       return new Promise((gp => {
+         const Zp = Tp => {
+           (0, zp.c)((() => {
+             if (!op()) return void gp(null);
+             const zp = pp.isConnected ? (0, Bp.g)((0, Bp.b)(pp)) : null;
+             null !== zp || Tp <= 1 || !pp.isConnected ? gp(zp) : Zp(Tp - 1)
+           }))
+         };
+         Zp(Up)
+       }))
+     }
+   },
+   40606: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Zp,
+       g: () => zp
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/295.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/295.js#L4-L8)

```diff
-   42223: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       reportShaderPackCouldntRun: () => px,
-       reportShaderPackFailedInGame: () => hx,
-       reportShaderPackSession: () => Px
+   43186: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op,
+       f: () => zp
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L10-L45` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/295.js#L9-L19) · [Before (L10-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/295.js#L10-L45)

```diff
-     var Kx = Hx(727),
-       rx = Hx(864),
-       vx = Hx(1828),
-       Bx = Hx(2225),
-       ox = Hx(1834),
-       fx = Hx(40441),
-       cx = Hx(1171),
-       Tx = Hx(5269);
- 
-     function px(xx) {
-       (0, Bx.reportClientError)("matchmake_failed", xx, Kx.q[Kx.q.SHADER_PACK])
-     }
- 
-     function hx() {
-       px("shaderPack:failedToCompile"), Tx.shaderPackPage.loadActivePreset().then((async xx => {
-         if (null !== xx && void 0 !== xx && xx.presetCopy) {
- ... (20 more removed lines; see GitHub link above)
+     var Zp = gp(2994),
+       Tp = gp(792);
+ 
+     function zp(pp, op) {
+       return null !== pp.gameSource && (0, Zp.m)(op, pp.gameSource)
+     }
+ 
+     function Op(pp, op) {
+       if (null === pp.gameSource || "" === pp.gameSource || null === op) return !0;
+       const gp = (0, Tp.l)(op) ? (0, Tp.t)(op) : null;
+       return null !== gp && zp(pp, gp)
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L48` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/295.js#L22) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/295.js#L48)

```diff
-   40441: (xx, Ex, Hx) => {
+   43129: (pp, op, gp) => {
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L50` → after: `L24-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L24-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/295.js#L24-L97) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/295.js#L50)

```diff
-       d: () => hx,
+       d: () => Dp
+     });
+     var Zp = gp(767),
+       Tp = gp(43132),
+       zp = gp(40992);
+     async function Op(pp) {
+       const op = await (0, Tp.h)({
+         Helmet: gp(43141),
+         Chestplate: gp(43143),
+         Gauntlets: gp(43152),
+         Leggings: gp(43161),
+         Boots: gp(43169)
+       } [Zp.d[pp]]);
+       try {
+         return (0, zp.q)(op)
+       } finally {
+ ... (58 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L62` → after: `L103-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L103-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/295.js#L103-L120) · [Before (L55-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/295.js#L55-L62)

```diff
-     var Kx = Hx(468),
-       rx = Hx(1105),
-       vx = Hx(1176),
-       Bx = Hx(42);
-     const ox = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
+     var Zp = gp(40980),
+       Tp = gp(40976),
+       zp = gp(43129),
+       Op = gp(43132);
+     const Dp = 396,
+       ap = 1,
+       Bp = 2,
+       Ip = 3,
+       lp = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L64-L101` → after: `L122-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L122-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/295.js#L122-L951) · [Before (L64-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/295.js#L64-L101)

```diff
-       fx = "playSessionGameNameWithVariation",
-       cx = "wasMatchmakePlayer";
- 
-     function Tx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
-       (0, vx.h)(xx, ox)
-     }
- 
-     function px() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
-     }
- 
-     function hx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
-       return (0, vx.e)(xx, ox)
-     }
- ... (22 more removed lines; see GitHub link above)
+       bp = {
+         File: 0,
+         Item: 1
+       },
+       jp = 0,
+       qp = 1,
+       Cp = 2;
+ 
+     function ip(pp) {
+       const op = (0, Zp.p)();
+       op.catch((() => {}));
+       let Tp = null;
+       return {
+         glbUrl: pp,
+         lifeformAtlasUrl: async pp => (await op).lifeformAtlasUrl(pp),
+         armourAtlasUrl: async () => (await gp.e(10).then((() => gp(38640)))).armourAtlasUrl,
+ ... (814 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/296.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/296.js#L4-L7)

```diff
-   42445: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx,
-       e: () => Bx
+   40627: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       rasterNametag: () => Op
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L17` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/296.js#L8-L34) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/296.js#L9-L17)

```diff
-     var Kx = Hx(2442);
-     let rx = !1;
- 
-     function vx() {
-       rx = !0
-     }
- 
-     function Bx() {
-       rx && (rx = !1, (0, Kx.b)())
+     var Zp = gp(40636),
+       Tp = gp(40642),
+       zp = gp(40728);
+     async function Op(pp) {
+       var op;
+       await zp.j.load();
+       const gp = {
+           name: pp.name,
+           info: null,
+           colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
+           ranks: pp.ranks,
+           effects: [],
+           health: null,
+           Wa: null,
+           hideNameSeed: null,
+           player: !pp.isYou && void 0 === pp.relation
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L20-L388` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/296.js#L37-L41) · [Before (L20-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/296.js#L20-L388)

```diff
-   40465: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx,
-       f: () => Bx,
-       g: () => ox
-     });
-     let Kx = !1;
-     const rx = [];
- 
-     function vx() {
-       return Kx
-     }
- 
-     function Bx(xx) {
-       if (Kx === xx) return !1;
-       Kx = xx;
- ... (353 more removed lines; see GitHub link above)
+   40646: (pp, op, gp) => {
+     function Zp(pp, op, gp) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
+       const Zp = document.createElement("canvas");
+       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L392-L394` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/296.js#L45) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/296.js#L392-L394)

```diff
-       Kx.c.update(xx, Ex), Tx.forEach((Ex => {
-         Ex(xx)
-       }))
+       return pp.getContext("2d", op)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L405-L995` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/296.js#L50) · [Before (L405-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/296.js#L405-L995)

```diff
-     });
-     var Kx = Hx(7158),
-       rx = Hx(7155),
-       vx = Hx(42108),
-       Bx = Hx(42115);
-     const ox = new Set(Kx.N),
-       fx = Kx.N.map((xx => (new TextEncoder).encode(xx))),
-       cx = new Map;
- 
-     function Tx(xx, Ex) {
-       var Hx;
-       return null === (Hx = cx.get(xx)) || void 0 === Hx ? void 0 : Hx[Ex]
-     }(0, Bx.g)(Kx.ic.NewOtherEntitySettings, (xx => {
-       xx.payloadKind === rx.tc.Msgpack && fx.some((Ex => function(xx, Ex) {
-         const Hx = Ex[0];
-         for (let Kx = xx.indexOf(Hx); - 1 !== Kx && Kx + Ex.length <= xx.length; Kx = xx.indexOf(Hx, Kx + 1)) {
- ... (575 more removed lines; see GitHub link above)
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L112` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/297.js#L4-L112)

```diff
-   40522: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Tx,
-       h: () => fx
-     });
-     var Kx = Hx(1811),
-       rx = Hx(2460),
-       vx = Hx(2437);
-     const Bx = 1e4;
-     let ox = 0;
- 
-     function fx(xx) {
-       const Ex = ++ox;
-       return new Promise((Hx => {
-         const ox = Ex => {
-             fx(), clearTimeout(cx), !1 === (null === Ex || void 0 === Ex ? void 0 : Ex.ok) && (0, Kx.reportAnalyticsClick)({
- ... (93 more removed lines; see GitHub link above)
+   40735: (pp, op, gp) => {
+     function Zp() {
+       return gp(40739)
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L115-L506` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/297.js#L9-L10) · [Before (L115-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/297.js#L115-L506)

```diff
-     function vx(xx, Ex) {
-       const Hx = xx.banned.map((xx => xx.name)),
-         Kx = new Set(Hx);
-       return {
-         here: rx(xx.here, Ex, xx.roles.map((xx => xx.role))),
-         away: xx.away.filter((xx => !Kx.has(xx.name))).map((xx => xx.name)),
-         banned: Hx
-       }
-     }
- 
-     function Bx(xx, Ex, Hx) {
-       const Kx = new Set([...xx.here, ...xx.away, ...xx.banned]),
-         rx = vx(Ex, Hx),
-         Bx = Ex => {
-           const Hx = rx[Ex].filter((xx => !Kx.has(xx)));
-           for (const xx of Hx) Kx.add(xx);
- ... (376 more removed lines; see GitHub link above)
+     function Tp() {
+       return gp(40744)
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L510-L552` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/297.js#L14) · [Before (L510-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/297.js#L510-L552)

```diff
-       let {
-         player: Ex,
-         isFriend: Hx = !1,
-         status: Kx,
-         showLocation: fx = void 0 === Kx,
-         zp: px,
-         onSendFriendRequest: hx,
-         actions: Px,
-         zIndex: Zx
-       } = xx;
-       const {
-         t: jx
-       } = (0, rx.J)();
-       let Yx = Kx;
-       null !== px && void 0 !== px && px.on && (Yx = (0, Tx.jsxs)(Tx.Fragment, {
-         children: [null !== Kx && void 0 !== Kx ? Kx : (0, Tx.jsx)(ox.b, {
- ... (27 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(pp)
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L741-L744` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/297.js#L19) · [Before (L741-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/297.js#L741-L744)

```diff
-       j: () => Kx,
-       m: () => cx,
-       n: () => Bx,
-       q: () => fx
+       g: () => Tp
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L747-L768` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/297.js#L22-L26) · [Before (L747-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/297.js#L747-L768)

```diff
-   40989: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     var Kx = Hx(76),
-       rx = Hx(4028);
- 
-     function vx() {
-       const xx = (0, rx.l)("lobbyLeaderboardInfo");
-       return (0, Kx.useMemo)((() => function(xx) {
-         if (null === xx) return null;
-         const Ex = Object.entries(xx),
-           Hx = Ex.filter((xx => {
-             let [, Ex] = xx;
-             return void 0 !== Ex
-           }));
- ... (6 more removed lines; see GitHub link above)
+   40739: (pp, op, gp) => {
+     pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   40744: (pp, op, gp) => {
+     pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   41338: (xx, Ex, Hx) => {
+   43549: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L6)

```diff
-       default: () => cE
+       openMobLineupPreview: () => Qp,
+       openMobPreview: () => xp,
+       openPetPreview: () => Ep
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L21` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L10-L29) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L8-L21)

```diff
-     Hx(8823);
-     var Kx = Hx(76),
-       rx = Hx(41346),
-       vx = Hx(41626),
-       Bx = Hx(41770),
-       ox = Hx(41821),
-       fx = Hx(41837),
-       cx = Hx(41937),
-       Tx = Hx(41945),
-       px = Hx(41527),
-       hx = Hx(41593),
-       Px = Hx(41949),
-       Zx = Hx(41955),
-       jx = Hx(41962);
+     var Zp = gp(42133),
+       Tp = gp(42425),
+       zp = gp(43555),
+       Op = gp(42738),
+       Dp = gp(42747),
+       ap = gp(42625),
+       Bp = gp(43565),
+       Ip = gp(44455),
+       lp = gp(44464),
+       bp = gp(41204),
+       jp = gp(43570),
+       qp = gp(43585),
+       Cp = gp(43600),
+       ip = gp(43603),
+       Up = gp(43744),
+       rp = gp(43613),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L23-L74` → after: `L31-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L31-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L31-L65) · [Before (L23-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L23-L74)

```diff
-     function Yx(xx) {
-       let Ex = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Hx = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Kx = [],
-         rx = xx.width || xx.size || 1,
-         vx = xx.height || xx.size || 1,
-         Bx = xx.depth || xx.size || 1,
-         ox = xx.wrap || !1;
-       let fx = void 0 === xx.topBaseAt ? 1 : xx.topBaseAt,
-         cx = void 0 === xx.bottomBaseAt ? 0 : xx.bottomBaseAt;
-       fx = (fx + 4) % 4, cx = (cx + 4) % 4;
-       let Tx = [2, 0, 3, 1][fx],
-         Px = [2, 0, 1, 3][cx],
-         Yx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (ox) {
-         Ex = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Yx = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
- ... (36 more removed lines; see GitHub link above)
+     function Rp(pp, op) {
+       const gp = function(pp) {
+         return pp.flatMap((pp => {
+           var op;
+           let [gp, Zp] = pp;
+           const Tp = void 0 === Zp || null === (op = (0, vp.j)(gp, Zp)) || void 0 === op ? void 0 : op.attachments;
+           return null !== Tp && void 0 !== Tp ? Tp : []
+         }))
+       }(op).map((op => function(pp, op) {
+         const {
+           modelGlb: gp,
+           texture: Zp
+         } = op, Tp = (0, Up.d)(op), zp = `${(0,rp.e)(gp,Zp)}|${Tp.keepTransforms}`;
+         let Op = Sp.get(zp);
+         return Op || (Op = (0, Vp.e)(pp, gp, Zp, Tp).then(Vp.i, (pp => {
+           throw Sp.delete(zp), pp
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L76-L81` → after: `L67-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L67-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L67-L87) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L76-L81)

```diff
-     function Sx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Kx = new Px.e(xx, Hx);
-       Ex.sideOrientation = Px.e._GetDefaultSideOrientation(Ex.sideOrientation), Kx._originalBuilderSideOrientation = Ex.sideOrientation;
-       return Yx(Ex).applyToMesh(Kx, Ex.updatable), Kx
+     function Wp() {
+       if (null !== np) return np;
+       const pp = document.createElement("canvas");
+       pp.classList.add("MobPreviewCanvas");
+       const op = new Zp.c(pp, !0, {
+         preserveDrawingBuffer: !0
+       });
+       op.Bx = (0, dp.g)().sl.engine.Bx;
+       const gp = new Tp.e(op);
+       gp.clearColor = new Op.e(0, 0, 0, 0), gp.ambientColor = new Op.c(1, 1, 1);
+       const Bp = new zp.b("Xb", Math.PI / 2, Math.PI / 2, 1, Dp.j.Zero(), gp),
+         Ip = new ap.c("light", new Dp.j(-.1, 1, -.3), gp);
+       return Ip.diffuse = new Op.c(1, 1, 1), Ip.specular = new Op.c(1, 1, 1), Ip.groundColor = new Op.c(.5, .5, .5), gp.onBeforeCameraRenderObservable.add((() => {
+         const pp = (0, dp.g)();
+         pp.Jl && pp.sl.fY.flushWithoutCulling()
+       })), np = {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L96-L124` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L91-L93) · [Before (L96-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L96-L124)

```diff
-       const Ex = [],
-         Hx = [],
-         Kx = xx.lines,
-         rx = xx.colors,
-         vx = [];
-       let Bx = 0;
-       for (let fx = 0; fx < Kx.length; fx++) {
-         const xx = Kx[fx];
-         for (let Kx = 0; Kx < xx.length; Kx++) {
-           const {
-             x: ox,
-             y: cx,
-             z: Tx
-           } = xx[Kx];
-           if (Hx.push(ox, cx, Tx), rx) {
-             const xx = rx[fx],
- ... (13 more removed lines; see GitHub link above)
+       return Xp[pp] ??= (0, ip.o)(pp, Wp().ip, !0).catch((op => {
+         throw delete Xp[pp], op
+       })), Xp[pp]
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L128-L167` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L97-L100) · [Before (L128-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L128-L167)

```diff
-       const Ex = xx.dashSize || 3,
-         Hx = xx.gapSize || 1,
-         Kx = xx.dashNb || 200,
-         rx = xx.points,
-         vx = [],
-         Bx = [],
-         ox = px.m.Zero();
-       let fx, cx, Tx, hx = 0,
-         Px = 0;
-       for (Tx = 0; Tx < rx.length - 1; Tx++) rx[Tx + 1].subtractToRef(rx[Tx], ox), hx += ox.length();
-       const jx = hx / Kx,
-         Yx = Ex * jx / (Ex + Hx);
-       for (Tx = 0; Tx < rx.length - 1; Tx++) {
-         rx[Tx + 1].subtractToRef(rx[Tx], ox), fx = Math.floor(ox.length() / jx), ox.normalize();
-         for (let xx = 0; xx < fx; xx++) cx = jx * xx, vx.push(rx[Tx].x + cx * ox.x, rx[Tx].y + cx * ox.y, rx[Tx].z + cx * ox.z), vx.push(rx[Tx].x + (cx + Yx) * ox.x, rx[Tx].y + (cx + Yx) * ox.y, rx[Tx].z + (cx + Yx) * ox.z), Bx.push(Px, Px + 1), Px += 2
-       }
- ... (24 more removed lines; see GitHub link above)
+       let op = mp.get(pp);
+       return op || (op = sp.q[pp].loadModel(Wp().ip, !1).then((pp => (pp.dF(!1), pp)), (op => {
+         throw mp.delete(pp), op
+       })), mp.set(pp, op)), op
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L277-L288` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L106-L115) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L277-L288)

```diff
-         heatmap: Ex,
-         scale: Hx,
-         fullyOpaqueFrom: px,
-         bounds: hx,
-         fitBounds: Px,
-         schematic: Zx,
-         controls: jx,
-         onStepTime: Yx,
-         onShowAllTime: dx,
-         onTogglePlaying: Gx,
-         getReadout: ux = null
-       } = xx;
+         mobType: Tp,
+         variation: zp,
+         animation: Op
+       } = pp, ap = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Up = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, vp = arguments.length > 3 ? arguments[3] : void 0;
+       const Sp = null !== (op = null === ap || void 0 === ap ? void 0 : ap.size) && void 0 !== op ? op : 1,
+         kp = null !== (gp = null === ap || void 0 === ap ? void 0 : ap.cosmetics) && void 0 !== gp ? gp : [],
+         Mp = null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.Fy) && void 0 !== Zp ? Zp : null;
+       let np = !1,
+         Xp = null,
+         mp = null;
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L290-L355` → after: `L117-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L117-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L117-L138) · [Before (L290-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L290-L355)

```diff
-         t: ax
-       } = (0, Fx.J)(), {
-         clientEscMenuOptions: Rx
-       } = (0, Xx.j)(["clientEscMenuOptions"]), tx = (0, Kx.useRef)(null), bx = (0, Kx.useRef)(null), Qx = (0, Kx.useRef)(null), nx = (0, qx.d)(tx), [ix, xE] = (0, Kx.useState)(!1), [EE, HE] = (0, Kx.useState)(!1), [KE, rE] = (0, Kx.useState)(!0), vE = (0, Kx.useRef)(!1), [BE, fE] … [truncated]
-       DE[0] === wE[0] && DE[1] === wE[1] && DE[2] === wE[2] || (FE(wE), null !== QE && nE({
-         ...QE,
-         position: aE(QE.position, aE(DE, RE(wE, -1)))
-       }));
-       const XE = (0, Kx.useMemo)((() => function(xx) {
-           return [xx.max[0] - xx.min[0] + 1, xx.max[1] - xx.min[1] + 1, xx.max[2] - xx.min[2] + 1]
-         }(hx)), [hx]),
-         qE = (0, Kx.useMemo)((() => function(xx, Ex) {
-           const Hx = [],
-             Kx = [];
-           for (const [rx, vx] of Object.entries(xx.frequencies)) {
-             const xx = Number(rx);
- ... (50 more removed lines; see GitHub link above)
+         engine: wp,
+         ip: Pp
+       } = Wp(), Hp = Pp.onBeforeRenderObservable.add((() => {
+         var pp;
+         null === (pp = mp) || void 0 === pp || pp.render(wp.getDeltaTime())
+       })), Yp = null === Mp ? null : Gp(Mp).catch((pp => (console.error(`Mob preview: could not load ${Mp}`, pp), null)));
+       return Promise.all([cp(Tp), Yp, Rp(Wp().ip, kp)]).then((pp => {
+         var op, gp, Zp, Rp;
+         let [cp, Gp, wp] = pp;
+         if (np) return;
+         const Pp = (0, dp.g)().sl.fY,
+           {
+             hitBoxDimensions: Hp
+           } = (0, Ip.d)(Tp),
+           Yp = Fp.d / Math.max(Hp.height, Hp.width);
+         if (Xp = (0, ip.g)(Tp, Yp * Sp, !0, !0), Pp.setPosition(Xp, Up, -Hp.height * Yp / 2 + (null !== (op = null === ap || void 0 === ap ? void 0 : ap.lift) && void 0 !== op ? op : 0) * Fp.e, 0), Pp.setRotationEulerY(Xp, Lp), cp.meshApi instanceof yp.e && kp.length > 0) {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L357-L372` → after: `L140-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L140-L144) · [Before (L357-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L357-L372)

```diff
-               if (rx > vx) return null;
-               const Bx = [0, 1, 2].map((Kx => Math.min(Hx[Kx] - 1, Math.max(0, Math.floor(xx[Kx] + Ex[Kx] * rx))))),
-                 ox = [0, 1, 2].map((xx => Math.sign(Ex[xx]))),
-                 fx = [0, 1, 2].map((Hx => {
-                   if (0 === ox[Hx]) return 1 / 0;
-                   return ((ox[Hx] > 0 ? Bx[Hx] + 1 : Bx[Hx]) - xx[Hx]) / Ex[Hx]
-                 })),
-                 cx = [0, 1, 2].map((xx => 0 === ox[xx] ? 1 / 0 : Math.abs(1 / Ex[xx])));
-               let Tx = null;
-               for (;;) {
-                 const xx = Kx(Bx[0], Bx[1], Bx[2]);
-                 if (xx >= 1) return Bx;
-                 xx > 0 && (Tx = [Bx[0], Bx[1], Bx[2]]);
-                 const Ex = fx[0] < fx[1] ? fx[0] < fx[2] ? 0 : 2 : fx[1] < fx[2] ? 1 : 2;
-                 if (fx[Ex] > vx) return Tx;
-                 if (Bx[Ex] += ox[Ex], fx[Ex] += cx[Ex], Bx[Ex] < 0 || Bx[Ex] >= Hx[Ex]) return Tx
+               of pp) {
+               const pp = Op.get(zp.modelNode);
+               if (!pp) {
+                 console.error(`Mob preview: attachment node ${zp.modelNode} not found in ${zp.modelGlb}`);
+                 continue
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L374-L393` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L146-L151) · [Before (L374-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L374-L393)

```diff
-             }(yE.position, jE(yE), XE, ((Ex, Kx, rx) => (0, Ix.z)(xx(Ex, Kx, rx), Hx, px)));
-           return null === Kx ? null : {
-             x: Kx[0] + wE[0],
-             y: Kx[1] + wE[1],
-             z: Kx[2] + wE[2],
-             value: xx(Kx[0], Kx[1], Kx[2])
-           }
-         }), [cE, Ex, wE, yE, XE, Hx, px]),
-         {
-           keyHandlers: ME
-         } = (0, lx.e)({
-           isEnabled: cE,
-           claimedKeyCodes: Ox,
-           AZ: xx => {
-             nE((Ex => function(xx, Ex) {
-               const Hx = [Math.sin(xx.heading), 0, Math.cos(xx.heading)],
- ... (4 more removed lines; see GitHub link above)
+               let Dp = null;
+               try {
+                 Dp = (0, rp.c)(pp, `${pp.name}Worn`), (0, Vp.m)(Dp, zp, gp, op)
+               } catch (Tp) {
+                 var Zp;
+                 console.error(`Mob preview: could not wear ${zp.modelNode} of ${zp.modelGlb}`, Tp), null === (Zp = Dp) || void 0 === Zp || Zp.dispose()
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L454-L654` → after: `L154-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L154-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L154-L174) · [Before (L454-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L454-L654)

```diff
-           }(xx, UE.current.fieldOfView)
-         } catch (Hx) {
-           return console.error("Failed to start the 3D heatmap", Hx), void xE(!0)
-         }
-         return Qx.current = Ex, Ex.engine.runRenderLoop((() => {
-           const xx = Ex.camera;
-           xx.fov !== Ex.targetFieldOfView && (xx.fov += (Ex.targetFieldOfView - xx.fov) * (xx.fov > Ex.targetFieldOfView ? .3 : .2), Math.abs(Ex.targetFieldOfView - xx.fov) < 5e-4 && (xx.fov = Ex.targetFieldOfView), Ex.needsRender = !0), Ex.needsRender && (Ex.xx.render(), Ex.need … [truncated]
-         })), () => {
-           Qx.current = null, Ex.engine.dispose()
-         }
-       }), []), (0, Kx.useEffect)((() => {
-         const xx = bx.current;
-         if (!xx) return;
-         const Ex = () => {
-             vE.current = !1, HE(document.pointerLockElement === xx)
-           },
- ... (185 more removed lines; see GitHub link above)
+           }(wp, Xp)
+         } else cp.meshApi.updateVariation(Xp, Tp, null !== zp && void 0 !== zp ? zp : "default");
+         null !== Mp && null !== Gp && function(pp, op, gp, Zp) {
+           var Tp;
+           const zp = sp.q[pp],
+             Op = (0, qp.o)();
+           (0, qp.i)(zp, null === (Tp = (0, Ap.c)(gp).meshMetadata.heldItemPositionParams) || void 0 === Tp ? void 0 : Tp.itemOffset, Op);
+           const ap = Jp.c * Op.Al.y,
+             Ip = Op.usesQuaternion ? Op.quaternion : Dp.d.FromEulerVector(Op.rotation),
+             lp = new Bp.d(`${op.name}Hand`, Wp().ip);
+           lp.position.Ix((0, Cp.d)(Op.position, Ip, ap, zp.heldModelOffsetY())), lp.rotationQuaternion = Ip, lp.Al.set(Op.Al.x, ap, Op.Al.z), op.clone(`${op.name}Held`, lp).dF(!0);
+           const bp = (0, dp.g)().sl.fY;
+           bp.attachTransformNode(lp, Zp, bp.getNamedNode(Zp, "ArmRightMesh"))
+         }(Mp, Gp, Tp, Xp), Pp.set(Xp, "aOpacity", 1);
+         const xp = null !== (gp = (0, Ap.c)(Tp).meshMetadata.lifeformTypeForModelOverride) && void 0 !== gp ? gp : Tp;
+         mp = new jp.d, mp.thinInstMgr = Pp, mp.EY = Xp, mp.Cx = Pp.iG(Xp, 0), mp.modelLifeformType = xp, mp.nodeNameAliases = null !== (Zp = null === (Rp = (0, lp.d)(xp)) || void 0 === Rp ? void 0 : Rp.nodeNameAliases) && void 0 !== Zp ? Zp : null, mp.startAnimation(Op, bp.d.Move … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L659-L816` → after: `L179-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L179-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L179-L203) · [Before (L659-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L659-L816)

```diff
-         heading: Ex,
-         pitch: Hx,
-         onViewFrom: rx,
-         onTurn: vx,
-         onFlip: Bx
-       } = xx;
-       const {
-         t: ox
-       } = (0, Fx.J)(), fx = (0, Kx.useRef)(null), cx = jE({
-         heading: Ex,
-         pitch: Hx
-       }), Tx = YE(Ex), px = AE(cx, Tx), hx = rE + vE + 2, Px = KE.flatMap((xx => [1, -1].map((Ex => {
-         const Hx = RE(xx.direction, Ex);
-         return {
-           ...xx,
-           sign: Ex,
- ... (142 more removed lines; see GitHub link above)
+         mobType: op,
+         variation: gp,
+         metaInfo: Zp,
+         tamed: Tp
+       } = pp, zp = !1, Op = null, Dp = 0;
+       const ap = (0, dp.g)(),
+         Bp = ap.sl.fY,
+         Ip = pp => {
+           Dp += Mp * (pp / 1e3) % (2 * Math.PI), Bp.setRotationEulerY(Op, Dp)
+         };
+       return cp(op).then((pp => {
+         if (zp) return;
+         Op = (0, ip.g)(op, kp, !0, !0), Bp.setPosition(Op, 0, -kp, 0), pp.meshApi.updateVariation(Op, op, gp);
+         const Dp = {
+           wool: "Sheared" !== Zp,
+           saddle: "Saddled" === Zp,
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L833-L839` → after: `L206-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L206-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L206-L234) · [Before (L833-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L833-L839)

```diff
- 
-     function jE(xx) {
-       return [Math.sin(xx.heading) * Math.cos(xx.pitch), -Math.sin(xx.pitch), Math.cos(xx.heading) * Math.cos(xx.pitch)]
-     }
- 
-     function YE(xx) {
-       return [Math.cos(xx), 0, -Math.sin(xx)]
+     class Hp {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
+         this.place = op, this.remove = null;
+         const {
+           engine: Zp,
+           ip: Tp,
+           canvas: zp,
+           camera: Op
+         } = Wp();
+         pp.appendChild(zp), Op.fov = gp, Op.radius = Fp.e / (2 * Math.tan(gp / 2)), Zp.resize(), Zp.runRenderLoop((() => {
+           Tp.render()
+         }))
+       }
+       show(pp) {
+         var op;
+ ... (13 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L841-L859` → after: `L236-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L236-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L236-L259) · [Before (L841-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L841-L859)

```diff
- 
-     function SE(xx, Ex, Hx) {
-       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: xE,
-         pitch: EE
-       };
-       const rx = [xx.max[0] - xx.min[0], xx.max[1] - xx.min[1], xx.max[2] - xx.min[2]],
-         vx = jE(Kx),
-         Bx = YE(Kx.heading),
-         ox = AE(vx, Bx),
-         fx = Math.tan(Hx / 2),
-         cx = fx * Ex;
-       let Tx = 1;
-       for (const px of [-rx[0] / 2, rx[0] / 2])
-         for (const xx of [-rx[1] / 2, rx[1] / 2])
-           for (const Ex of [-rx[2] / 2, rx[2] / 2]) {
- ... (3 more removed lines; see GitHub link above)
+     class Yp {
+       constructor(pp) {
+         this.preview = void 0, this.view = {
+           figures: [],
+           shown: []
+         }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Hp(pp, (() => () => {}), .3)
+       }
+       show(pp) {
+         pp.figures !== this.view.figures && this.preload(pp.figures), this.view = pp, this.place()
+       }
+       resize(pp, op) {
+         this.preview.resize(pp, op), this.aspect = pp / op, this.place()
+       }
+       close() {
+         this.preview.close();
+         for (const pp of this.placed) null === pp || void 0 === pp || pp.remove();
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L861-L864` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L261) · [Before (L861-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L861-L864)

```diff
-       return {
-         position: aE([xx.min[0] + rx[0] / 2, xx.min[1] + rx[1] / 2, xx.min[2] + rx[2] / 2], RE(vx, -Tx * HE)),
-         heading: Kx.heading,
-         pitch: Kx.pitch
+           of pp) null !== gp && Gp(gp).catch(op), Rp(Wp().ip, Zp).catch(op)
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L866-L876` → after: `L263-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L263-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L263-L301) · [Before (L866-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L866-L876)

```diff
-     }
- 
-     function dE(xx, Ex, Hx) {
-       const Kx = uE(xx),
-         rx = uE(Hx),
-         vx = aE(xx.position, RE(Ex, -1)),
-         Bx = [0, 1, 2].reduce(((xx, Ex) => aE(xx, RE(rx[Ex], tE(vx, Kx[Ex])))), [0, 0, 0]);
-       return {
-         position: aE(Ex, Bx),
-         heading: Hx.heading,
-         pitch: Hx.pitch
+       place() {
+         const {
+           figures: pp,
+           shown: op
+         } = this.view, gp = pp.map(((gp, Zp) => {
+           var Tp;
+           const zp = null !== (Tp = this.placed[Zp]) && void 0 !== Tp ? Tp : null;
+           if (!op[Zp]) return null === zp || void 0 === zp || zp.remove(), null;
+           const Op = (Dp = (Zp + .5) / pp.length, ap = this.aspect, (.5 - Dp) * Fp.e * ap);
+           var Dp, ap;
+           if (null !== zp && zp.figure === gp && zp.x === Op) return zp;
+           null === zp || void 0 === zp || zp.remove();
+           const Bp = {
+             figure: gp,
+             x: Op,
+             placed: !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L881` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L306) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L881)

```diff
-       return RE(aE(xx.min, xx.max), .5)
+       return new Hp(pp, wp)
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L885-L930` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L310) · [Before (L885-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L885-L930)

```diff
-       const Ex = jE(xx),
-         Hx = YE(xx.heading);
-       return [Ex, Hx, AE(Ex, Hx)]
-     }
- 
-     function aE(xx, Ex) {
-       return [xx[0] + Ex[0], xx[1] + Ex[1], xx[2] + Ex[2]]
-     }
- 
-     function RE(xx, Ex) {
-       return [xx[0] * Ex, xx[1] * Ex, xx[2] * Ex]
-     }
- 
-     function tE(xx, Ex) {
-       return xx[0] * Ex[0] + xx[1] * Ex[1] + xx[2] * Ex[2]
-     }
- ... (30 more removed lines; see GitHub link above)
+       return new Yp(pp)
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L934-L940` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L314) · [Before (L934-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L934-L940)

```diff
-       if (!Number.isFinite(xx)) return xx;
-       const Ex = xx - vx * Math.floor(xx / vx);
-       return Ex < vx ? Ex : 0
-     }
- 
-     function Tx(xx, Ex) {
-       return xx + fx(xx, Ex)
+       return new Hp(pp, Pp)
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L942` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L316-L317) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L942)

```diff
- 
+   },
+   40769: (pp, op, gp) => {
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L944-L962` → after: `L319-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L319-L326) · [Before (L944-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L944-L962)

```diff
-       return Math.max(-Kx, Math.min(Kx, xx))
-     }
- 
-     function hx(xx, Ex, Hx) {
-       const Kx = Math.cos(Ex);
-       return Hx[0] = Kx * Math.sin(xx), Hx[1] = -Math.sin(Ex), Hx[2] = Kx * Math.cos(xx), Hx
-     }
- 
-     function Px(xx, Ex, Hx, Kx) {
-       const rx = Math.sqrt(xx * xx + Hx * Hx);
-       return rx < Bx && Math.abs(Ex) < Bx || (rx >= Bx && (Kx.heading = Math.atan2(xx, Hx)), Kx.pitch = px(Math.atan2(-Ex, rx) + 0)), Kx
-     }
- 
-     function Zx(xx, Ex) {
-       return Px(xx[0], xx[1], xx[2], Ex)
-     }
- ... (3 more removed lines; see GitHub link above)
+       let op = zp[pp];
+       const gp = pp.split(" ");
+       if (gp.splice(gp.length - 2, 2), gp.length > 0) {
+         const pp = gp.join(" "),
+           Zp = Tp[pp];
+         Zp && (op = Zp)
+       }
+       return op
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L967` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L329-L330) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L967)

```diff
-       c: () => Bx
+       c: () => zp,
+       f: () => Zp
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L969-L979` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/298.js#L332-L356) · [Before (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/298.js#L969-L979)

```diff
-     var Kx = Hx(3998),
-       rx = Hx(4003);
- 
-     function vx() {
-       document.pointerLockElement && document.exitPointerLock()
-     }
- 
-     function Bx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
-       (0, rx.r)(Kx.g.PointerLock, Kx.k.Releasing, 0, 0, 0), xx()
-     }
+     const Tp = {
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
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L681` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/299.js#L4-L681)

```diff
-   42529: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => fx,
-       f: () => ox
-     });
-     var Kx = Hx(4202),
-       rx = Hx(1391),
-       vx = Hx(40225),
-       Bx = Hx(1482);
- 
-     function ox(xx) {
-       return `AchievementDifficulty-${xx}`
-     }
- 
-     function fx(xx) {
-       let {
- ... (662 more removed lines; see GitHub link above)
+   40831: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L685` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/299.js#L8-L12) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/299.js#L685)

```diff
-       h: () => ox
+       j: () => hp,
+       m: () => Ep,
+       p: () => Gp,
+       t: () => Qp,
+       v: () => Yp
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L687-L689` → after: `L14-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L14-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/299.js#L14-L79) · [Before (L687-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/299.js#L687-L689)

```diff
-     const Kx = "Plugin|Achievements",
-       rx = 8,
-       vx = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+     var Zp = gp(937),
+       Tp = gp(106),
+       zp = gp(848),
+       Op = gp(1008),
+       Dp = gp(5778),
+       ap = gp(6543),
+       Bp = gp(1259),
+       Ip = gp(1697),
+       lp = gp(6546),
+       bp = gp(3084),
+       jp = gp(6558),
+       qp = gp(40835),
+       Cp = gp(40839),
+       ip = gp(40843);
+     const Up = 1048576,
+       rp = 1024 * Up,
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L692` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/299.js#L82-L83) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/299.js#L692)

```diff
-       return "object" === typeof xx && null !== xx && !Array.isArray(xx)
+       var op;
+       return dp + (0, Cp.h)(null !== (op = pp.jsFloor) && void 0 !== op ? op : null) - Cp.d
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L696` → after: `L87-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L87-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/299.js#L87-L221) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/299.js#L696)

```diff
-       return Bx(xx) && vx.includes(xx.achKind) ? xx : (console.warn("Ignored a malformed achievements message"), null)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp) + pp * Vp
+     }
+ 
+     function Lp() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wp(),
+         op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.siteUsed;
+       if ("android" !== pp.os || "mobileAndroid" === op) return !0;
+       const {
+         footprintBytes: gp,
+         basis: Zp
+       } = yp(pp, sp(pp));
+       return "android" === Zp || gp > 2 * rp
+     }
+ 
+     function kp(pp, op) {
+       const gp = Math.min(pp, Jp(qp.e, op));
+ ... (119 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L699` → after: `L224-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L224-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/299.js#L224-L298) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/299.js#L699)

```diff
-   42570: () => {}
+   40839: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => lp,
+       d: () => Op,
+       h: () => Ip,
+       j: () => Bp
+     });
+     var Zp = gp(40561);
+     const Tp = 216 * Zp.f,
+       zp = 92 * Zp.c,
+       Op = 64 * Zp.f,
+       Dp = 136 * Zp.f,
+       ap = 16 * Zp.f;
+ 
+     function Bp() {
+       var pp, op;
+ ... (59 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   41123: (xx, Ex, Hx) => {
+   42956: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L6)

```diff
-       b: () => cx
+       b: () => Zp,
+       d: () => Tp
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L9` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L9-L25) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L8-L9)

```diff
-     var Kx = Hx(6683);
-     const rx = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     const Zp = "The world isn't loaded, so no blocks can be seen.",
+       Tp = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42897: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Cp,
+       e: () => dp,
+       g: () => rp,
+       j: () => ip
+     });
+     var Zp = gp(20),
+       Tp = gp(42906),
+       zp = gp(40925),
+       Op = gp(42912),
+       Dp = gp(42892),
+       ap = gp(42921),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L12-L18` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L28-L30) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L12-L18)

```diff
-       return new Promise(((Ex, Hx) => {
-         xx.onsuccess = () => {
-           Ex(xx.result)
-         }, xx.onerror = () => {
-           Hx(xx.error)
-         }
-       }))
+       var op, gp;
+       const Zp = (0, zp.h)();
+       return Zp ? null === (op = (0, Tp.b)(Zp.api, pp[0], pp[1], pp[2])) || void 0 === op || null === (gp = op.persisted) || void 0 === gp ? void 0 : gp.shared : void 0
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L22-L31` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L34) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L22-L31)

```diff
-       return new Promise(((Ex, Hx) => {
-         xx.oncomplete = () => {
-           Ex()
-         }, xx.onerror = () => {
-           Hx(xx.error)
-         }, xx.onabort = () => {
-           var Ex;
-           Hx(null !== (Ex = xx.error) && void 0 !== Ex ? Ex : new Error("IndexedDB transaction aborted"))
-         }
-       }))
+       return `${pp[0]},${pp[1]},${pp[2]}`
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L34-L35` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L40-L41) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L34-L35)

```diff
-     function ox(xx) {
-       return IDBKeyRange.bound([xx], [xx, []])
+     function Cp() {
+       return qp
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L38-L52` → after: `L44-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L44-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L44-L55) · [Before (L38-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L38-L52)

```diff
-     function fx(xx, Ex) {
-       return IDBKeyRange.bound([xx, Ex], [xx, Ex, []])
-     }
-     class cx {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+     function ip(pp) {
+       const op = null !== jp && jp.key === lp(pp.pos) ? jp.type : null;
+       if (null === op) return pp;
+       let gp = null;
+       if ("Iron" === op) {
+         const {
+           cachedPasskey: op,
+           ...Zp
+         } = Up(pp.pos);
+         gp = {
+           Ga: null !== op && void 0 !== op ? op : [0, 0, 0, 0],
+           ...Zp
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L55-L74` → after: `L58-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L58-L61) · [Before (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L55-L74)

```diff
-       putRecording(xx) {
-         this.write(["recordings"], (Ex => {
-           Ex.objectStore("recordings").put(xx)
-         }))
-       }
-       putVideoSequence(xx, Ex, Hx) {
-         this.write(["recordings", "videoSequences"], (Kx => {
-           Kx.objectStore("recordings").put(xx), Kx.objectStore("videoSequences").put({
-             recordingId: xx.recordingId,
-             segmentId: Ex,
-             sequence: Hx
-           })
-         }))
-       }
-       appendVideo(xx, Ex) {
-         this.write(["videoHeaders", "videoChunks"], (Hx => {
- ... (4 more removed lines; see GitHub link above)
+       return {
+         ...pp,
+         type: op,
+         ironChest: gp
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L76-L81` → after: `L63-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L63-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L63-L102) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L76-L81)

```diff
-       putVideoProgress(xx, Ex) {
-         this.write(["videoProgress", "videoChunks"], (Hx => {
-           if (Hx.objectStore("videoProgress").put(xx), Ex > 0) {
-             const {
-               recordingId: Kx,
-               segmentId: rx
+     }
+ 
+     function Up(pp) {
+       const op = Ip(pp),
+         gp = null === op || void 0 === op ? void 0 : op.ownerDbId,
+         Zp = function(pp) {
+           var op;
+           let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ip(pp);
+           const Zp = lp(pp),
+             Tp = bp.get(Zp);
+           return Tp ? Tp.lastOpened < (null !== (op = null === gp || void 0 === gp ? void 0 : gp.passkeyLastUpdated) && void 0 !== op ? op : 0) ? (bp.delete(Zp), null) : [...Tp.Ga] : null
+         }(pp, op);
+       return void 0 === gp ? {
+         cachedPasskey: Zp
+       } : {
+         ownerDbId: gp,
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L83-L117` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L104-L107) · [Before (L83-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L83-L117)

```diff
-             Hx.objectStore("videoChunks").delete(IDBKeyRange.bound([Kx, rx, 0], [Kx, rx, Ex], !1, !0))
-           }
-         }))
-       }
-       removeVideoChunks(xx, Ex) {
-         this.write(["videoChunks"], (Hx => {
-           Hx.objectStore("videoChunks").delete(fx(xx, Ex))
-         }))
-       }
-       removeVideo(xx, Ex) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Hx => {
-           Hx.objectStore("videoHeaders").delete([xx, Ex]), Hx.objectStore("videoChunks").delete(fx(xx, Ex)), Hx.objectStore("videoSequences").delete([xx, Ex]), Hx.objectStore("videoProgress").delete([xx, Ex])
-         }))
-       }
-       putTelemetry(xx) {
-         this.write(["telemetry"], (Ex => {
- ... (19 more removed lines; see GitHub link above)
+             if (null === gp) return void pp(null);
+             const Zp = (0, zp.h)(),
+               Tp = (0, zp.t)();
+             Zp && Tp && pp(Tp.readBoardToEdit(Zp.api, Zp.chunks, gp))
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L119-L169` → after: `L109-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L109-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L109-L120) · [Before (L119-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L119-L169)

```diff
-         }))
-       }
-       putDomTail(xx) {
-         this.tailRecordings.add(xx.recordingId), this.write(["domTail"], (Ex => {
-           Ex.objectStore("domTail").put(xx)
-         }))
-       }
-       removeDomTail(xx, Ex) {
-         this.write(["domTail"], (Hx => {
-           Hx.objectStore("domTail").delete(fx(xx, Ex))
-         }))
-       }
-       removeDom(xx, Ex) {
-         this.write(["dom"], (Hx => {
-           Hx.objectStore("dom").delete([xx, Ex])
-         }))
- ... (35 more removed lines; see GitHub link above)
+         },
+         ironChestOpenRequested: {
+           watch: pp => (0, Zp.f)("OpenIronChest", (op => {
+             let {
+               pos: gp
+             } = op;
+             pp(function(pp) {
+               return {
+                 pos: pp,
+                 ...Up(pp)
+               }
+             }(gp))
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L172-L182` → after: `L123-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L123-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L123-L131) · [Before (L172-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L172-L182)

```diff
-       }
-       async deleteRecording(xx) {
-         const Ex = (await this.open()).transaction([...rx], "readwrite");
-         Ex.objectStore("recordings").delete(xx);
-         for (const Hx of rx.slice(1)) Ex.objectStore(Hx).delete(ox(xx));
-         await Bx(Ex)
-       }
-       async forgetSent(xx, Ex) {
-         const Hx = (await this.open()).transaction([...rx], "readwrite"),
-           {
-             recordingId: Kx
+       },
+       dp = {
+         writeOnBoard(pp) {
+           var op;
+           let {
+             pos: gp,
+             text: Zp,
+             nD: Tp,
+             textSize: Op
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L184-L223` → after: `L133-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L133-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L133-L167) · [Before (L184-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L184-L223)

```diff
-         Hx.objectStore("recordings").put(xx);
-         for (const rx of Ex.videoSegmentIds) Hx.objectStore("videoHeaders").delete([Kx, rx]), Hx.objectStore("videoChunks").delete(fx(Kx, rx)), Hx.objectStore("videoSequences").delete([Kx, rx]), Hx.objectStore("videoProgress").delete([Kx, rx]);
-         for (const rx of Ex.telemetrySequences) Hx.objectStore("telemetry").delete([Kx, rx]);
-         for (const rx of Ex.domSequences) Hx.objectStore("dom").delete([Kx, rx]);
-         for (const rx of Ex.domTailChunks) Hx.objectStore("domTail").delete(fx(Kx, rx));
-         for (const rx of Ex.timelineUuids) Hx.objectStore("timeline").delete([Kx, rx]);
-         await Bx(Hx)
-       }
-       write(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx => {
-           this.fail(xx)
-         };
-         if (this.failed) return;
-         const Kx = Kx => {
-           try {
-             var rx;
- ... (24 more removed lines; see GitHub link above)
+           null === (op = (0, zp.h)()) || void 0 === op || op.send(Dp.c.UpdateBoard, (0, Dp.$)({
+             kD: gp,
+             MD: Zp,
+             nD: Tp,
+             XD: Op
+           }))
+         },
+         writeBook(pp) {
+           var op;
+           let {
+             pages: gp,
+             title: Zp,
+             published: Tp
+           } = pp;
+           null === (op = (0, zp.h)()) || void 0 === op || op.send(Dp.c.UpdateBook, (0, Dp.ab)({
+             oB: gp,
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L266` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L171) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L266)

```diff
-   41075: (xx, Ex, Hx) => {
+   42942: (pp, op, gp) => {
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L268-L270` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L173-L175) · [Before (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L268-L270)

```diff
-       c: () => fx,
-       g: () => vx,
-       k: () => ox
+       d: () => lp,
+       f: () => Op,
+       j: () => Ip
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L272-L273` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L177-L179) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L272-L273)

```diff
-     var Kx = Hx(41054);
-     const rx = new TextEncoder;
+     var Zp = gp(42882),
+       Tp = gp(7407),
+       zp = gp(40925);
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L275-L278` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L181-L184) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L275-L278)

```diff
-     function vx(xx, Ex) {
-       return new Blob([rx.encode(`${JSON.stringify(xx)}\n`), Ex], {
-         type: "text/plain"
-       })
+     function Op() {
+       var pp;
+       const op = null === (pp = (0, zp.h)()) || void 0 === pp ? void 0 : pp.api.localId;
+       return void 0 === op || op === Zp.Sc ? null : String(op)
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L280-L307` → after: `L186-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L186-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L186-L197) · [Before (L280-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L280-L307)

```diff
-     class Bx {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = xx, this.relay = Ex, this.nowMs = Hx, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(xx, Ex, Hx, rx, Bx) {
-         if (this.goesDirect(Ex, Hx)) return null;
-         const ox = vx({
-             token: this.token,
-             contentType: Hx,
-             target: xx
-           }, Ex),
-           fx = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
- ... (12 more removed lines; see GitHub link above)
+     const Dp = new Set;
+     let ap = null;
+ 
+     function Bp() {
+       const pp = (0, zp.h)();
+       if (null === pp) return;
+       let op = null;
+       for (const Zp of Dp) try {
+         Zp.follow(pp)
+       } catch (gp) {
+         op ??= {
+           error: gp
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L326-L330` → after: `L204-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L204-L227) · [Before (L326-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L326-L330)

```diff
-       return void 0 === (null === xx || void 0 === xx ? void 0 : xx.relay) ? null : new Bx(xx.token, xx.relay)
-     }
-     class fx {
-       constructor() {
-         this.relays = new Map
+       let op = null,
+         gp = null,
+         Zp = !1;
+       const Op = {
+         follow(Tp) {
+           if (Zp || Tp === op) return;
+           const zp = gp;
+           if (op = Tp, gp = null, null === zp || void 0 === zp || zp(), Zp) return;
+           const Op = pp(Tp);
+           Zp ? Op() : gp = Op
+         }
+       };
+       Dp.add(Op), ap ??= (0, Tp.v)(Bp);
+       const Ip = () => {
+           var pp;
+           (Zp = !0, Dp.delete(Op), 0 === Dp.size) && (null === (pp = ap) || void 0 === pp || pp(), ap = null);
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L332-L334` → after: `L229-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L229-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L229-L245) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L332-L334)

```diff
-       for (xx) {
-         let Ex = this.relays.get(xx.recordingId);
-         return void 0 === Ex && (Ex = ox(xx.partJoiner), this.relays.set(xx.recordingId, Ex)), Ex
+       return Ip
+     }
+ 
+     function lp(pp, op, gp) {
+       return {
+         current: () => {
+           const gp = (0, zp.h)();
+           return null === gp ? op : pp(gp)()
+         },
+         watch: op => Ip((Zp => {
+           const Tp = pp(Zp);
+           let zp = Tp();
+           return op(zp), gp((() => {
+             const pp = Tp();
+             pp !== zp && (zp = pp, op(pp))
+           }))
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L338` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L249) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L338)

```diff
-   41091: (xx, Ex, Hx) => {
+   42940: (pp, op, gp) => {
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L340-L342` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L251) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L340-L342)

```diff
-       c: () => Zx,
-       g: () => Px,
-       j: () => fx
+       d: () => Bp
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L344-L347` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L253-L255) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L344-L347)

```diff
-     var Kx = Hx(41054),
-       rx = Hx(1415),
-       vx = Hx(41082);
-     const Bx = 1024;
+     var Zp = gp(40925),
+       Tp = gp(42942),
+       zp = gp(42950);
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L349-L350` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L257-L259) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L349-L350)

```diff
-     function ox(xx) {
-       return 6e4 + Math.ceil(xx / 16384 * 1e3)
+     function Op() {
+       var pp, op;
+       return null !== (pp = null === (op = (0, Zp.h)()) || void 0 === op ? void 0 : op.itemBridgeSources) && void 0 !== pp ? pp : zp.e
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L353-L361` → after: `L262-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L262-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L262-L268) · [Before (L353-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L353-L361)

```diff
-     function fx(xx, Ex, Hx) {
-       const rx = new FormData;
-       let vx = Ex.byteLength + Bx;
-       for (const [Bx, ox] of Object.entries(xx.fields)) rx.append(Bx, ox), vx += (0, Kx.l)(Bx) + (0, Kx.l)(ox);
-       return rx.append("file", new Blob([Ex], {
-         type: Hx
-       })), {
-         form: rx,
-         byteLength: vx
+     function Dp(pp) {
+       return {
+         current: () => Op().states[pp].current(),
+         watch: op => (0, Tp.j)((gp => {
+           const Zp = gp.itemBridgeSources.states[pp];
+           return op(Zp.current()), Zp.watch(op)
+         }))
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L370-L454` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L273-L274) · [Before (L370-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L370-L454)

```diff
-       if (xx < 200 || xx > 299) throw cx("POST", xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
- 
-     function px(xx, Ex) {
-       if ((xx < 200 || xx > 299) && (!Ex || 412 !== xx)) throw cx("PUT", xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function hx(xx) {
-       var Ex, Hx;
-       if (xx.ok) return null;
-       let Kx;
-       try {
-         Kx = await xx.text()
-       } catch (rx) {
-         return console.warn("Session replay couldn't read storage's error answer", rx), null
-       }
-       return null !== (Ex = null === (Hx = /<Code>([^<]+)<\/Code>/.exec(Kx)) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : null
- ... (69 more removed lines; see GitHub link above)
+       return {
+         watch: op => (0, Tp.j)((gp => gp.itemBridgeSources.events[pp].watch(op)))
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L457-L479` → after: `L277-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L277-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L277-L307) · [Before (L457-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L457-L479)

```diff
-     class Zx {
-       async requestPutUrl(xx) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(xx) {
-         return {
-           targets: Array.from({
-             length: xx.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
- ... (7 more removed lines; see GitHub link above)
+     const Bp = {
+       states: {
+         inventory: Dp("inventory"),
+         hotbar: Dp("hotbar"),
+         crafting: Dp("crafting"),
+         heldItemAim: Dp("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: ap("hotbarSlotRequested"),
+         hotbarScrolled: ap("hotbarScrolled"),
+         numberKeyPressed: ap("numberKeyPressed"),
+         inventoryDropRequested: ap("inventoryDropRequested"),
+         chestToggled: ap("chestToggled"),
+         chestRefreshed: ap("chestRefreshed"),
+         inventorySynced: ap("inventorySynced"),
+         enchantingTableOpened: ap("enchantingTableOpened")
+ ... (15 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L483` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L311) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L483)

```diff
-   41028: (xx, Ex, Hx) => {
+   42950: (pp, op, gp) => {
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L485` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L313) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L485)

```diff
-       d: () => Bx
+       e: () => ap
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L487-L488` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L315-L316) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L487-L488)

```diff
-     var Kx = Hx(39733),
-       rx = Hx.n(Kx);
+     var Zp = gp(42956),
+       Tp = gp(41605);
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L490-L555` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L318-L321) · [Before (L490-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L490-L555)

```diff
-     function vx() {
-       return rx()('(()=>{var xx={5:(xx,Ex,Hx)=>{function Kx(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function rx(xx){return xx instanceof Uint8Array&&(!Kx()||!Buffer.isBuffer(xx))}function vx(xx){return xx i … [truncated]
-     }
-     class Bx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = xx, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(xx) {
-         return new Promise(((Ex, Hx) => {
-           var Kx;
-           const rx = null !== (Kx = this.worker) && void 0 !== Kx ? Kx : this.start();
-           if (null === rx) return void Hx(this.failure);
-           const vx = this.nextId++;
-           this.waiting.set(vx, {
-             resolve: Ex,
- ... (50 more removed lines; see GitHub link above)
+     function zp(pp) {
+       return {
+         current: () => pp,
+         watch: () => () => {}
```

#### 32. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L557-L561` → after: `L323-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L323-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L323-L456) · [Before (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L557-L561)

```diff
-       fail(xx) {
-         var Ex;
-         this.failure ??= xx, this.stopWatchdog(), null === (Ex = this.worker) || void 0 === Ex || Ex.terminate(), this.worker = null;
-         for (const {
-             reject: Hx
+     }
+ 
+     function Op() {}
+     const Dp = Object.freeze([0, 0, 0]),
+       ap = {
+         states: {
+           health: zp({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: zp({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+ ... (118 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L563-L564` → after: `L458-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L458-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L458-L557) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L563-L564)

```diff
-           of this.waiting.values()) Hx(xx);
-         this.waiting.clear()
+         },
+         commands: {
+           selectHotbarSlot: Op,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: Op,
+           setInventoryOpen: Op,
+           changeIronChestPasskey: Op,
+           dragReplayCamera: Op,
+           applyTemporaryThirdPerson: Op,
+           holdEmoteWheel: Op,
+           recordFlyingMiddleText: Op,
+           focusCrafting: Op,
+           craftRecipe: () => ({
+ ... (84 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L568` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L560) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L568)

```diff
-   41008: (xx, Ex, Hx) => {
+   42887: (pp, op, gp) => {
```

#### 35. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L570` → after: `L562-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L562-L566) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L570)

```diff
-       c: () => rx
+       d: () => Ap,
+       e: () => Fp,
+       f: () => yp,
+       i: () => Rp,
+       j: () => vp
```

#### 36. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L572` → after: `L568-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L568-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L568-L581) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L572)

```diff
-     var Kx = Hx(41010);
+     var Zp = gp(42964),
+       Tp = gp(421),
+       zp = gp(2637),
+       Op = gp(2652),
+       Dp = gp(6047),
+       ap = gp(41613),
+       Bp = gp(1817),
+       Ip = gp(40925),
+       lp = gp(7443),
+       bp = gp(4213),
+       jp = gp(42892),
+       qp = gp(42897),
+       Cp = gp(42940);
+     let ip = null;
```

#### 37. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L575-L579` → after: `L584-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L584-L593) · [Before (L575-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L575-L579)

```diff
-       const Ex = (new TextEncoder).encode(xx);
-       return {
-         bytes: (0, Kx.c)(Ex),
-         inflatedBytes: Ex.byteLength
-       }
+       const op = new Map,
+         gp = gp => {
+           if ("string" !== typeof gp) return;
+           let Zp = op.get(gp);
+           return void 0 === Zp && (Zp = pp(gp), void 0 !== Zp && op.set(gp, Zp)), Zp
+         };
+       return new Proxy({}, {
+         get: (pp, op) => gp(op),
+         has: (pp, op) => void 0 !== gp(op)
+       })
```

#### 38. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L589-L592` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L596-L598) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L589-L592)

```diff
-     function vx() {
-       const xx = performance.now(),
-         Ex = Date.now();
-       return Math.abs(Ex - (xx + rx)) > Kx && (rx = Ex - xx), xx + rx
+     function rp(pp) {
+       const op = (0, Dp.d)(pp);
+       return void 0 !== op && (0, Dp.f)(op) === pp
```

#### 39. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L594-L601` → after: `L600-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L600-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L600-L619) · [Before (L594-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L594-L601)

```diff
-   },
-   41038: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41040),
-       rx = Hx(41047),
-       vx = Hx(1404);
+ 
+     function dp(pp) {
+       var op;
+       const gp = null === (op = (0, Ip.h)()) || void 0 === op ? void 0 : op.tables;
+       if (void 0 === gp || !rp(pp)) return;
+       const Zp = {
+           displayName: gp.getDisplayName(pp)
+         },
+         Tp = gp.getItemStat(pp, "description");
+       void 0 !== Tp && null !== Tp && (Zp.description = Tp);
+       const {
+         rootName: zp
+       } = gp.getMetaInfo(pp);
+       zp !== pp && (Zp.rootName = zp);
+       const Op = gp.getItemStat(pp, "armourReduction");
+       return void 0 !== Op && null !== Op && (Zp.armourReduction = Op), Zp
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L604-L610` → after: `L622-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L622-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L622-L736) · [Before (L604-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L604-L610)

```diff
-       return {
-         segmentUploadUrl: `${vx.clientSideServerUrls.indexUrl}${Kx.l}`,
-         manifestUrl: `${vx.clientSideServerUrls.indexUrl}${Kx.g}`,
-         timeline: {
-           url: `${vx.clientSideServerUrls.indexUrl}${rx.l}`,
-           maxEvents: rx.f,
-           maxBodyBytes: rx.c
+       return Boolean(zp.d.get("useInventory") && zp.d.get("useFullInventory"))
+     }
+     let Sp = null;
+     const Rp = {
+         inventory: function() {
+           const pp = Cp.d.states.inventory;
+           let op = null;
+           const gp = pp => {
+             var gp;
+             return null === pp.chest ? pp : ((null === (gp = op) || void 0 === gp ? void 0 : gp.from) === pp && op.chestVersion === (0, qp.b)() || (op = {
+               from: pp,
+               chestVersion: (0, qp.b)(),
+               view: {
+                 ...pp,
+                 chest: (0, qp.j)(pp.chest)
+               }
+ ... (99 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L615` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L743) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L615)

```diff
-   41054: (xx, Ex, Hx) => {
+   40894: (pp, op, gp) => {
```

#### 42. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L617` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L745-L746) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L617)

```diff
-       e: () => rx,
+       d: () => Zp,
+       g: () => Ip,
```

#### 43. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L619` → after: `L748-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L748-L750) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L619)

```diff
-       l: () => vx
+       k: () => Tp,
+       n: () => Dp,
+       q: () => Bp
```

#### 44. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L621-L622` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L752-L756) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L621-L622)

```diff
-     var Kx = Hx(2065);
-     const rx = 32768;
+     class Zp extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
```

#### 45. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L625` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L759) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L625)

```diff
-       return (new TextEncoder).encode(xx).byteLength
+       return pp instanceof RangeError && /call stack/i.test(pp.message) || pp instanceof Error && "InternalError" === pp.name && /recursion/i.test(pp.message)
```

#### 46. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L627-L671` → after: `L761-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L761-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L761-L782) · [Before (L627-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L627-L671)

```diff
-     const Bx = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(xx, Ex, Hx, rx, vx) {
-         if (this.inFlightBytes + Hx > 49152) return await fetch(xx, Ex);
-         this.inFlightBytes += Hx, this.countLabel(rx, 1), null === vx || void 0 === vx || vx(!0);
-         const Bx = () => {
-           this.inFlightBytes -= Hx, this.countLabel(rx, -1)
-         };
-         let ox;
-         try {
-           ox = await fetch(xx, {
-             ...Ex,
-             keepalive: !0
-           })
- ... (29 more removed lines; see GitHub link above)
+     const zp = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function Op(pp) {
+       var op;
+       return pp instanceof WebAssembly.RuntimeError || pp instanceof Zp || Tp(pp) && zp.test(null !== (op = pp.stack) && void 0 !== op ? op : "")
+     }
+ 
+     function Dp(pp, op) {
+       if (Op(pp)) throw pp;
+       console.error(op, pp)
+     }
+ 
+     function ap(pp, op, gp, Tp, zp) {
+       if (op % Tp !== 0 || op + gp > pp.byteLength) throw new Zp(`${zp}: ${gp} bytes at ${op}, ${Tp}-aligned, outside ${pp.byteLength} bytes of memory`)
+     }
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L674` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L785) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L674)

```diff
-   41061: (xx, Ex, Hx) => {
+   40925: (pp, op, gp) => {
```

#### 48. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L676` → after: `L787-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L787-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L787-L795) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L676)

```diff
-       b: () => Bx
+       b: () => Zp,
+       d: () => Up,
+       h: () => Cp,
+       l: () => ip,
+       p: () => bp,
+       s: () => jp,
+       t: () => Ip,
+       v: () => lp,
+       z: () => qp
```

#### 49. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L678-L698` → after: `L797-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L797-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L797-L801) · [Before (L678-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L678-L698)

```diff
-     var Kx = Hx(41054),
-       rx = Hx(1415);
-     const vx = 6e4;
-     async function Bx(xx, Ex) {
-       const Hx = JSON.stringify(Ex);
-       try {
-         const Ex = await Kx.i.fetch(xx, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
-           body: Hx,
-           signal: (0, rx.z)(vx)
-         }, (0, Kx.l)(Hx));
-         return await async function(xx) {
-           if (!xx.ok) return 413 === xx.status ? "refused" : "retryLater";
- ... (5 more removed lines; see GitHub link above)
+     class Zp extends Error {
+       constructor(pp) {
+         super(`the join's code did not load: ${pp instanceof Error?pp.message:String(pp)}`, {
+           cause: pp
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === pp || void 0 === pp ? void 0 : pp.request
```

#### 50. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L701-L710` → after: `L804-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L804-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L804-L808) · [Before (L701-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L701-L710)

```diff
-   },
-   41067: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => ox,
-       i: () => fx
-     });
-     var Kx = Hx(41054);
-     const rx = 16384,
-       vx = 100,
-       Bx = (0, Kx.l)(',"domSegments":[]');
+     let Tp = null,
+       zp = null,
+       Op = null;
+     const Dp = [];
+     let ap = null;
```

#### 51. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L713-L743` → after: `L811-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L811-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L811-L814) · [Before (L713-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L713-L743)

```diff
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx;
-       const {
-         domSegments: ox,
-         ...fx
-       } = xx.manifest, cx = () => ({
-         ...xx,
-         manifest: {
-           ...fx,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), Tx = (0, Kx.l)(JSON.stringify(cx())), px = [];
-       let hx = {
-           request: cx(),
- ... (15 more removed lines; see GitHub link above)
+       try {
+         pp(op)
+       } catch (gp) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", gp)
```

#### 52. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L745` → after: `L816-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L816-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L816-L819) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L745)

```diff
-       return px.push(hx), px
+     }
+ 
+     function Ip() {
+       return ap
```

#### 53. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L749-L771` → after: `L823-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L823-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L823-L829) · [Before (L749-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L749-L771)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx;
-       return ox(xx, function(xx) {
-         var Ex;
-         return [...xx.creatorGrants.map((xx => ({
-           list: "creatorGrants",
-           value: xx
-         }))), ...xx.manifest.games.map((xx => ({
-           list: "games",
-           value: xx
-         }))), ...xx.manifest.videoSegments.map((xx => ({
-           list: "videoSegments",
-           value: xx
-         }))), ...xx.manifest.telemetrySegments.map((xx => ({
-           list: "telemetrySegments",
-           value: xx
-         }))), ...(null !== (Ex = xx.manifest.domSegments) && void 0 !== Ex ? Ex : []).map((xx => ({
- ... (7 more removed lines; see GitHub link above)
+       null === ap ? Dp.push(pp) : Bp(pp, ap)
+     }
+ 
+     function bp(pp) {
+       return Tp ??= Promise.all([gp.e(132), gp.e(97), gp.e(199), gp.e(104), gp.e(241), gp.e(273), gp.e(130), gp.e(292), gp.e(125), gp.e(329), gp.e(270), gp.e(330), gp.e(118), gp.e(107), gp.e(56), gp.e(122), gp.e(208), gp.e(311), gp.e(154), gp.e(331), gp.e(79)]).then((() => gp(453 … [truncated]
+         op.loadAudio(pp), ap = op;
+         for (const pp of Dp.splice(0)) Bp(pp, op);
```

#### 54. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L773` → after: `L831-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L831-L833) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L773)

```diff
-       }))
+       })).catch((pp => {
+         throw Tp = null, pp
+       })), Tp
```

#### 55. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L775-L783` → after: `L835-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L835-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L835-L840) · [Before (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L775-L783)

```diff
-   },
-   41082: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Kx
-     });
-     class Kx extends Error {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(xx), this.status = Ex, this.storageCode = Hx
+     async function jp(pp, op) {
+       try {
+         const gp = await bp(pp);
+         await gp.loadClientGame(op)
+       } catch (gp) {
+         throw new Zp(gp)
```

#### 56. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L814-L817` → after: `L844-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L844-L847) · [Before (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L814-L817)

```diff
-     function Bx(xx) {
-       return {
-         count: Math.ceil(xx.segmentDurationMs / xx.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * xx.bitrate / 8 * (xx.partDurationMs / 1e3)) + 32768
+     function qp(pp, op) {
+       zp = {
+         running: pp,
+         shell: op
```

#### 57. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L820-L821` → after: `L850-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L850-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/300.js#L850-L868) · [Before (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/300.js#L820-L821)

```diff
-     const ox = 24576,
-       fx = (Math.ceil(ox / 3), 432e5)
+ 
+     function Cp() {
+       return Op
+     }
+     async function ip(pp) {
+       const op = zp;
+       if ((null === op || void 0 === op ? void 0 : op.running) !== pp) throw new Error("the core's session has ended");
+       const gp = await bp(op.shell.audio).catch((pp => {
+         throw new Zp(pp)
+       }));
+       if (null !== Op) return Op;
+       if (zp !== op || pp.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (Op = gp.startGameHost(pp, op.shell), null === Op) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return Op
+     }
+ 
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L4-L7)

```diff
-   41142: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Gc,
-       h: () => OP
+   41031: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => sp
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L231` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L8-L30) · [Before (L9-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L9-L231)

```diff
-     const Kx = "0.9.4",
-       rx = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Kx
-       };
-     var vx = rx;
-     const Bx = "$early_access_features",
-       ox = "$active_feature_flags",
-       fx = "$feature_flag_details",
-       cx = "$feature_flag_errors",
-       Tx = "$feature_flag_evaluated_at",
-       px = "$feature_flag_request_id",
-       hx = "$minimal_flag_called_events",
-       Px = "$enabled_feature_flags",
- ... (207 more removed lines; see GitHub link above)
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(64),
+       Op = gp(2030),
+       Dp = gp(1381),
+       ap = gp(129),
+       Bp = gp(1521),
+       Ip = gp(2629),
+       lp = gp(1954),
+       bp = gp(2023),
+       jp = gp(6317),
+       qp = gp(1875),
+       Cp = gp(6261),
+       ip = gp(1620);
+     const Up = 2;
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L237-L275` → after: `L35-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L35-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L35-L47) · [Before (L237-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L237-L275)

```diff
-       return function() {
-         var Ex = this,
-           Hx = arguments;
-         return new Promise((function(Kx, rx) {
-           var vx = xx.apply(Ex, Hx);
- 
-           function Bx(xx) {
-             JH(vx, Kx, rx, Bx, ox, "next", xx)
-           }
- 
-           function ox(xx) {
-             JH(vx, Kx, rx, Bx, ox, "throw", xx)
-           }
-           Bx(void 0)
-         }))
-       }
- ... (23 more removed lines; see GitHub link above)
+       let {
+         game: op,
+         showPlaceholder: gp
+       } = pp;
+       return null !== op ? (0, ip.jsx)(Cp.e, {
+         source: rp(op),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         entrySource: "customGamePlace"
+       }) : gp ? (0, ip.jsx)(Cp.d, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L477-L486` → after: `L51-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L51-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L51-L97) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L477-L486)

```diff
-       let Ex = "";
-       for (let Hx = 0; xx.length > Hx; Hx++) {
-         const Kx = xx.charCodeAt(Hx);
-         if (55296 > Kx || Kx > 56319) Ex += 56320 > Kx || Kx > 57343 ? xx[Hx] : "\ufffd";
-         else {
-           const Kx = xx.charCodeAt(Hx + 1);
-           56320 > Kx || Kx > 57343 ? Ex += "\ufffd" : (Ex += xx[Hx] + xx[Hx + 1], Hx++)
-         }
-       }
-       return Ex
+       var op;
+       let {
+         category: gp,
+         title: Zp,
+         tintColour: Tp,
+         layout: zp,
+         gameCount: Op,
+         games: Dp,
+         landscape: ap = !1
+       } = pp;
+       const Bp = null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.slice(0, Op)) && void 0 !== op ? op : [],
+         Ip = {
+           "--custom-game-place-tint": Tp
+         },
+         lp = zp.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
+         jp = zp.bigTiles ? 1 : Up;
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L488-L508` → after: `L99-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L99-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L99-L120) · [Before (L488-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L488-L508)

```diff
- 
-     function rr(xx, Ex) {
-       if (!Ex) return xx;
-       let Hx = [];
-       try {
-         Hx = Object.keys(Ex)
-       } catch (xx) {
-         Hx = []
-       }
-       for (const Kx of Hx) {
-         let Hx;
-         try {
-           Hx = Ex[Kx]
-         } catch (xx) {
-           Hx = Hr
-         }
- ... (5 more removed lines; see GitHub link above)
+     const vp = {
+       parkourPlace: pp => (0, ip.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, ip.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, ip.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+             children: [(0, ip.jsxs)("div", {
+               className: "CustomGamePlaceRow",
+               children: [pp(0), pp(2)]
+             }), pp(1)]
+           }), pp(4)]
+         }), (0, ip.jsxs)("div", {
+           className: "CustomGamePlaceRow",
+           children: [pp(3), pp(5)]
+         })]
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L510-L540` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L122) · [Before (L510-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L510-L540)

```diff
-       }
-       return xx
-     }
-     Date, Date;
-     const vr = 3e5;
-     var Br = class {
-       record(xx) {
-         if ("too-large" === xx.kind) return;
-         if ("retry-later" !== xx.kind) return void this.reset();
-         if (!xx.retryAfterMs) return;
-         const Ex = this.isOpen(),
-           Hx = Date.now(),
-           Kx = Math.min(xx.retryAfterMs, vr);
-         if (!Ex) return this._installedAt = Hx, void(this._until = Hx + Kx);
-         this._until = Math.max(this._until, Math.min(Hx + Kx, this._installedAt + vr))
-       }
- ... (15 more removed lines; see GitHub link above)
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L563-L580` → after: `L126-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L126-L136) · [Before (L563-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L563-L580)

```diff
-       return xx ? xx.split("#")[0] : xx
-     }
- 
-     function pr(xx) {
-       try {
-         return xx()
-       } catch (xx) {
-         return
-       }
-     }
- 
-     function hr(xx, Ex) {
-       const Hx = setTimeout(xx, Ex);
-       return null != Hx && Hx.unref && (null == Hx || Hx.unref()), Hx
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+       let {
+         place: op,
+         categories: gp
+       } = pp;
+       return vp[op]((pp => {
+         const op = gp[pp];
+         return (0, ip.jsx)(Vp, {
+           ...op,
+           landscape: !0
+         }, op.id)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L657-L671` → after: `L165-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L165-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L165-L177) · [Before (L657-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L657-L671)

```diff
-       const Hx = globalThis._posthogChunkIds,
-         Kx = globalThis._debugIds;
-       if (!Hx && !Kx) return;
-       const rx = Hx ? Object.keys(Hx) : [],
-         vx = Kx ? Object.keys(Kx) : [];
-       if (Rr && Ar(Hx, rx, ur) && Ar(Kx, vx, ar)) return Rr;
-       ur = Hx ? dr({}, Hx) : void 0, ar = Kx ? dr({}, Kx) : void 0, Rr = {}, null !== (Ex = Gr) && void 0 !== Ex || (Gr = {});
-       const Bx = (Ex, Hx) => {
-         for (const rx of Ex) {
-           const Ex = Hx[rx];
-           if (!Ex) continue;
-           const vx = null == Gr ? void 0 : Gr[rx];
-           if (vx) {
-             Rr[vx] = Ex;
-             continue
+       const {
+         t: op
+       } = (0, Bp.D)(), gp = (0, Op.x)(), Zp = (0, Fp.i)(), qp = (0, jp.c)({
+         refresh: !0
+       }), Cp = function(pp) {
+         const [op, gp] = (0, zp.useState)((() => Date.now())), Zp = (0, Dp.w)(pp) ? (0, Dp.k)(pp, op) : null;
+         return (0, zp.useEffect)((() => {
+           if (null === Zp) return;
+           const pp = setTimeout((() => {
+             gp(Date.now())
+           }), Math.min(Zp, Ip.d));
+           return () => {
+             clearTimeout(pp)
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L673-L680` → after: `L179-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L179-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L179-L197) · [Before (L673-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L673-L680)

```diff
-           const Bx = xx(rx);
-           for (let xx = Bx.length - 1; xx >= 0; xx--) {
-             var Kx;
-             const Hx = null === (Kx = Bx[xx]) || void 0 === Kx ? void 0 : Kx.filename;
-             if (Hx) {
-               Rr[Hx] = Ex, Gr[rx] = Hx;
-               break
-             }
+         }), [Zp]), yp && (0, Dp.w)(pp) ? (0, Dp.t)(pp, op) : null
+       }(gp.customGamePlace), Up = gp.customGamePlace;
+       if (!(0, Dp.w)(Up)) return (0, ip.jsx)(bp.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const rp = ap.e[Up],
+         dp = Dp.e[Up],
+         vp = null !== (pp = null === qp || void 0 === qp ? void 0 : qp[Up]) && void 0 !== pp ? pp : null,
+         sp = Rp[Up],
+         Jp = dp.map(((pp, gp) => {
+           var Zp;
+           return {
+             id: pp.id,
+             category: pp.category,
+             title: op(pp.displayTranslationKey),
+             tintColour: pp.tintColour,
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L682-L684` → after: `L199-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L199-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L199-L230) · [Before (L682-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L682-L684)

```diff
-         }
-       };
-       return Kx && Bx(vx, Kx), Hx && Bx(rx, Hx), Rr
+         }));
+       return (0, ip.jsxs)("div", {
+         className: Tp()("CustomGamePlaceContainer", "AnimFadeIn", {
+           HolidayPlace: "holidayPlace" === Up
+         }),
+         children: [(0, ip.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${Up}/${rp.largePicture}.png)`
+           }
+         }), (0, ip.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: op(rp.title)
+         }), (0, ip.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, ip.jsx)(lp.b, {
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L687-L806` → after: `L255-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L255-L271) · [Before (L687-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L687-L806)

```diff
-     function Ar(xx, Ex, Hx) {
-       return xx && Hx ? Ex.length === Object.keys(Hx).length && Ex.every((Ex => xx[Ex] === Hx[Ex])) : xx === Hx
-     }
-     var br = class {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = xx, this.stackParser = Ex, this.modifiers = Hx
-       }
-       buildFromUnknown(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const Hx = Ex && Ex.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Kx = this.buildCoercingContext(Hx, Ex, 0).apply(xx),
-           rx = this.buildParsingContext(Ex),
- ... (104 more removed lines; see GitHub link above)
+     function Vp(pp) {
+       var op;
+       let {
+         eventName: gp,
+         inPlace: zp = !1,
+         children: Vp
+       } = pp;
+       const {
+         t: Sp
+       } = (0, Ip.D)(), Rp = Tp.h[gp], [Fp, Ap] = (0, Dp.useState)((() => Date.now() >= Rp.endsAt.getTime())), [yp, sp] = (0, Dp.useState)("overall"), Jp = function(pp, op) {
+         const {
+           userContext: gp,
+           isUserContextUpdating: Zp
+         } = (0, ip.d)(), Tp = `${pp}:${op}`, [zp, Op] = (0, Dp.useState)({
+           requestKey: Tp,
+           leaderboard: {
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L808-L828` → after: `L273-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L273-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L273-L287) · [Before (L808-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L808-L828)

```diff
-         } catch (xx) {}
-       }
-       buildCoercingContext(xx, Ex) {
-         var Hx = this;
-         let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           rx = 0,
-           vx = 0,
-           Bx = !1;
-         const ox = new Set,
-           fx = [],
-           cx = {},
-           Tx = function(xx, Ex) {
-             let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Tx = px(Ex, Kx),
-               hx = Tx.apply;
-             if (Tx.apply = Ex => {
- ... (5 more removed lines; see GitHub link above)
+         });
+         return (0, Dp.useEffect)((() => {
+           if (Zp) return;
+           let zp, Dp = !1;
+           const Bp = async () => {
+             if ("visible" === document.visibilityState) try {
+               const Zp = await ap.d.getGameEventLeaderboard(gp, {
+                 event: pp,
+                 scope: op
+               });
+               Dp || Op({
+                 requestKey: Tp,
+                 leaderboard: {
+                   status: "loaded",
+                   leaderboard: Zp
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L830-L860` → after: `L289-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L289-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L289-L296) · [Before (L830-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L830-L860)

```diff
-               }, Kx > 4 || Kx > 0 && -1 !== fx.indexOf(xx)) return Hx.coerceFallback(Tx);
-             const Px = "object" == typeof xx && null !== xx || "function" == typeof xx;
-             if (0 === Kx && rx >= 50 || Px && ox.has(xx)) return;
-             Px && ox.add(xx), 0 === Kx && rx++;
-             const Zx = Hx.getAggregateErrors(xx);
-             let jx, Yx;
-             Bx || (Bx = !!Zx);
-             try {
-               if (jx = Hx.applyCoercers(xx, Tx), !jx) throw cx
-             } catch (xx) {
-               if (xx === cx) return void(0 === Kx && rx--);
-               if (!Bx) throw xx;
-               jx = Hx.coerceFallback(Tx)
-             }
-             if (!Zx || rx >= 50) return jx;
-             try {
- ... (15 more removed lines; see GitHub link above)
+               })
+             } catch {
+               Dp || Op((pp => pp.requestKey === Tp && "loaded" === pp.leaderboard.status ? pp : {
+                 requestKey: Tp,
+                 leaderboard: {
+                   status: "unavailable"
+                 }
+               }))
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L862-L876` → after: `L298-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L298-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L298-L322) · [Before (L862-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L862-L876)

```diff
-             return dr(dr({}, jx), {}, {
-               errors: Sx
-             })
-           },
-           px = function(Hx) {
-             let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-             return dr(dr({}, Ex), {}, {
-               syntheticException: 0 == Hx ? Ex.syntheticException : void 0,
-               mechanism: 0 == Hx ? xx : {},
-               apply(xx) {
-                 const Ex = Tx(xx, Hx, Kx + 1);
-                 if (!Ex) throw cx;
-                 return Ex
-               },
-               next: xx => Tx(xx, Hx + 1)
+             Dp || (zp = setTimeout(Bp, rp))
+           };
+           return Bp(), () => {
+             Dp = !0, clearTimeout(zp)
+           }
+         }), [pp, op, Tp, gp, Zp]), zp.requestKey === Tp ? zp.leaderboard : {
+           status: "loading"
+         }
+       }(gp, yp), Lp = function(pp) {
+         const op = (0, Dp.useRef)(null),
+           gp = (0, Dp.useRef)(0),
+           Zp = (0, Dp.useRef)(),
+           [Tp, zp] = (0, Dp.useState)({});
+         return (0, Dp.useEffect)((() => {
+           const Tp = null === pp || void 0 === pp ? void 0 : pp.entries;
+           if (!Tp) return;
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L886-L1001` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L471) · [Before (L886-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L886-L1001)

```diff
-       }
-     };
-     const Qr = /^([a-z][a-z0-9.+-]+):/i,
-       nr = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
- 
-     function wr(xx) {
-       if (!xx || "<anonymous>" === xx) return !1;
-       const Ex = Qr.exec(xx);
-       return !Ex || nr.includes(Ex[1].toLowerCase())
-     }
- 
-     function Dr(xx, Ex, Hx, Kx, rx) {
-       const vx = {
-         platform: xx,
-         filename: Ex,
-         function: "<anonymous>" === Hx ? "?" : Hx,
- ... (100 more removed lines; see GitHub link above)
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1115-L1122` → after: `L475-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L475-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/301.js#L475-L519) · [Before (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/301.js#L1115-L1122)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
-       const Hx = Object.keys(xx);
-       if (Hx.sort(), !Hx.length) return "[object has no keys]";
-       for (let Kx = Hx.length; Kx > 0; Kx--) {
-         const xx = Hx.slice(0, Kx).join(", ");
-         if (Ex >= xx.length) return Kx === Hx.length ? xx : xx.length > Ex ? `${xx.slice(0,Ex)}...` : xx
-       }
-       return ""
+       let {
+         event: op,
+         progress: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Ip.D)(), Tp = null !== gp && op.prizeGoals.some(((pp, op) => gp[op] >= pp.target));
+       let zp = 1 === op.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Tp && (zp = "gameEvents:prizeEarned"), (0, Up.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, Up.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: Zp(zp)
+         }), (0, Up.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: op.prizeGoals.map(((pp, op) => {
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L75` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/302.js#L4) · [Before (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/302.js#L4-L75)

```diff
-   41254: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       getBlockFaces: () => hx,
-       getIngameIconUrl: () => jx,
-       getItemIconUrl: () => Zx,
-       getItemTextureUrl: () => Px,
-       getParticleTextureUrl: () => Yx
-     });
-     var Kx = Hx(12135),
-       rx = Hx(41257),
-       vx = Hx(12044),
-       Bx = Hx(5616);
-     const ox = new Set,
-       fx = new Set;
-     let cx = null;
- 
- ... (56 more removed lines; see GitHub link above)
+   41056: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L80-L235` → after: `L169-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L169-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/302.js#L169-L452) · [Before (L80-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/302.js#L80-L235)

```diff
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
- ... (140 more removed lines; see GitHub link above)
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
+ 
+     function ap(pp, op, gp) {
+       let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const zp = pp(Dp[op], {
+         game: Op(pp, gp),
+         minutes: Zp.l
+       });
+       return null === Tp ? zp : pp("achievements:countsInWithMaxPerMinute", {
+ ... (268 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/303.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/303.js#L4-L6)

```diff
-   41309: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       playDocsSound: () => fx
+   41069: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Ip,
+       f: () => bp,
+       i: () => lp
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L32` → after: `L10-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L10-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/303.js#L10-L759) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/303.js#L8-L32)

```diff
-     var Kx = Hx(7234),
-       rx = Hx(12032),
-       vx = Hx(1404),
-       Bx = Hx(12026);
-     const ox = new Map;
- 
-     function fx(xx, Ex, Hx, fx, cx) {
-       let Tx, px = 0;
-       if (Ex) Tx = new Kx.Howl({
-         src: [`${vx.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
-         html5: !0,
-         volume: Hx
-       });
-       else {
-         const Ex = (0, rx.s)(xx);
-         px = Ex.ms / 1e3, Tx = ox.get(xx), Tx || (Tx = new Kx.Howl({
- ... (9 more removed lines; see GitHub link above)
+     var Zp = gp(4406);
+ 
+     function Tp(pp) {
+       return Number.isInteger(pp) && pp > 0 && pp <= Zp.r
+     }
+ 
+     function zp(pp, op, gp, zp) {
+       const ap = (0, Zp.vb)(op);
+       return void 0 === op.reward || zp && Tp(op.reward) || ap.push(`reward must be an integer 1-${Zp.r}, in a set with a reward`), (0, Zp.ob)(pp) || ap.push(`id must match ${Zp.f} and not be a prototype key`), op.progress && (Object.hasOwn(gp, op.progress.counter) || ap.push(`pr … [truncated]
+     }
+     const Op = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function Dp(pp) {
+       return void 0 === pp || /(Z|[+-]\d\d:\d\d)$/.test(pp) && !Number.isNaN(Date.parse(pp))
+     }
+ 
+ ... (734 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L34-L74` → after: `L761-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L761-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/303.js#L761-L880) · [Before (L34-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/303.js#L34-L74)

```diff
-       let Zx = !1;
-       const jx = xx => {
-           Zx || (Zx = !0, Tx.off("play", Yx, hx), Tx.off("end", Sx, hx), Tx.off("loaderror", Gx), Tx.off("playerror", dx, hx), Ex && Tx.unload(), cx.onEnd(xx))
-         },
-         Yx = () => {
-           cx.onPlay(Px())
-         },
-         Sx = () => {
-           jx(!1)
-         },
-         dx = (Ex, Hx) => {
-           console.error(`Could not play docs sound ${xx}`, Hx), jx(!0)
-         },
-         Gx = (Hx, Kx) => {
-           Ex || ox.get(xx) !== Tx || (ox.delete(xx), Tx.unload()), dx(Hx, Kx)
-         };
- ... (25 more removed lines; see GitHub link above)
+ 
+     function qp(pp) {
+       return jp[function(pp) {
+         var op;
+         return (null !== (op = bp.findLast((op => {
+           let [, gp] = op;
+           return pp >= gp
+         }))) && void 0 !== op ? op : bp[0])[0]
+       }(pp)]
+     }
+   },
+   41080: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => ap,
+       h: () => Dp,
+       i: () => bp,
+ ... (104 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L5-L25` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L4-L10) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L5-L25)

```diff
-   43385: xx => {
-     xx.exports = function(xx) {
-       return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
-     }
-   },
-   43367: (xx, Ex, Hx) => {
-     var Kx = Hx(43369),
-       rx = Hx(43376),
-       vx = Hx(43385);
-     Hx.g.__TYPEDARRAY_POOL || (Hx.g.__TYPEDARRAY_POOL = {
-       UINT8: rx([32, 0]),
-       UINT16: rx([32, 0]),
-       UINT32: rx([32, 0]),
-       INT8: rx([32, 0]),
-       INT16: rx([32, 0]),
-       INT32: rx([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41118: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Ip,
+       d: () => Dp,
+       g: () => Bp,
+       h: () => ap,
+       j: () => dp
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L27-L93` → after: `L12-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L12-L35) · [Before (L27-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L27-L93)

```diff
-     var Bx = "undefined" !== typeof Uint8ClampedArray,
-       ox = Hx.g.__TYPEDARRAY_POOL;
-     ox.UINT8C || (ox.UINT8C = rx([32, 0])), ox.BUFFER || (ox.BUFFER = rx([32, 0]));
-     var fx = ox.DATA,
-       cx = ox.BUFFER;
- 
-     function Tx(xx) {
-       if (xx) {
-         var Ex = xx.length || xx.byteLength,
-           Hx = Kx.log2(Ex);
-         fx[Hx].push(xx)
-       }
-     }
- 
-     function px(xx) {
-       xx = Kx.nextPow2(xx);
- ... (51 more removed lines; see GitHub link above)
+     var Zp = gp(784),
+       Tp = gp(2360),
+       zp = gp(7419);
+     class Op {
+       constructor(pp, op) {
+         this.width = pp, this.capacity = op, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(pp * op)
+       }
+       push(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const gp = this.data,
+           Zp = this.next * this.width;
+         for (let Tp = 0; Tp < this.width; Tp++) gp[Zp + Tp] = pp[op + Tp];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L95-L128` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L37-L38) · [Before (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L95-L128)

```diff
-     }, Ex.freeUint8 = Ex.freeUint16 = Ex.freeUint32 = Ex.freeInt8 = Ex.freeInt16 = Ex.freeInt32 = Ex.freeFloat32 = Ex.freeFloat = Ex.freeFloat64 = Ex.freeDouble = Ex.freeUint8Clamped = Ex.freeDataView = function(xx) {
-       Tx(xx.buffer)
-     }, Ex.freeArrayBuffer = Tx, Ex.freeBuffer = function(xx) {
-       cx[Kx.log2(xx.length)].push(xx)
-     }, Ex.malloc = function(xx, Ex) {
-       if (void 0 === Ex || "arraybuffer" === Ex) return px(xx);
-       switch (Ex) {
-         case "uint8":
-           return hx(xx);
-         case "uint16":
-           return Px(xx);
-         case "uint32":
-           return Zx(xx);
-         case "int8":
-           return jx(xx);
-         case "int16":
- ... (18 more removed lines; see GitHub link above)
+       lines() {
+         return this.rows().map((pp => pp.join(",")))
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L134-L135` → after: `L41-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L41-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L41-L75) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L134-L135)

```diff
-   },
-   43369: (xx, Ex) => {
+     const Dp = 16,
+       ap = {
+         idle: 0,
+         Ol: 1,
+         jop: 2,
+         qop: 3,
+         wb: 4
+       },
+       Bp = {
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
+       },
+       Ip = {
+         lockGained: 1,
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L137-L186` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L77) · [Before (L137-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L137-L186)

```diff
-       var Ex = 32;
-       return (xx &= -xx) && Ex--, 65535 & xx && (Ex -= 16), 16711935 & xx && (Ex -= 8), 252645135 & xx && (Ex -= 4), 858993459 & xx && (Ex -= 2), 1431655765 & xx && (Ex -= 1), Ex
-     }
-     Ex.INT_BITS = 32, Ex.INT_MAX = 2147483647, Ex.INT_MIN = -1 << 31, Ex.sign = function(xx) {
-       return (xx > 0) - (xx < 0)
-     }, Ex.abs = function(xx) {
-       var Ex = xx >> 31;
-       return (xx ^ Ex) - Ex
-     }, Ex.min = function(xx, Ex) {
-       return Ex ^ (xx ^ Ex) & -(xx < Ex)
-     }, Ex.max = function(xx, Ex) {
-       return xx ^ (xx ^ Ex) & -(xx < Ex)
-     }, Ex.isPow2 = function(xx) {
-       return !(xx & xx - 1) && !!xx
-     }, Ex.log2 = function(xx) {
-       var Ex, Hx;
- ... (34 more removed lines; see GitHub link above)
+       return "js" === pp ? Ip.jsClient : Ip.wasmClient
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L188-L201` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L79-L81) · [Before (L188-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L188-L201)

```diff
-   },
-   43364: (xx, Ex, Hx) => {
-     xx.exports = function(xx, Ex, Hx) {
-       switch (arguments.length) {
-         case 1:
-           return Kx = [], cx(rx = xx, rx, Tx, !0), Kx;
-         case 2:
-           return "function" === typeof Ex ? cx(xx, xx, Ex, !0) : function(xx, Ex) {
-             return Kx = [], cx(xx, Ex, Tx, !1), Kx
-           }(xx, Ex);
-         case 3:
-           return cx(xx, Ex, Hx, !1);
-         default:
-           throw new Error("box-intersect: Invalid arguments")
+     class rp {
+       constructor() {
+         this.steps = new Op(Dp, lp), this.events = new Op(jp.length, lp), this.frames = new Op(qp.length, lp), this.cameraSets = new Op(zp.e, 256), this.changes = new Op(ip.length, 256)
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L214-L221` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L84-L86) · [Before (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L214-L221)

```diff
- 
-     function fx(xx, Ex, Hx, Kx) {
-       for (var rx = 0, vx = 0, Bx = 0, fx = xx.length; Bx < fx; ++Bx) {
-         var cx = xx[Bx];
-         if (!ox(Ex, cx)) {
-           for (var Tx = 0; Tx < 2 * Ex; ++Tx) Hx[rx++] = cx[Tx];
-           Kx[vx++] = Bx
-         }
+     const dp = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(jp.length), this.startedClient = null, this.startedAtMs = 0
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L223-L244` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L88-L89) · [Before (L223-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L223-L244)

```diff
-       return vx
-     }
- 
-     function cx(xx, Ex, Hx, Kx) {
-       var ox = xx.length,
-         cx = Ex.length;
-       if (!(ox <= 0 || cx <= 0)) {
-         var Tx = xx[0].length >>> 1;
-         if (!(Tx <= 0)) {
-           var px, hx = rx.mallocDouble(2 * Tx * ox),
-             Px = rx.mallocInt32(ox);
-           if ((ox = fx(xx, Tx, hx, Px)) > 0) {
-             if (1 === Tx && Kx) vx.init(ox), px = vx.sweepComplete(Tx, Hx, 0, ox, hx, Px, 0, ox, hx, Px);
-             else {
-               var Zx = rx.mallocDouble(2 * Tx * cx),
-                 jx = rx.mallocInt32(cx);
- ... (6 more removed lines; see GitHub link above)
+       get client() {
+         return this.startedClient
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L246-L283` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L91-L92) · [Before (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L246-L283)

```diff
-     }
- 
-     function Tx(xx, Ex) {
-       Kx.push([xx, Ex])
-     }
-   },
-   43411: (xx, Ex) => {
-     var Hx = "d",
-       Kx = "ax",
-       rx = "fp",
-       vx = "es",
-       Bx = "rs",
-       ox = "re",
-       fx = "rb",
-       cx = "bs",
-       Tx = "be",
- ... (22 more removed lines; see GitHub link above)
+       start(pp, op) {
+         this.startedClient = pp, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Up(pp)) : op && this.allocate()
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L285-L364` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L94-L95) · [Before (L285-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L285-L364)

```diff
-       ox.push("if(re-rs>be-bs){"), xx ? (fx(!0, !1), ox.push("}else{"), fx(!1, !1)) : (ox.push("if(fp){"), fx(!0, !0), ox.push("}else{"), fx(!0, !1), ox.push("}}else{if(fp){"), fx(!1, !0), ox.push("}else{"), fx(!1, !1), ox.push("}")), ox.push("}}return " + Ex);
-       var cx = Kx.join("") + ox.join("");
-       return new Function(cx)()
-     }
-     Ex.partial = Px(!1), Ex.full = Px(!0)
-   },
-   43402: (xx, Ex, Hx) => {
-     xx.exports = function(xx, Ex, Hx, vx, Tx, nx, wx, Dx, Fx) {
-       ! function(xx, Ex) {
-         var Hx = 8 * rx.log2(Ex + 1) * (xx + 1) | 0,
-           vx = rx.nextPow2(ux * Hx);
-         Rx.length < vx && (Kx.free(Rx), Rx = Kx.mallocInt32(vx));
-         var Bx = rx.nextPow2(ax * Hx);
-         tx.length < Bx && (Kx.free(tx), tx = Kx.mallocDouble(Bx))
-       }(xx, vx + wx);
-       var Xx, qx = 0,
- ... (64 more removed lines; see GitHub link above)
+       lockGained() {
+         this.allocate(), this.change(Ip.lockGained)
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L366-L411` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L97-L98) · [Before (L366-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L366-L411)

```diff
-     };
-     var Kx = Hx(43367),
-       rx = Hx(43369),
-       vx = Hx(43411),
-       Bx = vx.partial,
-       ox = vx.full,
-       fx = Hx(43392),
-       cx = Hx(43417),
-       Tx = Hx(43422),
-       px = 128,
-       hx = 1 << 22,
-       Px = 1 << 22,
-       Zx = Tx("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
-       jx = Tx("lo===p0", ["p0"]),
-       Yx = Tx("lo<p0", ["p0"]),
-       Sx = Tx("hi<=p0", ["p0"]),
- ... (30 more removed lines; see GitHub link above)
+       allocate() {
+         null === this.rings && (this.rings = new rp, null !== this.startedClient && this.changeAt(this.startedAtMs, Up(this.startedClient), 1))
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L413-L434` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L100-L102) · [Before (L413-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L413-L434)

```diff
-     }
- 
-     function Qx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx) {
-       var Tx = 2 * xx,
-         px = ox * Tx,
-         hx = fx[px + Ex];
-       xx: for (var Px = Kx, Zx = Kx * Tx; Px < rx; ++Px, Zx += Tx) {
-         var jx = Bx[Px];
-         if (jx !== cx) {
-           var Yx = vx[Zx + Ex],
-             Sx = vx[Zx + Ex + xx];
-           if (!(hx < Yx || Sx < hx)) {
-             for (var dx = Ex + 1; dx < xx; ++dx) {
-               Yx = vx[Zx + dx], Sx = vx[Zx + dx + xx];
-               var Gx = fx[px + dx],
-                 ux = fx[px + dx + xx];
- ... (6 more removed lines; see GitHub link above)
+       step(pp, op) {
+         var gp;
+         pp[op + 6] !== ap.wb && (null === (gp = this.rings) || void 0 === gp || gp.steps.push(pp, op))
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L436-L477` → after: `L104-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L104-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L104-L179) · [Before (L436-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L436-L477)

```diff
-     }
-   },
-   43417: (xx, Ex, Hx) => {
-     xx.exports = function(xx, Ex, Hx, Bx, ox, fx) {
-       if (Bx <= Hx + 1) return Hx;
-       var cx = Hx,
-         Tx = Bx,
-         px = Bx + Hx >>> 1,
-         hx = 2 * xx,
-         Px = px,
-         Zx = ox[hx * px + Ex];
-       for (; cx < Tx;) {
-         if (Tx - cx < rx) {
-           vx(xx, Ex, cx, Tx, ox, fx), Zx = ox[hx * px + Ex];
-           break
-         }
- ... (26 more removed lines; see GitHub link above)
+       cameraSet(pp, op) {
+         var gp;
+         null === (gp = this.rings) || void 0 === gp || gp.cameraSets.push(pp, op)
+       }
+       mouseMove(pp, op) {
+         const gp = this.rings;
+         if (null === gp) return;
+         const Zp = this.sample;
+         Zp[0] = pp.timeStamp, Zp[1] = performance.now(), Zp[2] = pp.movementX, Zp[3] = pp.movementY, Zp[4] = op ? 1 : 0, gp.events.push(Zp)
+       }
+       frame(pp, op, gp, Zp) {
+         const Tp = this.rings;
+         if (null === Tp || Zp === Bp.none) return;
+         const zp = this.sample;
+         zp[0] = performance.now(), zp[1] = pp, zp[2] = op, zp[3] = gp, zp[4] = Zp, Tp.frames.push(zp)
+       }
+ ... (60 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L496-L552` → after: `L183-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L183-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L183-L197) · [Before (L496-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L496-L552)

```diff
-   43422: xx => {
-     xx.exports = function(xx, Hx) {
-       var Kx = "abcdef".split("").concat(Hx),
-         rx = [];
-       xx.indexOf("lo") >= 0 && rx.push("lo=e[k+n]");
-       xx.indexOf("hi") >= 0 && rx.push("hi=e[k+o]");
-       return Kx.push(Ex.replace("_", rx.join()).replace("$", xx)), Function.apply(void 0, Kx)
-     };
-     var Ex = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   43396: xx => {
-     xx.exports = function(xx, Kx) {
-       Kx <= 4 * Ex ? Hx(0, Kx - 1, xx) : cx(0, Kx - 1, xx)
-     };
-     var Ex = 32;
- 
- ... (41 more removed lines; see GitHub link above)
+   41113: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LOOK_DEBUG_HEADER: () => Ip,
+       endLookDebugTake: () => Up,
+       noteLookDroppedCopy: () => rp,
+       saveLookCapture: () => dp,
+       startLookDebug: () => ip
+     });
+     var Zp = gp(7419),
+       Tp = gp(1735),
+       zp = gp(2550);
+     const Op = new Map(Object.entries(Zp.k).map((pp => {
+       let [op, gp] = pp;
+       return [gp, op]
+     })));
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L554-L556` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L199-L200) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L554-L556)

```diff
-     function fx(xx, Ex, Hx, Kx) {
-       var rx = Kx[xx *= 2];
-       return rx < Ex || rx === Ex && Kx[xx + 1] < Hx
+     function Dp(pp) {
+       return (0, zp.p)(pp).toFixed(1)
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L559-L592` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L203-L204) · [Before (L559-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L559-L592)

```diff
-     function cx(xx, Tx, px) {
-       var hx = (Tx - xx + 1) / 6 | 0,
-         Px = xx + hx,
-         Zx = Tx - hx,
-         jx = xx + Tx >> 1,
-         Yx = jx - hx,
-         Sx = jx + hx,
-         dx = Px,
-         Gx = Yx,
-         ux = jx,
-         ax = Sx,
-         Rx = Zx,
-         tx = xx + 1,
-         Ax = Tx - 1,
-         bx = 0;
-       ox(dx, Gx, px) && (bx = dx, dx = Gx, Gx = bx), ox(ax, Rx, px) && (bx = ax, ax = Rx, Rx = bx), ox(dx, ux, px) && (bx = dx, dx = ux, ux = bx), ox(Gx, ux, px) && (bx = Gx, Gx = ux, ux = bx), ox(dx, ax, px) && (bx = dx, dx = ax, ax = bx), ox(ux, ax, px) && (bx = ux, ux = ax, ax … [truncated]
- ... (18 more removed lines; see GitHub link above)
+     function ap(pp, op) {
+       return `camera set by ${Op.get(pp[op+1])}: heading ${`${Dp(pp[op+2])} -> ${Dp(pp[op+4])}`} deg, pitch ${`${Dp(pp[op+3])} -> ${Dp(pp[op+5])}`} deg, at ${pp[op].toFixed(1)} ms`
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L594-L784` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L206-L207) · [Before (L594-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L594-L784)

```diff
-   },
-   43392: (xx, Ex, Hx) => {
-     xx.exports = {
-       init: function(xx) {
-         var Ex = rx.nextPow2(xx);
-         fx.length < Ex && (Kx.free(fx), fx = Kx.mallocInt32(Ex));
-         cx.length < Ex && (Kx.free(cx), cx = Kx.mallocInt32(Ex));
-         Tx.length < Ex && (Kx.free(Tx), Tx = Kx.mallocInt32(Ex));
-         px.length < Ex && (Kx.free(px), px = Kx.mallocInt32(Ex));
-         hx.length < Ex && (Kx.free(hx), hx = Kx.mallocInt32(Ex));
-         Px.length < Ex && (Kx.free(Px), Px = Kx.mallocInt32(Ex));
-         var Hx = 8 * Ex;
-         Zx.length < Hx && (Kx.free(Zx), Zx = Kx.mallocDouble(Hx))
-       },
-       sweepBipartite: function(xx, Ex, Hx, Kx, rx, ox, hx, Px, Sx, dx) {
-         for (var Gx = 0, ux = 2 * xx, ax = xx - 1, Rx = ux - 1, tx = Hx; tx < Kx; ++tx) {
- ... (175 more removed lines; see GitHub link above)
+     var Bp = gp(41118);
+     const Ip = 2;
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L786-L789` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L209-L210) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L786-L789)

```diff
-     function jx(xx, Ex, Hx, Kx) {
-       var rx = Ex[Kx],
-         vx = xx[Hx - 1];
-       xx[rx] = vx, Ex[vx] = rx
+     function lp(pp) {
+       return Number.isFinite(pp) ? String(Math.round(10 * pp) / 10) : String(pp)
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L792-L819` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L213-L214) · [Before (L792-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L792-L819)

```diff
-     function Yx(xx, Ex, Hx, Kx) {
-       xx[Hx] = Kx, Ex[Kx] = Hx
-     }
-   },
-   43376: xx => {
-     function Ex(xx, Hx, Kx) {
-       var rx = 0 | xx[Kx];
-       if (rx <= 0) return [];
-       var vx, Bx = new Array(rx);
-       if (Kx === xx.length - 1)
-         for (vx = 0; vx < rx; ++vx) Bx[vx] = Hx;
-       else
-         for (vx = 0; vx < rx; ++vx) Bx[vx] = Ex(xx, Hx, Kx + 1);
-       return Bx
-     }
-     xx.exports = function(xx, Hx) {
- ... (12 more removed lines; see GitHub link above)
+     function bp(pp) {
+       return Number.isFinite(pp) ? pp.toFixed(1) : String(pp)
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L821-L847` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L216-L218) · [Before (L821-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L821-L847)

```diff
-   },
-   43321: (xx, Ex, Hx) => {
-     xx.exports = function() {
-       var xx = this;
-       this.components = {}, this.comps = this.components;
-       var Ex = this.components,
-         Hx = 1,
-         rx = {},
-         vx = [],
-         Bx = [],
-         ox = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
- 
- ... (11 more removed lines; see GitHub link above)
+     class jp {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.jop = 0, this.pastLimit = 0, this.lockSkips = 0, this.wb = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L849-L851` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L220-L221) · [Before (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L849-L851)

```diff
- 
-       function Tx() {
-         ox.timeout = !1, px()
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.jop > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L853-L872` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L223-L224) · [Before (L853-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L853-L872)

```diff
- 
-       function px() {
-         ox.multiComps.length && function(xx) {
-           for (var Ex = 0; Ex < xx.length; Ex++) {
-             var {
-               entID: Hx,
-               data: Kx
-             } = xx[Ex], rx = Kx.hash[Hx];
-             if (rx) {
-               for (var vx = 0; vx < rx.length; vx++) rx[vx] || (rx.splice(vx, 1), vx--);
-               0 === rx.length && (Kx.remove(Hx), ox.removals.push(Kx))
-             }
-           }
-           xx.length = 0
-         }(ox.multiComps), ox.removals.length && function(xx) {
-           for (var Ex = 0; Ex < xx.length; Ex++) {
- ... (4 more removed lines; see GitHub link above)
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L874-L988` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L226-L227) · [Before (L874-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L874-L988)

```diff
-       this.sKx = rx, this._systems = vx, this._renderSystems = Bx, this.Erx = function(Ex) {
-         var Kx = Hx++;
-         return Array.isArray(Ex) && Ex.forEach((Ex => xx.T_(Kx, Ex))), Kx
-       }, this.deleteEntity = function(Ex) {
-         return Object.keys(rx).forEach((xx => {
-           rx[xx].hash[Ex] && fx(Ex, xx)
-         })), xx
-       }, this.xrx = function(xx) {
-         if (!xx) throw new Error("Missing component definition");
-         var Hx = xx.name;
-         if (!Hx) throw new Error("Component definition must have a name property.");
-         if ("string" !== typeof Hx) throw new Error("Component name must be a string.");
-         if ("" === Hx) throw new Error("Component name must be a non-empty string.");
-         if (rx[Hx]) throw new Error(`Component ${Hx} already exists.`);
-         var ox = {};
-         return ox.name = Hx, ox.multi = !!xx.multi, ox.order = isNaN(xx.order) ? 99 : xx.order, ox.stateConstructor = xx.stateConstructor || null, ox.state = xx.state || {}, ox.qD = xx.qD || null, ox.pI = xx.pI || null, ox.system = xx.system || null, ox.lF = xx.lF || null, Ex[Hx] … [truncated]
- ... (99 more removed lines; see GitHub link above)
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L990-L1001` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L229-L230) · [Before (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L990-L1001)

```diff
-     };
-     var Kx = Hx(43330)
-   },
-   43330: xx => {
-     function Ex(xx, Ex) {
-       var Hx = xx._map[Ex];
-       if (delete xx.hash[Ex], delete xx._map[Ex], Hx === xx.list.length - 1) xx.list.pop(), xx._idList.pop();
-       else {
-         var Kx = xx.list.pop();
-         xx.list[Hx] = Kx;
-         var rx = xx._idList.pop();
-         xx._idList[Hx] = rx, xx._map[rx] = Hx
+       hasEvent() {
+         return this.jop > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1004` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L233) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1004)

```diff
-     xx.exports = class {
+     class qp {
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1006-L1012` → after: `L235-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L235-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L235-L320) · [Before (L1006-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1006-L1012)

```diff
-         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
-       }
-       add(xx, Ex) {
-         if ("number" === typeof this._map[xx]) {
-           var Hx = this._map[xx];
-           this.hash[xx] = Ex, this.list[Hx] = Ex, this._idList[Hx] = xx
-         } else this._map[xx] = this.list.length, this.hash[xx] = Ex, this.list.push(Ex), this._idList.push(xx)
+         var pp = this;
+         this.topicOn = (0, Tp.o)("look"), this.remote = (0, Tp.p)(), this.tally = new jp, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(op) {
+           let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (Bp.j.step(op, gp), !pp.topicOn) return;
+           const Zp = op[gp],
+             Tp = op[gp + 1],
+             zp = op[gp + 2],
+             Op = op[gp + 3],
+             Dp = op[gp + 4],
+             ap = op[gp + 5],
+             Ip = op[gp + 6],
+             jp = op[gp + 7],
+             qp = op[gp + 8],
+             Cp = op[gp + 9],
+             ip = pp.tally;
+           switch (ip.frames++, ip.menuFrames += op[gp + 10], ip.frozenFrames += op[gp + 11], ip.locklessFrames += op[gp + 12], ip.unpointedDrops += op[gp + 13], ip.menuDrops += op[gp + 14], ip.frozenDrops += op[gp + 15], Ip) {
+ ... (70 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1014-L1016` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L322-L324) · [Before (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1014-L1016)

```diff
-       remove(xx) {
-         var Ex = this._map[xx];
-         this.hash[xx] = null, this.list[Ex] = null, this._pendingRemovals.push(xx)
+       outlier(pp) {
+         const op = this.tally;
+         op.outliers >= 20 ? op.suppressed++ : (op.outliers++, (0, Tp.l)("look", pp))
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1018-L1019` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L326-L328) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1018-L1019)

```diff
-       dispose() {
-         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
+       eventOutlier(pp) {
+         const op = this.tally;
+         op.eventLines >= 10 ? op.suppressed++ : (op.eventLines++, (0, Tp.l)("look", pp))
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1021-L1024` → after: `L330-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L330-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L330-L340) · [Before (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1021-L1024)

```diff
-       flush() {
-         for (var xx = 0; xx < this._pendingRemovals.length; xx++) {
-           var Hx = this._pendingRemovals[xx];
-           null === this.hash[Hx] && Ex(this, Hx)
+       takeRecords() {
+         if (null === this.takes) return;
+         const pp = this.takes.look();
+         if (pp.length >= Ip) {
+           this.counted(Bp.c.stepsLost, pp[0]), this.counted(Bp.c.droppedCopies, pp[1]);
+           for (let op = Ip; op + Bp.d <= pp.length; op += Bp.d) this.record(pp, op)
+         }
+         const op = this.takes.cameraSets();
+         if (op.length >= Zp.c) {
+           this.counted(Bp.c.cameraSetsLost, op[0]);
+           for (let pp = Zp.c; pp + Zp.e <= op.length; pp += Zp.e) Bp.j.cameraSet(op, pp), this.topicOn && (this.tally.cameraSets++, this.outlier(ap(op, pp)))
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1122-L1172` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L343-L344) · [Before (L1122-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1122-L1172)

```diff
-     }
- 
-     function Wx(xx) {
-       var Ex = -1,
-         Hx = Array(xx.size);
-       return xx.forEach((function(xx) {
-         Hx[++Ex] = xx
-       })), Hx
-     }
-     var ix = Array.prototype,
-       zx = Function.prototype,
-       Nx = Object.prototype,
-       Cx = lx["__core-js_shared__"],
-       sx = function() {
-         var xx = /[^.]+$/.exec(Cx && Cx.keys && Cx.keys.IE_PROTO || "");
-         return xx ? "Symbol(src)_1." + xx : ""
- ... (35 more removed lines; see GitHub link above)
+       droppedCopy() {
+         this.counted(Bp.c.droppedCopies, 1)
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1174-L1181` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L346-L350) · [Before (L1174-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1174-L1181)

```diff
-     }
- 
-     function wE(xx) {
-       var Ex = -1,
-         Hx = xx ? xx.length : 0;
-       for (this.clear(); ++Ex < Hx;) {
-         var Kx = xx[Ex];
-         this.set(Kx[0], Kx[1])
+       counted(pp, op) {
+         if (0 === op) return;
+         if (Bp.j.change(pp, op), !this.topicOn) return;
+         const gp = this.tally;
+         pp === Bp.c.droppedCopies ? gp.dropped += op : pp === Bp.c.stepsLost ? gp.lost += op : gp.cameraSetsLost += op
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1183-L1190` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L352-L353) · [Before (L1183-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1183-L1190)

```diff
-     }
- 
-     function DE(xx) {
-       var Ex = -1,
-         Hx = xx ? xx.length : 0;
-       for (this.clear(); ++Ex < Hx;) {
-         var Kx = xx[Ex];
-         this.set(Kx[0], Kx[1])
+       endTake() {
+         this.takeRecords(), this.takes = null
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1195` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L359-L360) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1195)

```diff
-       this.__data__ = new wE(xx)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return Cp ??= new qp, Cp.start(pp, op), Cp.record
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1198-L1226` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L363) · [Before (L1198-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1198-L1226)

```diff
-     function XE(xx, Ex) {
-       var Hx = WE(xx) || function(xx) {
-           return function(xx) {
-             return function(xx) {
-               return !!xx && "object" == typeof xx
-             }(xx) && iE(xx)
-           }(xx) && EE.call(xx, "callee") && (!cE.call(xx, "callee") || HE.call(xx) == vx)
-         }(xx) ? function(xx, Ex) {
-           for (var Hx = -1, Kx = Array(xx); ++Hx < xx;) Kx[Hx] = Ex(Hx);
-           return Kx
-         }(xx.length, String) : [],
-         Kx = Hx.length,
-         rx = !!Kx;
-       for (var Bx in xx) !Ex && !EE.call(xx, Bx) || rx && ("length" == Bx || eE(Bx, Kx)) || Hx.push(Bx);
-       return Hx
-     }
- ... (13 more removed lines; see GitHub link above)
+     function Up() {
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1228-L1351` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L365) · [Before (L1228-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1228-L1351)

```diff
-       if (Kx && (Xx = Px ? Kx(xx, rx, Px, dx) : Kx(xx)), void 0 !== Xx) return Xx;
-       if (!CE(xx)) return xx;
-       var qx = WE(xx);
-       if (qx) {
-         if (Xx = function(xx) {
-             var Ex = xx.length,
-               Hx = xx.constructor(Ex);
-             Ex && "string" == typeof xx[0] && EE.call(xx, "index") && (Hx.index = xx.index, Hx.input = xx.input);
-             return Hx
-           }(xx), !Ex) return function(xx, Ex) {
-           var Hx = -1,
-             Kx = xx.length;
-           Ex || (Ex = Array(Kx));
-           for (; ++Hx < Kx;) Ex[Hx] = xx[Hx];
-           return Ex
-         }(xx, Xx)
- ... (108 more removed lines; see GitHub link above)
+       null === (pp = Cp) || void 0 === pp || pp.endTake()
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1354-L1359` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L368-L370) · [Before (L1354-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1354-L1359)

```diff
-     function UE(xx, Ex) {
-       var Hx = xx.__data__;
-       return function(xx) {
-         var Ex = typeof xx;
-         return "string" == Ex || "number" == Ex || "symbol" == Ex || "boolean" == Ex ? "__proto__" !== xx : null === xx
-       }(Ex) ? Hx["string" == typeof Ex ? "string" : "hash"] : Hx.map
+     function rp() {
+       var pp;
+       null === (pp = Cp) || void 0 === pp || pp.droppedCopy()
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1361-L1366` → after: `L372-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L372-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/304.js#L372-L382) · [Before (L1361-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/304.js#L1361-L1366)

```diff
- 
-     function kE(xx, Ex) {
-       var Hx = function(xx, Ex) {
-         return null == xx ? void 0 : xx[Ex]
-       }(xx, Ex);
-       return IE(Hx) ? Hx : void 0
+     async function dp(pp) {
+       var op;
+       null === (op = Cp) || void 0 === op || op.takeRecords();
+       const {
+         clientHintsRead: Zp,
+         debugDeviceLines: Tp
+       } = await gp.e(39).then((() => gp(9383)));
+       await Zp, Bp.j.save({
+         ...pp,
+         device: Tp()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   41691: (xx, Ex, Hx) => {
+   41129: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/305.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/305.js#L6-L9)

```diff
-       d: () => ox,
-       g: () => jx,
-       i: () => cx,
-       m: () => fx
+       showInterestPopup: () => ap
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L11-L226` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/305.js#L8-L13) · [Before (L11-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/305.js#L11-L226)

```diff
-     var Kx = Hx(41466),
-       rx = Hx(41392),
-       vx = Hx(41614),
-       Bx = Hx(41509);
-     class ox {
-       get JC() {
-         return this._isDisposed
-       }
-       constructor(xx, Ex, Hx) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           cx = arguments.length > 7 ? arguments[7] : void 0,
-           Tx = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Bx.c)(), xx && xx.r_ ? this._engine = xx.r_().bS() : this._engine = xx, this._updatable = Hx, this._instanced = ox, this._divisor = cx || 1, this._label = Tx, Ex instanceof Kx.d ? (this._data = null, this._buffer = Ex) … [truncated]
- ... (200 more removed lines; see GitHub link above)
+     gp(6762);
+     var Zp = gp(64),
+       Tp = gp(1840),
+       zp = gp(6766),
+       Op = gp(6443),
+       Dp = gp(1620);
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L229-L1582` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/305.js#L16-L22) · [Before (L229-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/305.js#L229-L1582)

```diff
-       Zx || (Zx = !0, fx.DeduceStride = cx, fx.GetDataType = Tx, fx.GetTypeByteLength = px, fx.ForEach = hx, fx.GetFloatData = Px)
-     }
-   },
-   41614: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => px,
-       f: () => fx,
-       g: () => hx,
-       i: () => cx,
-       l: () => ox,
-       m: () => Tx
-     });
-     var Kx = Hx(41392),
-       rx = Hx(41617);
- 
-     function vx(xx, Ex, Hx, Kx) {
- ... (1338 more removed lines; see GitHub link above)
+       const pp = {
+         saved: !1
+       };
+       return Tp.NotificationProvider.showCustomPopup({
+         body: op => (0, Dp.jsx)(Bp, {
+           onSave: gp => {
+             pp.saved = !0, (0, Op.j)(gp), op()
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1584-L2005` → after: `L24-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/305.js#L24-L30) · [Before (L1584-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/305.js#L1584-L2005)

```diff
-           metadata: vx
-         }, ax, Rx), vx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: vx
-         })
-       })(), xx._RigCamTransformMatrix = new Bx.c, xx._TargetTransformMatrix = new Bx.c, xx._TargetFocalPoint = new Bx.m, xx
-     })()
-   },
-   41858: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Kx
-     });
-     class Kx {
-       constructor(xx, Ex, Hx) {
- ... (406 more removed lines; see GitHub link above)
+           onSkip: op
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           pp.saved || (0, Op.n)("popup")
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2019-L2026` → after: `L35-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L35-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/305.js#L35-L45) · [Before (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/305.js#L2019-L2026)

```diff
-     function vx() {
-       rx || (rx = !0, Kx.ThinEngine.prototype.updateDynamicIndexBuffer = function(xx, Ex) {
-         let Hx;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(xx), Hx = xx.is32Bits ? Ex instanceof Uint32Array ? Ex : new Uint32Array(Ex) : Ex instanceof Uint16Array ? Ex : new Uint16Array(Ex), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Hx, … [truncated]
-       }, Kx.ThinEngine.prototype.updateDynamicVertexBuffer = function(xx, Ex, Hx, Kx) {
-         this.bindArrayBuffer(xx), void 0 === Hx && (Hx = 0);
-         const rx = Ex.byteLength || Ex.length;
-         void 0 === Kx || Kx >= rx && 0 === Hx ? Ex instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Hx, new Float32Array(Ex)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Hx, Ex) : Ex instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Hx, new Floa … [truncated]
+     function Bp(pp) {
+       let {
+         onSave: op,
+         onSkip: gp
+       } = pp;
+       return (0, Zp.useEffect)((() => {
+         (0, Op.i)()
+       }), []), (0, Dp.jsx)(zp.b, {
+         onSave: op,
+         onSkip: gp,
+         padDefaultFocus: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   41770: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Qx
+   41181: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       PartyStripFigures: () => Vp
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L51` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L8-L42) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L8-L51)

```diff
-     var Kx = Hx(41556),
-       rx = Hx(41563),
-       vx = Hx(41527),
-       Bx = Hx(41774),
-       ox = Hx(41814),
-       fx = Hx(41736),
-       cx = Hx(41636);
-     let Tx = (() => {
-       var xx;
-       let Ex, Hx, Bx, ox, Tx, px, hx, Px, Zx, jx, Yx, Sx = [],
-         dx = [],
-         Gx = [],
-         ux = [],
-         ax = [],
-         Rx = [],
-         tx = [],
- ... (28 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(6860),
+       zp = gp(38382),
+       Op = gp(41184),
+       Dp = gp(41209),
+       ap = gp(6840),
+       Bp = gp(40600),
+       Ip = gp(40615),
+       lp = gp(6855);
+ 
+     function bp(pp) {
+       return (0, Bp.c)(pp)
+     }
+     class jp {
+       constructor(pp, op, gp) {
+         this.container = pp, this.onDone = gp, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Ll = () => {
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L53-L630` → after: `L44-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L44-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L44-L96) · [Before (L53-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L53-L630)

```diff
-               } else if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysUpward.indexOf(Hx.keyCode) || -1 !== this.keysDownward.indexOf(H … [truncated]
-               const Ex = this._keys.indexOf(Hx.keyCode);
-               Ex >= 0 && this._keys.splice(Ex, 1), xx || Hx.preventDefault()
-             }
-           })))
-         }
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const xx = this.camera,
-               Ex = xx.movement.input,
-               Hx = Ex.getEntry("keyboard", "translate"),
-               Kx = Ex.getEntry("keyboard", "rotate"),
-               rx = Kx?.sensitivity ?? 1,
- ... (562 more removed lines; see GitHub link above)
+                 if (null === Dp) return null;
+                 const {
+                   canvas: ap,
+                   rect: Bp
+                 } = Dp, Ip = ap.width / Bp.width, lp = Math.max(Bp.top, Zp.top), bp = Math.min(Bp.bottom, Zp.bottom), jp = Math.round((Math.max(Bp.left, Tp) - Bp.left) * Ip), qp = Math.round((lp - Bp.top) * Ip);
+                 return {
+                   canvas: ap,
+                   x: jp,
+                   y: qp,
+                   width: Math.round((Math.min(Bp.right, zp) - Bp.left) * Ip) - jp,
+                   height: Math.round((bp - Bp.top) * Ip) - qp
+                 }
+               }(this.container, Zp, this.keys.length);
+               if (null === zp) return void this.shownSince.delete(Zp);
+               const Op = null !== (Tp = this.shownSince.get(Zp)) && void 0 !== Tp ? Tp : this.frame;
+               if (this.shownSince.set(Zp, Op), pp || this.frame - Op < 20) return;
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L632-L642` → after: `L98-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L98-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L98-L236) · [Before (L632-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L632-L642)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, Tx, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelXMoveScene" in xx,
-             set: (xx, Ex) => {
-               xx.wheelXMoveScene = Ex
-             }
+           Op = pp => {
+             Zp(2e4 + 2e4 * Math.random(), (() => {
+               const op = zp.current.find((op => op.name === pp));
+               if (void 0 === op) return;
+               if (document.hidden) return void Op(pp);
+               const gp = (0, ip.ec)(function(pp) {
+                 const op = (0, qp.h)(pp.cosmetics.emote);
+                 return op.length > 0 ? op : Cp.h
+               }(op));
+               Tp((op => new Map(op).set(pp, gp))), Zp((0, Up.d)(gp) + 250, (() => {
+                 Tp((op => {
+                   const gp = new Map(op);
+                   return gp.delete(pp), gp
+                 })), Op(pp)
+               }))
+             }))
+ ... (123 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L644-L654` → after: `L238-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L238-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L238-L245) · [Before (L644-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L644-L654)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, px, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelYMoveScene" in xx,
-             set: (xx, Ex) => {
-               xx.wheelYMoveScene = Ex
-             }
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((pp => ({
+               timeFraction: pp,
+               rotation: {
+                 oO: "catmull-rom-spline",
+                 point: [0, .25 === pp ? .12 : .75 === pp ? -.12 : 0, 0]
+               }
+             })))
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L656-L666` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L247-L248) · [Before (L656-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L656-L666)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, hx, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelZMoveScene" in xx,
-             set: (xx, Ex) => {
-               xx.wheelZMoveScene = Ex
-             }
+           ArmLeftMesh: {
+             timeline: zp(pp, gp)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L668-L726` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L250-L251) · [Before (L668-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L668-L726)

```diff
-           metadata: vx
-         }, null, Zx), vx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: vx
-         })
-       })(), xx
-     })();
-     ox.c.FreeCameraMouseWheelInput = Sx;
-     let dx = (() => {
-       var xx;
-       let Ex, Hx, Bx = [],
-         ox = [],
-         fx = [],
-         Tx = [];
- ... (43 more removed lines; see GitHub link above)
+           ArmRightMesh: {
+             timeline: zp(op, -gp)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L810-L1033` → after: `L255-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L255-L261) · [Before (L810-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L810-L1033)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
-       }
-       addTouch() {
-         return this.add(new dx), this
-       }
-       clear() {
-         super.clear(), this._mouseInput = null
-       }
-     }(Gx = tx.prototype).addDeviceOrientation ?? (Gx.addDeviceOrientation = (0, Rx.h)("FreeCameraInputsManager", "addDeviceOrientation")), (ux = tx.prototype).addVirtualJoystick ?? (ux.addVirtualJoystick = (0, Rx.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ax = tx.prot … [truncated]
-     var Ax = Hx(41448),
-       bx = Hx(41552);
-     let Qx = (() => {
-         var xx;
-         let Ex, Hx, ox, fx, Tx = Bx.c,
-           px = [],
- ... (208 more removed lines; see GitHub link above)
+     }
+     const Dp = Op([0, 0, 0], [0, 0, 0], .07),
+       ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
+       Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
+       bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1035` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L263) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L1035)

```diff
-   41978: (xx, Ex, Hx) => {
+   41189: (pp, op, gp) => {
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1038` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L266) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L1038)

```diff
-       g: () => Ax
+       h: () => zp
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1040-L1579` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L268-L271) · [Before (L1040-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L1040-L1579)

```diff
-     var Kx = Hx(41593),
-       rx = Hx(41691),
-       vx = Hx(41949),
-       Bx = Hx(41984),
-       ox = Hx(41850),
-       fx = Hx(41586),
-       cx = Hx(41630),
-       Tx = Hx(41527),
-       px = Hx(41911),
-       hx = Hx(41905),
-       Px = Hx(41892),
-       Zx = Hx(41886),
-       jx = Hx(41921);
-     const Yx = {
-       effect: null,
-       subMesh: null
- ... (524 more removed lines; see GitHub link above)
+     const Zp = new WeakMap;
+ 
+     function Tp(pp, op) {
+       return Zp.set(pp, op), pp
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1583-L1585` → after: `L274-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/306.js#L274-L277) · [Before (L1583-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/306.js#L1583-L1585)

```diff
-     function Ax() {
-       tx || (tx = !0, vx.e._LinesMeshParser = (xx, Ex) => ax.Parse(xx, Ex))
-     }(dx = ax.prototype).enableEdgesRendering ?? (dx.enableEdgesRendering = (0, ux.h)("LinesMesh", "enableEdgesRendering")), (Gx = Rx.prototype).enableEdgesRendering ?? (Gx.enableEdgesRendering = (0, ux.h)("InstancedLinesMesh", "enableEdgesRendering"))
+     function zp(pp) {
+       var op;
+       return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   41998: (xx, Ex, Hx) => {
+   54594: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       default: () => yH
+       PostMatchWinners: () => jp
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L130` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L8-L19) · [Before (L8-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L8-L130)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx);
-     const Bx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       ox = 3e3;
- 
-     function fx(xx) {
-       return xx.down && xx.inPlay && !xx.bound
-     }
- 
-     function cx(xx, Ex) {
-       let Hx = 0,
-         Kx = xx.length;
-       for (; Hx < Kx;) {
-         const rx = Hx + Kx >> 1;
-         xx[rx].atMs <= Ex ? Hx = rx + 1 : Kx = rx
- ... (107 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(38382),
+       Dp = gp(41184),
+       ap = gp(41209),
+       Bp = gp(2670),
+       Ip = gp(41499),
+       lp = gp(41504),
+       bp = gp(1620);
+     const jp = (0, Zp.memo)((function(pp) {
+       var op, gp;
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L132-L138` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L21) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L132-L138)

```diff
-         controller: Ex,
-         frames: Hx,
-         input: rx,
-         markers: vx,
-         inactiveRanges: Bx,
-         videoGaps: cx,
-         labels: Tx
+         view: Tp
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L140-L290` → after: `L23-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L23-L41) · [Before (L140-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L140-L290)

```diff
-       const {
-         timeline: hx
-       } = Ex, Rx = (0, Kx.useRef)(null), [tx, Ax] = (0, Kx.useState)(0), [bx, Qx] = (0, Kx.useState)(null), nx = (0, Kx.useRef)(null), wx = Math.max(1, hx.durationMs);
-       ! function(xx, Ex, Hx) {
-         (0, Kx.useEffect)((() => {
-           let Kx = 0,
-             rx = NaN;
-           const vx = () => {
-             var Bx;
-             Kx = requestAnimationFrame(vx);
-             const ox = (null !== (Bx = Ex.current) && void 0 !== Bx ? Bx : xx.getPositionMs()) / Math.max(1, xx.timeline.durationMs) * 100;
-             ox !== rx && (rx = ox, Hx.current.style.setProperty("--brv-position", `${ox}%`))
-           };
-           return vx(), () => {
-             cancelAnimationFrame(Kx)
-           }
- ... (135 more removed lines; see GitHub link above)
+       const jp = (0, Bp.i)("players"),
+         qp = (0, Zp.useRef)(null),
+         Cp = Tp.winners.slice(0, (0, Ip.o)(Tp)),
+         ip = Tp.winners.length - Cp.length,
+         Up = (0, Zp.useMemo)((() => Cp.map((pp => ({
+           cosmetics: (0, Ip.e)(pp, jp.byId),
+           size: 1.15,
+           Fy: null,
+           animation: Dp.i
+         })))), [Tp.bl]),
+         rp = (0, Zp.useMemo)((() => ({
+           figures: Up,
+           shown: Up.map((() => !0))
+         })), [Up]);
+       return (0, ap.e)(qp, Op.f, rp), (0, bp.jsxs)("div", {
+         className: "PostMatchWinners",
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L292-L339` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L43-L48) · [Before (L292-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L292-L339)

```diff
-         children: [(0, Yx.jsxs)("div", {
-           className: "brv-seekbar-track",
-           children: [(0, Yx.jsx)(ax, {
-             draw: Xx,
-             className: "brv-seekbar-canvas"
-           }), Bx.map((xx => {
-             const Ex = Vx(xx.startMs);
-             return (0, Yx.jsx)("div", {
-               className: "brv-seekbar-inactive",
-               style: {
-                 left: `${Ex}%`,
-                 width: Vx(xx.endMs) - Ex + "%"
-               }
-             }, xx.startMs)
-           })), cx.map((xx => {
-             const Ex = Vx(xx.startMs);
- ... (32 more removed lines; see GitHub link above)
+         children: [(0, bp.jsx)("div", {
+           className: "PostMatchWinnersStage",
+           children: (0, bp.jsx)("div", {
+             className: "PostMatchWinnersFigures MobPreview",
+             ref: qp
+           })
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L341-L347` → after: `L50-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L50-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L50-L64) · [Before (L341-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L341-L347)

```diff
-           className: "brv-seekbar-playhead"
-         }), null !== yx && (0, Yx.jsxs)("div", {
-           className: "brv-tooltip",
-           style: {
-             left: yx.px
-           },
-           children: [dx(yx.positionMs), null !== Ux && ` \xb7 ${Tx.fps(Ux)}`, void 0 !== Mx && ` \xb7 ${ux(Mx,Tx)}`, kx && ` \xb7 ${Tx.videoGap}`, void 0 !== Jx && ` \xb7 ${Tx.unboundKeys((ex=Jx.keys,ex.map((xx=>{let[Ex,Hx]=xx;return Hx>1?`${Px(Ex)} \xd7${Hx}`:Px(Ex)})).join(", " … [truncated]
+           className: "PostMatchWinnersNames",
+           children: Cp.map((pp => (0, bp.jsxs)("div", {
+             className: zp()("PostMatchWinnersName", {
+               IsLocal: pp.isLocal
+             }),
+             children: [(0, bp.jsx)("span", {
+               className: "PostMatchWinnersNameText SmallTextBold",
+               children: pp.name
+             }), (0, bp.jsx)(lp.b, {
+               row: pp
+             })]
+           }, pp.index)))
+         }), ip > 0 && (0, bp.jsxs)("div", {
+           className: "PostMatchWinnersMore SmallTextBold",
+           children: ["+", ip]
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L349-L1078` → after: `L66-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L66-L74) · [Before (L349-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L349-L1078)

```diff
-       });
-       var ex
-     }
-     var tx = Hx(6662),
-       Ax = Hx(1391),
-       bx = Hx(6455),
-       Qx = Hx(1781),
-       nx = Hx(1772),
-       wx = Hx(1700),
-       Dx = Hx(8886),
-       Fx = Hx(7433),
-       Xx = Hx(7431);
-     const qx = [.5, 1, 2, 4, 8, 16];
-     var gx = Hx(42005);
- 
-     function Vx(xx) {
- ... (714 more removed lines; see GitHub link above)
+       })
+     }))
+   },
+   41209: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp
+     });
+     var Zp = gp(64),
+       Tp = gp(5545);
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1081-L1111` → after: `L77-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L77-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L77-L101) · [Before (L1081-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L1081-L1111)

```diff
-       if ("string" === typeof Ex) {
-         const Kx = xx.toLowerCase();
-         if (SE.has(Kx)) return null;
-         if (jE.has(Kx)) return function(xx, Ex) {
-           return xx.split(",").every((xx => {
-             const Hx = xx.trim().split(/\s+/)[0];
-             return void 0 === Hx || "" === Hx || bE(Hx, Ex)
-           }))
-         }(Ex, Hx) ? Ex : null;
-         if (YE.has(Kx)) {
-           return Ex.split(";").every((xx => bE(xx, Hx))) ? XE("", Ex, Hx) : null
-         }
-         return ZE.has(Kx) ? bE(Ex, Hx) ? Ex : null : "_csstext" === Kx ? FE(Ex, Hx) : GE.test(Ex) ? DE(Ex, Hx) : Ex
-       }
-       if (Array.isArray(Ex)) return Ex.map((xx => XE("", xx, Hx)));
-       if (null !== Ex && "object" === typeof Ex) {
- ... (15 more removed lines; see GitHub link above)
+       const zp = (0, Zp.useRef)(null),
+         {
+           width: Op,
+           height: Dp
+         } = (0, Tp.c)(pp);
+       (0, Zp.useEffect)((() => {
+         const gp = op(pp.current);
+         return zp.current = gp, () => {
+           gp.close(), zp.current = null
+         }
+       }), [pp, op]), (0, Zp.useEffect)((() => {
+         Op <= 0 || Dp <= 0 || zp.current.resize(Op, Dp)
+       }), [Op, Dp]), (0, Zp.useEffect)((() => {
+         zp.current.show(gp)
+       }), [gp])
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1114-L1144` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L104-L109) · [Before (L1114-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L1114-L1144)

```diff
-       const Hx = (xx, Kx) => {
-         if (null === xx || "object" !== typeof xx) return;
-         const rx = xx;
-         if (Ex(rx, Kx), Array.isArray(rx.childNodes))
-           for (const Ex of rx.childNodes) Hx(Ex, rx.id)
-       };
-       for (const Kx of xx) {
-         const xx = Kx.data;
-         if (Kx.type === gx.d.FullSnapshot) Hx(null === xx || void 0 === xx ? void 0 : xx.node, null);
-         else if (Kx.type === gx.d.IncrementalSnapshot && Array.isArray(null === xx || void 0 === xx ? void 0 : xx.adds))
-           for (const Ex of xx.adds) Hx(null === Ex || void 0 === Ex ? void 0 : Ex.node, null === Ex || void 0 === Ex ? void 0 : Ex.parentId)
-       }
-     }
- 
-     function gE(xx) {
-       const Ex = new Set,
- ... (15 more removed lines; see GitHub link above)
+       let [gp, Zp, Tp] = pp;
+       return [0, .5, 1].map((pp => ({
+         timeFraction: pp,
+         rotation: {
+           oO: "catmull-rom-spline",
+           point: [gp, Zp, Tp + (.5 === pp ? op : 0)]
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1146-L1200` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L111) · [Before (L1146-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L1146-L1200)

```diff
-         of Hx) "number" === typeof vx && Ex.has(vx) && Kx.add(rx);
-       return Kx
-     }
-     const VE = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
- ... (39 more removed lines; see GitHub link above)
+       })))
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1204-L1482` → after: `L115-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L115-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L115-L124) · [Before (L1204-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L1204-L1482)

```diff
-       var Kx;
-       if ("string" === typeof xx) {
-         if (!Ex) return xx;
-         const Kx = function(xx) {
-           return xx.replace(ME, "$1-webkit-mask-clip: $3; $2")
-         }(xx);
-         return null === Hx.pointer ? Kx : function(xx, Ex) {
-           return xx.replace(UE, (xx => xx.replace(kE, ((xx, Hx, Kx) => {
-             const rx = Hx.toLowerCase(),
-               vx = VE[Ex][rx];
-             if (void 0 === Kx) return "none" === vx ? yE : lE;
-             const Bx = Kx.toLowerCase();
-             return IE[rx].includes(Bx) ? Bx === vx ? lE : yE : xx
-           }))))
-         }(Kx, Hx.pointer)
-       }
- ... (263 more removed lines; see GitHub link above)
+       return {
+         ez: 3200,
+         loop: !0,
+         Kz: {
+           Root: {
+             timeline: [0, .5, 1].map((pp => ({
+               timeFraction: pp,
+               position: {
+                 oO: "catmull-rom-spline",
+                 point: [0, .5 === pp ? .18 : 0, 0]
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1484-L1960` → after: `L126-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L126-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L126-L133) · [Before (L1484-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L1484-L1960)

```diff
-               return Hx
-             }(Ex, Hx), {
-               type: "video/mp4"
-             })
-           }(Kx);
-         return null !== rx && Kx.length === Ex.length && this.remember(rH(xx, Ex.length), rx), rx
-       }
-       remember(xx, Ex) {
-         this.blobs.delete(xx), this.blobs.set(xx, Ex), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
-       }
-     }
- 
-     function rH(xx, Ex) {
-       return `${xx}/${Ex}`
-     }
- 
- ... (461 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((pp => ({
+               timeFraction: pp,
+               rotation: {
+                 oO: "catmull-rom-spline",
+                 point: [0, .25 === pp ? .12 : .75 === pp ? -.12 : 0, 0]
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1962-L2259` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L135) · [Before (L1962-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L1962-L2259)

```diff
-               return [...vx].sort(((xx, Ex) => px([xx[0], xx[1].presses], [Ex[0], Ex[1].presses]))).slice(0, Kx).map((xx => {
-                 let [, {
-                   key: Ex
-                 }] = xx;
-                 return Ex
-               }))
-             }(ox, vx, ZH, jH),
-             Zx = `${hx};${Px.map((xx=>Tx(xx))).join(",")}`;
-           Zx !== Kx && (Kx = Zx, Hx({
-             bits: hx,
-             presses: Px
-           }))
-         };
-         return rx(), () => {
-           cancelAnimationFrame(Ex)
-         }
- ... (282 more removed lines; see GitHub link above)
+             })))
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2261-L2411` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L137-L138) · [Before (L2261-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L2261-L2411)

```diff
-           children: [null !== jx && null !== jx.notice && (0, Yx.jsx)("div", {
-             className: "brv-overlay",
-             children: Bx[jx.notice]
-           }), null !== Px && Gx && tx && (0, Yx.jsx)(GH, {
-             controller: Px,
-             labels: Bx
-           })]
-         }), null !== Px && null !== jx && (0, Yx.jsxs)(Yx.Fragment, {
-           children: [(0, Yx.jsx)(Rx, {
-             controller: Px,
-             frames: Px.frames,
-             input: Px.input,
-             markers: Px.markers,
-             inactiveRanges: Px.inactiveRanges,
-             videoGaps: Px.videoGaps,
-             labels: Bx
- ... (135 more removed lines; see GitHub link above)
+           ArmLeftMesh: {
+             timeline: zp(pp, gp)
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2413-L2425` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L140-L141) · [Before (L2413-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L2413-L2425)

```diff
-           wait: xx => new Promise((Ex => {
-             setTimeout(Ex, xx)
-           })),
-           isCancelled: () => xx
-         }).then((Ex => {
-           if (!xx && null !== Ex) {
-             const xx = (0, Dx.z)(Ex.replay, Ex.domEvents, (xx => Bx("studio:replayVisit", {
-               number: xx
-             })));
-             fx({
-               status: "loaded",
-               value: xx
-             })
+           ArmRightMesh: {
+             timeline: zp(op, -gp)
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2435-L2536` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L144) · [Before (L2435-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L2435-L2536)

```diff
-       }), [Ex, Hx, cx]), "loading" === ox.status ? (0, Yx.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, Yx.jsx)(Qx.d, {})
-       }) : "preparing" === ox.status ? (0, Yx.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, Yx.jsx)(Qx.d, {}), Bx("studio:replayPreparing")]
-       }) : "error" === ox.status ? (0, Yx.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [ox.message, (0, Yx.jsx)(nx.ab, {
-           onClick: () => {
-             Tx((xx => xx + 1))
-           },
-           children: Bx("general:tryAgain")
-         })]
-       }) : (0, Yx.jsx)(bH, {
-         className: "StudioReplayPlayer",
- ... (86 more removed lines; see GitHub link above)
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2539-L2564` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L160-L161) · [Before (L2539-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L2539-L2564)

```diff
-     function yH(xx) {
-       let {
-         gameAnalyticsId: Ex,
-         userContext: Hx,
-         availability: Kx
-       } = xx;
-       const {
-         t: rx
-       } = (0, Ax.J)();
-       return "on" === Kx ? (0, Yx.jsx)(UH, {
-         gameAnalyticsId: Ex,
-         userContext: Hx
-       }) : "failed" === Kx ? (0, Yx.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, Yx.jsx)(wx.c, {
-           name: "face-dizzy"
- ... (10 more removed lines; see GitHub link above)
+     function Tp(pp, op) {
+       return Zp.set(pp, op), pp
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2568-L2710` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/307.js#L165-L166) · [Before (L2568-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/307.js#L2568-L2710)

```diff
-       var Ex, Hx;
-       let {
-         gameAnalyticsId: rx,
-         userContext: Bx
-       } = xx;
-       const {
-         t: ox
-       } = (0, Ax.J)(), fx = function(xx, Ex) {
-         const {
-           t: Hx
-         } = (0, Ax.J)(), [rx, vx] = (0, Kx.useState)({
-           status: "loading"
-         });
-         return (0, Kx.useEffect)((() => {
-           let Kx = !1;
-           return vx({
- ... (127 more removed lines; see GitHub link above)
+       var op;
+       return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L5)

```diff
-   42005: (xx, Ex, Hx) => {
+   41200: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L10` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L7-L8) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L8-L10)

```diff
-       f: () => wB,
-       i: () => DB,
-       k: () => Tf
+       h: () => Op,
+       j: () => Tp
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L67` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L10-L15) · [Before (L12-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L12-L67)

```diff
-     var Kx, rx = Object.defineProperty,
-       vx = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? rx(xx, Ex, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Hx
-       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
-       Bx = Object.defineProperty,
-       ox = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? Bx(xx, Ex, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Hx
-       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
-       fx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(fx || {});
-     const cx = {
- ... (40 more removed lines; see GitHub link above)
+     const Zp = 1024,
+       Tp = 16,
+       zp = 36e4;
+     class Op {
+       constructor(pp) {
+         this.boneCount = pp, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Array(3 * pp), this.scale = new Float64Array(3 * pp).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L69-L151` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L17-L24) · [Before (L69-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L69-L151)

```diff
-     }
-     const Zx = {};
- 
-     function jx(xx, Ex, Hx) {
-       var Kx, rx;
-       const vx = null == (Kx = Zx[xx]) ? void 0 : Kx[Hx];
-       if (vx) return vx.call(Ex);
-       const Bx = Px(xx),
-         ox = null == (rx = Object.getOwnPropertyDescriptor(Bx, Hx)) ? void 0 : rx.get;
-       return ox ? ((Zx[xx] || (Zx[xx] = {}))[Hx] = ox, ox.call(Ex)) : Ex[Hx]
-     }
-     const Yx = {};
- 
-     function Sx(xx, Ex, Hx) {
-       const Kx = `${xx}.${String(Hx)}`;
-       if (Yx[Kx]) return Yx[Kx].bind(Ex);
- ... (67 more removed lines; see GitHub link above)
+       clampToLimits() {
+         for (let pp = 0; pp < this.boneCount; pp++)
+           if (0 !== this.touched[pp])
+             for (let op = 3 * pp; op < 3 * pp + 3; op++) {
+               const pp = this.rotation[op],
+                 gp = this.position[op],
+                 Op = this.scale[op];
+               pp >= -36e4 && pp <= zp || (this.rotation[op] = ap(pp, zp)), gp >= -1024 && gp <= Zp || (this.position[op] = ap(gp, Zp)), Op >= -Tp && Op <= Tp || (this.scale[op] = ap(Op, Tp, 1))
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L153-L154` → after: `L26-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L26-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L26-L52) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L153-L154)

```diff
-           })), xx[Ex] = rx, () => {
-             xx[Ex] = Kx
+       }
+       reset() {
+         for (let pp = 0; pp < this.boneCount; pp++)
+           if (0 !== this.touched[pp]) {
+             this.touched[pp] = 0;
+             for (let op = 3 * pp; op < 3 * pp + 3; op++) this.rotation[op] = 0, this.position[op] = 0, this.scale[op] = 1
+           }
+       }
+     }
+     class Dp {
+       constructor(pp) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Arra … [truncated]
+       }
+       touch(pp, op, gp) {
+         0 === this.touched[pp] && (this.touched[pp] = 1, this.touchedBones[this.touchedCount++] = pp), this.boneWeight[pp] += op, gp && (this.overrides[pp] = 1)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L156-L157` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L54) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L156-L157)

```diff
-         } catch {
-           return () => {}
+           pp.touched[zp] = 1
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L160-L163` → after: `L57-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L57-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L57-L64) · [Before (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L160-L163)

```diff
-     };
- 
-     function ux(xx) {
-       return xx.nodeType === xx.ELEMENT_NODE
+       clear() {
+         for (let pp = 0; pp < this.touchedCount; pp++) {
+           const op = this.touchedBones[pp];
+           this.touched[op] = 0, this.overrides[op] = 0, this.boneWeight[op] = 0;
+           for (let pp = 3 * op; pp < 3 * op + 3; pp++) this.rotation[pp] = 0, this.position[pp] = 0, this.scaleDelta[pp] = 0
+         }
+         this.touchedCount = 0
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L166-L168` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L67-L69) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L166-L168)

```diff
-     function ax(xx) {
-       const Ex = xx && "host" in xx && "mode" in xx && Gx.host(xx) || null;
-       return Boolean(Ex && "shadowRoot" in Ex && Gx.shadowRoot(Ex) === xx)
+     function ap(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(pp) ? gp : Math.min(op, Math.max(-op, pp))
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L172` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L83-L84) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
+       if ("ez" in pp) return Ap.createAnimationScript(pp);
+       return new Ip(pp).createAnimationScript()
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L175-L186` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L87-L89) · [Before (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L175-L186)

```diff
-     function tx(xx) {
-       try {
-         const Hx = xx.rules || xx.cssRules;
-         if (!Hx) return null;
-         let Kx = xx.href;
-         !Kx && xx.ownerNode && (Kx = xx.ownerNode.baseURI);
-         const rx = Array.from(Hx, (xx => Ax(xx, Kx))).join("");
-         return (Ex = rx).includes(" background-clip: text;") && !Ex.includes(" -webkit-background-clip: text;") && (Ex = Ex.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Ex
-       } catch (Hx) {
-         return null
-       }
-       var Ex
+     function ap(pp, op, gp, Tp) {
+       const zp = pp.ez <= 0 ? 1 : op + gp * Math.max(0, Tp) / pp.ez;
+       return pp.fz === Zp.g.LoopOnLastFrame ? zp % 1 : pp.fz === Zp.g.NoLoop && zp >= 1 ? null : Math.min(1, zp)
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L188-L204` → after: `L91-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L91-L101) · [Before (L188-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L188-L204)

```diff
- 
-     function Ax(xx, Ex) {
-       if (function(xx) {
-           return "styleSheet" in xx
-         }(xx)) {
-         let Ex;
-         try {
-           Ex = tx(xx.styleSheet) || function(xx) {
-             const {
-               cssText: Ex
-             } = xx;
-             if (Ex.split('"').length < 3) return Ex;
-             const Hx = ["@import", `url(${JSON.stringify(xx.href)})`];
-             return "" === xx.layerName ? Hx.push("layer") : xx.layerName && Hx.push(`layer(${xx.layerName})`), xx.supportsText && Hx.push(`supports(${xx.supportsText})`), xx.media.length && Hx.push(xx.media.mediaText), Hx.join(" ") + ";"
-           }(xx)
-         } catch (Hx) {
- ... (1 more removed lines; see GitHub link above)
+     class Bp {
+       createAnimationScript(pp) {
+         const {
+           ez: op,
+           loop: gp,
+           Kz: Zp
+         } = pp;
+         return {
+           ez: Math.round(op),
+           fz: this.createLoopMode(null !== gp && void 0 !== gp && gp),
+           Kz: this.createNodeSkeletonAnimationScript(null !== Zp && void 0 !== Zp ? Zp : null)
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L216-L219` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L104-L113) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L216-L219)

```diff
-     }
-     class bx {
-       constructor() {
-         ox(this, "idNodeMap", new Map), ox(this, "nodeMetaMap", new WeakMap)
+       createLoopMode(pp) {
+         switch (pp) {
+           case !1:
+             return Zp.g.NoLoop;
+           case !0:
+             return Zp.g.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return Zp.g.HoldOnLastFrame
+         }
+         throw new Error(`Invalid loop mode schema: ${pp}`)
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L221-L224` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L115-L122) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L221-L224)

```diff
-       getId(xx) {
-         var Ex;
-         if (!xx) return -1;
-         return (null == (Ex = this.getMeta(xx)) ? void 0 : Ex.id) ?? -1
+       createNodeSkeletonAnimationScript(pp) {
+         if (null === pp) return null;
+         const op = {};
+         for (const gp in pp) {
+           const Zp = pp[gp];
+           op[gp] = this.createNodeAnimationScript(Zp)
+         }
+         return op
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L226-L227` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L124-L132) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L226-L227)

```diff
-       HJ(xx) {
-         return this.idNodeMap.get(xx) || null
+       createNodeAnimationScript(pp) {
+         const {
+           timeline: op
+         } = pp, gp = op.filter((pp => Number.isFinite(pp.timeFraction)));
+         return gp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(gp, "rotation", jp),
+           position: this.createTimelineFromKeyframes(gp, "position", Cp),
+           scale: this.createTimelineFromKeyframes(gp, "scale", Cp, Up)
+         }
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L229-L230` → after: `L134-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L134-L156) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       createTimelineFromKeyframes(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp => pp;
+         const Tp = [];
+         for (const Bp of pp) {
+           const pp = Bp[op];
+           if (pp) {
+             const op = this.createAnimationFrameWithoutPrecomputes(Bp.timeFraction, pp, Zp);
+             lp(op) && Tp.push(op)
+           }
+         }
+         const zp = [];
+         for (let Bp = 0; Bp < Tp.length; Bp++) {
+           var Op, Dp, ap;
+           const pp = Tp[Bp],
+             op = null !== (Op = Tp[Bp - 1]) && void 0 !== Op ? Op : pp,
+             Zp = null !== (Dp = Tp[Bp + 1]) && void 0 !== Dp ? Dp : pp,
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L232-L233` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L158-L171) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L232-L233)

```diff
-       getMeta(xx) {
-         return this.nodeMetaMap.get(xx) || null
+       createAnimationFrameWithoutPrecomputes(pp, op, gp) {
+         let Zp, Tp, zp = null;
+         var Op;
+         if ("object" === typeof op && "point" in op) zp = null !== (Op = op.oO) && void 0 !== Op ? Op : null, Zp = op.point, Tp = op.point;
+         else if ("object" === typeof op && "pre" in op) {
+           var Dp;
+           zp = null !== (Dp = op.oO) && void 0 !== Dp ? Dp : null, Zp = op.pre, Tp = op.post
+         } else Zp = op, Tp = op;
+         return {
+           timeFraction: pp,
+           oO: this.createLerpMode(zp),
+           pre: gp(Zp),
+           post: gp(Tp)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L235-L237` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L173-L174) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L235-L237)

```diff
-       removeNodeFromMap(xx) {
-         const Ex = this.getId(xx);
-         this.idNodeMap.delete(Ex), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
+       createLerpMode(pp) {
+         return null === pp ? Zp.e.Linear : Bp.LERP_MODE_SCHEMA_MAPPING[pp]
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L239-L240` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L176-L183) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L239-L240)

```diff
-       has(xx) {
-         return this.idNodeMap.has(xx)
+     }
+     Bp.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Zp.e.Linear,
+       "catmull-rom-spline": Zp.e.CatmullRomSpline
+     };
+     class Ip {
+       constructor(pp) {
+         this.animationSchema = pp
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L242-L243` → after: `L185-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L185-L195) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L242-L243)

```diff
-       hasNode(xx) {
-         return this.nodeMetaMap.has(xx)
+       createAnimationScript() {
+         const {
+           animation_length: pp,
+           loop: op,
+           bones: gp
+         } = this.animationSchema;
+         return {
+           ez: Math.round(1e3 * pp),
+           fz: this.createLoopMode(null !== op && void 0 !== op && op),
+           Kz: this.createNodeSkeletonAnimationScript(null !== gp && void 0 !== gp ? gp : null)
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L245-L247` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/308.js#L197-L206) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/308.js#L245-L247)

```diff
-       add(xx, Ex) {
-         const Hx = Ex.id;
-         this.idNodeMap.set(Hx, xx), this.nodeMetaMap.set(xx, Ex)
+       createLoopMode(pp) {
+         switch (pp) {
+           case !1:
+             return Zp.g.NoLoop;
+           case !0:
+             return Zp.g.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return Zp.g.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${pp}`)
```
