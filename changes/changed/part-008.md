# Changed — Bundle Modifications Report (Part 008 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `8 / 80` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 63. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2542-L2564` → after: `L641-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L641-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L641-L666) · [Before (L2542-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2542-L2564)

```diff
- 
-     function ag(pp, op) {
-       let {
-         layout: gp,
-         orientation: Tp,
-         viewport: zp,
-         replicaKey: Op,
-         joystickFixed: Dp,
-         busy: ap
-       } = op;
-       const [Bp, Ip] = (0, Zp.useState)(null), [lp, bp] = (0, Zp.useState)({
-         boxes: {},
-         pieces: []
-       }), [jp, qp] = (0, Zp.useState)({
-         top: 0,
-         right: 0,
- ... (7 more removed lines; see GitHub link above)
+     const nD = Reflect.apply,
+       qD = ArrayBuffer,
+       ID = "undefined" === typeof Response ? void 0 : Response,
+       cD = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       CD = function() {
+         let DD;
+         void 0 !== cD && new cD({
+           __proto__: null,
+           start(JD) {
+             const {
+               enqueue: FD,
+               close: kD,
+               error: sD
+             } = Object.getPrototypeOf(JD);
+             DD = {
+               enqueue: FD,
+ ... (10 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2566` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L668) · [Before (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2566)

```diff
-           gp.open(), gp.write(og), gp.close()
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== CD && (0, uD.e)(ID, "Response", !0) && (0, uD.e)(cD, "ReadableStream", !0) && (0, uD.e)(CD.enqueue, "enqueue") && (0, uD.e)(CD.close, "close") && (0, uD.e)(CD.e … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2568-L2574` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L670) · [Before (L2568-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2568-L2574)

```diff
-           const gp = () => {
-             const Zp = pp.contentDocument;
-             "about:srcdoc" === (null === Zp || void 0 === Zp ? void 0 : Zp.URL) && "complete" === Zp.readyState && (pp.removeEventListener("load", gp), op(Zp))
-           };
-           return pp.addEventListener("load", gp), pp.srcdoc = og, () => {
-             pp.removeEventListener("load", gp)
-           }
+           return !1
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2576-L2581` → after: `L672-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L672-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L672-L695) · [Before (L2576-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2576-L2581)

```diff
-         return op(gp), () => {}
-       }(pp.current, Ip)), [pp]);
-       const Fp = (0, Zp.useCallback)((() => {
-           Bp && ((0, cp.I)(Bp), bp(Tg(Bp)), qp(function(pp, op) {
-             const gp = Lo(pp),
-               [Zp, Tp, zp, Op] = op ? (0, Gp.y)(op, window.innerWidth, window.innerHeight, gp) : gp;
+       }();
+     async function VD(DD, JD, FD, xD, dD, uD, pD) {
+       const zD = new qD(JD),
+         {
+           controller: jD,
+           compiled: tD
+         } = function(DD) {
+           try {
+             let DD;
+             const JD = new cD({
+                 __proto__: null,
+                 start(JD) {
+                   DD = JD
+                 }
+               }, {
+                 __proto__: null
+ ... (8 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2583-L2586` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L697-L698) · [Before (L2583-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2583-L2586)

```diff
-               top: Zp,
-               right: Tp,
-               bottom: zp,
-               left: Op
+               controller: DD,
+               compiled: (0, sD.M)((0, sD.s)((0, sD.Z)(FD)))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2588-L2659` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L700-L701) · [Before (L2588-L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2588-L2659)

```diff
-           }(Bp, Rp)))
-         }), [Bp, Rp]),
-         Ap = (0, Zp.useCallback)((() => {
-           Bp && Up(Og(Bp))
-         }), [Bp]),
-         yp = (0, Zp.useRef)((() => {}));
-       return yp.current = () => {
-         Ap(), ap() || Fp()
-       }, (0, Zp.useLayoutEffect)((() => {
-         if (Bp) return Ro(document, Bp, (() => {
-           yp.current()
-         }), Sp)
-       }), [Bp, Sp]), (0, Zp.useLayoutEffect)(Ap, [Ap, zp]), (0, Zp.useLayoutEffect)((() => {
-         Bp && (Fo(document, Bp, {
-           keysAbove: ip
-         }), so(document, Bp, gp, Tp, Dp), Ap(), Fp())
- ... (56 more removed lines; see GitHub link above)
+           } catch (JD) {
+             throw new Error(`${DD} could not be streamed into a compile: ${(0,kD.d)(JD)}`)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2661-L2667` → after: `L703-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L703-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L703-L712) · [Before (L2661-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2661-L2667)

```diff
-         },
-         lp = gg(gp, pp),
-         bp = {
-           left: 0,
-           top: 0,
-           right: Tp.width,
-           bottom: Tp.height
+         }(DD),
+         {
+           enqueue: eD,
+           close: yD,
+           error: hD
+         } = CD,
+         rD = DD => {
+           try {
+             nD(hD, jD, [DD])
+           } catch {}
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2669-L2727` → after: `L714-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L714-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L714-L755) · [Before (L2669-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2669-L2727)

```diff
-       return jg[(0, mp.B)(jg.map((pp => Ip[pp])), lp, {
-         bounds: bp
-       })]
-     }
- 
-     function Cg() {
-       const [pp, op] = (0, Mp.c)();
-       return (0, Zp.useMemo)((() => ({
-         width: pp,
-         height: op
-       })), [pp, op])
-     }
- 
-     function ig(pp) {
-       var op;
-       const {
- ... (43 more removed lines; see GitHub link above)
+       let GD = 0;
+       const BD = (FD, kD) => {
+         if (GD + kD > JD) throw new Error(`${DD} decoded past its module's ${JD} bytes`);
+         nD(sD.S, new sD.i(zD), [new sD.i(FD), GD]);
+         try {
+           nD(eD, jD, [new sD.i(zD, GD, kD)])
+         } catch {}
+         GD += kD
+       };
+       let LD, fD;
+       try {
+         LD = new SD(DD, JD, BD, xD, pD)
+       } catch (iD) {
+         throw rD(iD), iD
+       }
+       const ZD = DD => {
+ ... (26 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2736-L2742` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L758-L760) · [Before (L2736-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2736-L2742)

```diff
-               ...gp,
-               inventory: {
-                 left: Op.x - ap,
-                 top: Op.y - Bp,
-                 right: Op.x + ap,
-                 bottom: Op.y + Bp
-               }
+               ok: DD,
+               status: FD,
+               body: nD(sD.Q, JD, [])
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2744-L2825` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L762-L763) · [Before (L2744-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2744-L2825)

```diff
-           }(Tg(Ep), (op => (0, ip.y)(pp, Tp, op)[2]));
-         return {
-           boxes: gp,
-           keysAbove: op,
-           shopAlone: Dg(Ep)
-         }
-       }), [Ep, Np, po, Tp]), Zo = (0, Zp.useRef)(null), To = (0, Zp.useRef)(null), zo = (0, Zp.useRef)(gp);
-       zo.current = gp;
-       const Oo = (0, Zp.useCallback)((() => {
-         null !== Zo.current && (cancelAnimationFrame(Zo.current), Zo.current = null)
-       }), []);
-       (0, Zp.useEffect)((() => Oo), [gp, Oo]);
-       const ao = (0, Zp.useRef)(-1 / 0),
-         {
-           lockable: Io
-         } = pp,
- ... (66 more removed lines; see GitHub link above)
+           } catch {
+             throw new Error(`${DD} came in a response a page script made`)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2827-L2876` → after: `L765-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L765-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L765-L769) · [Before (L2827-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2827-L2876)

```diff
-         }
-       }), [hp, Kp]), (0, Zp.useImperativeHandle)(vp, (() => ({
-         setScale: (pp, op) => {
-           bo((0, ip.hb)(gp, Tp, pp, {
-             scale: op
-           }))
-         },
-         setKeyStyle: pp => {
-           po({
-             ...gp,
-             ...pp
-           })
-         },
-         keepLocks: (pp, op) => (Oo(), co(pp, op, Tp, Rp, oo, {
-           canKeep: Io
-         })),
- ... (34 more removed lines; see GitHub link above)
+         }(DD, uD);
+         if (!pD) throw new Error(`Fetching ${DD} failed: HTTP ${zD}`);
+         xD();
+         const tD = nD(sD.E, jD, []);
+         fD = tD;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2878-L2890` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L771) · [Before (L2878-L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2878-L2890)

```diff
-           const pp = zo.current;
-           if (!Ep || pp === Jo.current.layout && ko === Jo.current.input) return !1;
-           const Tp = ao.current + Bg - performance.now();
-           return pp === Jo.current.layout && (Tp > 0 || xp()) ? (gp = setTimeout((() => {
-             Zp() && op()
-           }), Math.max(Tp, Bg / 4)), !1) : (Jo.current = {
-             layout: pp,
-             input: ko,
-             caps: {
-               hotbar: Mo(Ep, Bo),
-               cluster: zg(Ep, (0, mp.K)(Rp.width, Rp.height, ep), Bo)
-             }
-           }, !0)
+           bD(tD)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2892-L2893` → after: `L773-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L773-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L773-L781) · [Before (L2892-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2892-L2893)

```diff
-         return Zp(), op(), () => {
-           clearTimeout(gp)
+         for ((0, UD.w)(LD.decoded, eD, eD);;) {
+           let JD;
+           try {
+             JD = await nD(sD.O, tD, [])
+           } catch (iD) {
+             throw new Error(`Downloading ${DD} failed: ${(0,kD.d)(iD)}`)
+           }
+           if (JD.done) break;
+           xD(), LD.push(JD.value)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2895-L2992` → after: `L783-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L783-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L783-L795) · [Before (L2895-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2895-L2992)

```diff
-       }), [hp, Fo, Ep, Rp, ep, ko, xp]);
-       const no = pp => ({
-         left: pp.left * Hp,
-         top: pp.top * Hp,
-         width: (pp.right - pp.left) * Hp,
-         height: (pp.bottom - pp.top) * Hp
-       });
-       return (0, Up.jsx)("div", {
-         ref: yp,
-         className: bp()("HudPreviewBox", {
-           Fill: Vp
-         }),
-         style: {
-           height: Rp.height * Hp
-         },
-         children: (0, Up.jsxs)("div", {
- ... (82 more removed lines; see GitHub link above)
+         if (VD = !0, LD.end(), await LD.decoded, dD(), GD !== JD) throw new Error(`${DD} ended before its module did`)
+       } catch (iD) {
+         throw rD(iD), ZD(iD), iD
+       }
+       LD.terminate();
+       try {
+         nD(yD, jD, [])
+       } catch {}
+       const TD = await tD;
+       return void 0 !== uD && await (0, sD.r)(DD, new sD.i(zD), {
+         sha256: uD.sha256,
+         onMismatch: () => {}
+       }), TD
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2999-L3117` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L799-L801) · [Before (L2999-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2999-L3117)

```diff
-       let {
-         onScale: op,
-         onHidden: gp,
-         onReset: Tp,
-         locked: zp,
-         lockable: Dp,
-         onLocked: ap,
-         onClose: Bp,
-         ...lp
-       } = pp;
-       const {
-         t: bp
-       } = (0, Op.D)(), jp = (0, Zp.useRef)(null);
-       (0, Lp.p)("popup", jp, Bp),
-       function(pp) {
-         const op = (0, Zp.useRef)(pp);
- ... (103 more removed lines; see GitHub link above)
+       try {
+         (0, sD.M)(DD.cancel())
+       } catch {}
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3119-L3145` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L803-L805) · [Before (L3119-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3119-L3145)

```diff
-     var vg = gp(11957);
-     const Sg = [{
-         colour: gp(4300).d,
-         name: "default"
-       }, {
-         colour: "#e34f4f",
-         name: "red"
-       }, {
-         colour: "#e8590c",
-         name: "orange"
-       }, {
-         colour: "#07940e",
-         name: "green"
-       }, {
-         colour: "#2671d7",
-         name: "blue"
- ... (11 more removed lines; see GitHub link above)
+     const TD = ".zst.bin",
+       iD = 1e3;
+     let mD = !1;
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3147-L3176` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L807-L808) · [Before (L3147-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3147-L3176)

```diff
-     function Fg(pp) {
-       let {
-         colour: op,
-         previewApi: gp
-       } = pp;
-       const {
-         t: zp
-       } = (0, Op.D)(), [Dp, ap] = (0, Zp.useState)(null), Bp = (0, Zp.useRef)(null), Ip = (0, Zp.useRef)(), lp = (0, Zp.useRef)(!1), bp = (0, Zp.useCallback)((() => {
-         clearTimeout(Ip.current), null !== Bp.current && ((0, ip.S)(Bp.current), Bp.current = null)
-       }), []);
-       return (0, Zp.useEffect)((() => bp), [bp]), (0, Up.jsx)(vg.e, {
-         label: zp("hudLayout:keyColour"),
-         value: null !== Dp && void 0 !== Dp ? Dp : op,
-         swatches: Sg.map((pp => ({
-           colour: pp.colour,
-           label: zp(`hudLayout:keyColour_${pp.name}`)
- ... (14 more removed lines; see GitHub link above)
+     function KD() {
+       mD = !0
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3178-L3181` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L810) · [Before (L3178-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3178-L3181)

```diff
-     const Ag = gp(1407).c ? ".SettingsMenu" : ".SettingsMenuRight",
-       yg = 150,
-       sg = 1500;
-     const Jg = pp => `${Math.round(100*pp)}%`;
+     let ED = null;
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3184-L3206` → after: `L813-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L813-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L813-L818) · [Before (L3184-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3184-L3206)

```diff
-       let {
-         info: op,
-         tuple: gp,
-         props: Zp
-       } = pp;
-       const {
-         t: Tp
-       } = (0, Op.D)();
-       return (0, Up.jsx)(ap.i, {
-         name: Tp("hudLayout:size"),
-         min: ip.j,
-         max: ip.h,
-         step: Bo,
-         initValue: gp[2],
-         disabled: Zp.locked.has(op.id),
-         selectableMax: Zp.scaleCaps[op.id],
- ... (7 more removed lines; see GitHub link above)
+       return ED ??= function() {
+         const DD = new Map,
+           JD = "bloxd_wasm_webgpu:6079163,bloxd_wasm_webgl:6462528,bloxd_wasm_webgl1:5283443,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3885095";
+         for (const FD of JD?.split(",") ?? []) {
+           const [JD = "", kD] = FD.split(":"), sD = Number(kD);
+           Number.isInteger(sD) && sD > 0 && DD.set(JD, sD)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3208` → after: `L820-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L820-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L820-L882) · [Before (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3208)

```diff
-       })
+         return DD
+       }(), ED.get(DD)
+     }
+     async function MD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const uD = YD(DD.name);
+       if (void 0 === uD) return RD(await HD(DD, JD, FD), "cold-wasm");
+       const pD = ZD && !mD ? new LD : null;
+       let zD;
+       try {
+         if ((0, dD.e)(DD.url()) && await async function(DD) {
+             const JD = new AbortController;
+             let FD;
+             const kD = (0, UD.i)((DD => {
+               FD = setTimeout((() => {
+                 JD.abort(), DD(null)
+ ... (47 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3210-L3349` → after: `L884-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L884-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L884-L889) · [Before (L3210-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3210-L3349)

```diff
- 
-     function kg(pp) {
-       const {
-         t: op
-       } = (0, Op.D)(), {
-         present: gp,
-         elements: Tp,
-         selected: zp,
-         onSelect: Dp,
-         onHidden: ap,
-         onReset: Bp,
-         note: Ip,
-         actionButtons: lp,
-         keyNames: jp,
-         sizeBesidePreview: qp,
-         locked: rp,
- ... (124 more removed lines; see GitHub link above)
+     async function ND(DD) {
+       const JD = DD.url(),
+         FD = void 0 !== YD(DD.name);
+       FD && (0, dD.e)(JD) || await (0, sD.y)((FD ? aD(DD) : null) ?? JD, {
+         priority: "low",
+         keep: !1
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3357-L3431` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L894) · [Before (L3357-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3357-L3431)

```diff
-       let {
-         preview: op,
-         quick: gp,
-         onFullScreen: Tp,
-         resting: zp,
-         onSidePanel: Dp
-       } = pp;
-       const {
-         t: ap
-       } = (0, Op.D)(), Bp = Cg(), lp = (0, Zp.useRef)(null), {
-         width: bp
-       } = (0, Xp.c)(lp), jp = Math.floor(Bp.width * Math.min(1, op.maxHeight / Bp.height)), Cp = bp - jp - Xg, ip = Cp >= Mg, rp = bp > 0;
-       (0, Zp.useEffect)((() => {
-         rp && Dp(ip)
-       }), [rp, ip, Dp]);
-       const dp = (0, mp.J)(ip ? jp : bp, Bp.width, Bp.height, op.maxHeight),
- ... (59 more removed lines; see GitHub link above)
+       return !mD && ZD && BD() ? `${DD.url().href}${TD}` : null
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3436-L3483` → after: `L897-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L897-L902) · [Before (L3436-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3436-L3483)

```diff
-     function Yg(pp) {
-       let {
-         safe: op,
-         onPreview: gp,
-         onCommit: zp
-       } = pp;
-       const {
-         t: Dp
-       } = (0, Op.D)(), Bp = (0, Gp.y)(null !== op && void 0 !== op ? op : Hg, window.innerWidth, window.innerHeight, Lo(document).map(Math.round)), lp = (0, Zp.useRef)(null !== op && void 0 !== op ? op : Hg);
-       lp.current = null !== op && void 0 !== op ? op : Hg;
-       const bp = pp => {
-         const op = Math.min(wg(pp), "sides" === pp ? Math.max(Bp[1], Bp[3]) : Math.max(Bp[0], Bp[2]));
-         return (0, Up.jsx)(ap.i, {
-           name: Dp("sides" === pp ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
-           min: 0,
-           max: wg(pp),
- ... (32 more removed lines; see GitHub link above)
+     function RD(DD, JD) {
+       return {
+         __proto__: null,
+         module: DD,
+         path: JD
+       }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3495-L3630` → after: `L905-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L905-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L905-L910) · [Before (L3495-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3495-L3630)

```diff
-     function Qg() {
-       let {
-         legacyRow: pp = null
-       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         t: op
-       } = (0, Op.D)(), gp = (0, ip.gb)(), {
-         clientEscMenuOptions: Bp
-       } = (0, zp.m)(["clientEscMenuOptions"]), lp = (0, Wg.f)(), bp = gp.hudLayouts[lp], [jp, qp] = (0, Zp.useState)(null), {
-         rowIconsOpen: rp,
-         onRowIconsOpen: dp,
-         select: Vp
-       } = function(pp, op) {
-         const [gp, Tp] = (0, Zp.useState)((() => ip.E.some((op => void 0 !== pp.hudElements[op] || pp.hudLocked.includes(op))))), zp = (0, Zp.useCallback)((pp => {
-           op(pp), (0, ip.O)(pp) && Tp(!0)
-         }), [op]);
- ... (120 more removed lines; see GitHub link above)
+     function HD(DD, JD, FD) {
+       return void 0 === YD(DD.name) ? (0, sD.v)(DD.url(), JD, FD) : (0, sD.v)(DD.url(), JD, {
+         ...FD,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, dD.l)(DD.url()), FD.onDownloaded?.()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3805-L3904` → after: `L914-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L914-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L914-L920) · [Before (L3805-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3805-L3904)

```diff
-   },
-   11601: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Up,
-       h: () => ip,
-       k: () => Ip,
-       o: () => rp,
-       q: () => dp,
-       r: () => bp
-     });
-     var Zp = gp(2255),
-       Tp = gp(2353);
-     const zp = pp => pp >= 56320 && pp <= 57343,
-       Op = pp => pp >= 55296 && pp <= 56319,
-       Dp = (pp, op) => op >= 2 && zp(pp.charCodeAt(op - 1)) && Op(pp.charCodeAt(op - 2)) ? op - 2 : Math.max(0, op - 1),
-       ap = (pp, op) => {
- ... (84 more removed lines; see GitHub link above)
+     async function oD(DD, JD, FD, UD) {
+       const xD = aD(DD);
+       if (null === xD) return null;
+       try {
+         return await (0, sD.W)(xD, ((DD, kD, sD) => VD(xD, JD, DD, kD, sD, FD, UD)))
+       } catch (dD) {
+         return console.warn(`${(0,kD.d)(dD)}: loading ${DD.url().href} instead`), null
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L3909-L4135` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L923) · [Before (L3909-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L3909-L4135)

```diff
-   },
-   11819: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => ap,
-       c: () => zp,
-       g: () => Op,
-       i: () => Tp,
-       j: () => Dp
-     });
-     var Zp = gp(2643);
-     const Tp = "controllerPadShopOpen",
-       zp = pp => Zp.q.includes(pp),
-       Op = pp => Object.values(pp).some((pp => !1 !== pp.canBuy && !pp.isRewardedAd)),
-       Dp = (pp, op, gp) => {
-         var Zp, Tp, Op, Dp;
-         const ap = pp.filter((pp => !zp(pp))),
- ... (211 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (125 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L4)

```diff
-   11939: (pp, op, gp) => {
+   38162: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L7) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L7-L9)

```diff
-       f: () => ap,
-       j: () => jp,
-       l: () => Ip
+       d: () => UD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L11-L26` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L9-L10) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L11-L26)

```diff
-     var Zp = gp(11907),
-       Tp = gp(4344);
-     const zp = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
-       Op = ".HotBarContainer.Touch .TouchInventoryKeys";
+     var kD = FD(905),
+       sD = FD(38170);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L28-L29` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L12-L14) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L28-L29)

```diff
-     function Dp(pp) {
-       return zp.find((op => pp.matches(op.key)))
+     function UD() {
+       var DD;
+       return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L33-L34` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L36) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L33-L34)

```diff
-       var op, gp;
-       return null !== (op = null === (gp = Dp(pp)) || void 0 === gp ? void 0 : gp.id) && void 0 !== op ? op : null
+       return xD(DD) === kD.d.gameOrPluginOnPlayerAuthRejected.code
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L38-L59` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L40) · [Before (L38-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L38-L59)

```diff
-       const op = pp.getBoundingClientRect(),
-         gp = function(pp) {
-           var op;
-           const gp = Dp(pp),
-             Zp = null === (op = pp.parentElement) || void 0 === op ? void 0 : op.style;
-           return gp && Zp ? {
-             x: parseFloat(Zp.getPropertyValue(gp.x)) || 0,
-             y: parseFloat(Zp.getPropertyValue(gp.y)) || 0
-           } : {
-             x: 0,
-             y: 0
-           }
-         }(pp);
-       return {
-         left: op.left - gp.x,
-         top: op.top - gp.y,
- ... (6 more removed lines; see GitHub link above)
+       return "object" === typeof DD && null !== DD ? DD.code : void 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L62-L63` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L44-L45) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L62-L63)

```diff
-     function Ip(pp, op) {
-       return pp.classList.contains((0, Tp.I)(op))
+     function uD(DD) {
+       return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && dD.has(DD.code)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L66-L67` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L49-L50) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L66-L67)

```diff
-     function lp(pp, op) {
-       return ["hotbar", "inventory", op].some((op => pp.classList.contains((0, Tp.I)(op)) || "" !== pp.style.getPropertyValue((0, Tp.O)(op))))
+     function zD() {
+       return pD++, 1 === pD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L71` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L54-L55) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L71)

```diff
-       return Math.abs(pp) < 1 ? 0 : Math.round(pp)
+       var JD;
+       return null !== (JD = Object.keys(sD.c).find((JD => sD.c[JD] === DD))) && void 0 !== JD ? JD : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L75-L115` → after: `L59-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L59-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L59-L87) · [Before (L75-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L75-L115)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(pp) {
-         var op;
-         const gp = pp.defaultView;
-         if (!gp || !pp.body) return null;
-         let Zp = qp.get(pp);
-         null !== (op = Zp) && void 0 !== op && op.isConnected || (Zp = pp.createElement("div"), Zp.setAttribute("aria-hidden", "true"), Zp.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibilit … [truncated]
-         const Tp = Zp.getBoundingClientRect();
-         if (Tp.width <= 0 || Tp.height <= 0) return null;
-         return {
-           top: Tp.top,
-           right: gp.innerWidth - Tp.right,
-           bottom: gp.innerHeight - Tp.bottom,
-           left: Tp.left
-         }
-       }(pp);
-       const gp = pp.querySelector(Op),
- ... (25 more removed lines; see GitHub link above)
+       return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const eD = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   38170: (DD, JD, FD) => {
+     function kD(DD) {
+       return String(DD).replace(/\d/g, (DD => String.fromCharCode(97 + Number(DD))))
+     }
+     FD.d(JD, {
+       d: () => kD
+     })
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L117-L125` → after: `L89-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L89-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L89-L112) · [Before (L117-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L117-L125)

```diff
-         of ap) {
-         let pp = {
-           x: 0,
-           y: 0
-         };
-         if (Ip && !Bp) continue;
-         const op = null !== ip && void 0 !== ip ? ip : Ip ? Bp : null;
-         if (op) {
-           const gp = (0, Zp.M)(op, Dp);
+       }
+       get open() {
+         return null !== this.startMs && !this.over
+       }
+       start(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
+         return null === this.startMs && !this.over && (this.startMs = DD, this.step = FD, this.stepAtMs = DD, JD || this.show(DD), !0)
+       }
+       reach(DD, JD) {
+         !this.open || sD.indexOf(DD) <= sD.indexOf(this.step) || (this.step = DD, this.stepAtMs = JD, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(JD - this.visibleFromMs, 0), this.visibleFromMs = JD, this.gap.restart(JD)))
+       }
+       pageShown(DD) {
+         this.open && null === this.visibleFromMs && this.show(DD)
+       }
+       done() {
+         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L127-L131` → after: `L114-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L114-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L114-L135) · [Before (L127-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L127-L131)

```diff
-             x: bp(gp.x),
-             y: bp(gp.y)
-           }
-         }
-         pp.x === Op.x && pp.y === Op.y || (0 === pp.x && 0 === pp.y ? (gp.style.removeProperty(zp.x), gp.style.removeProperty(zp.y), zp.on && gp.style.removeProperty(zp.on)) : (gp.style.setProperty(zp.x, `${pp.x}px`), gp.style.setProperty(zp.y, `${pp.y}px`), zp.on && gp.style.set … [truncated]
+             end: DD,
+             step: this.step,
+             stepVisibleMs: this.stepVisibleMs + dD,
+             visibleMs: this.visibleMs + dD,
+             waitedMs: Math.max(JD - xD, 0),
+             stepWaitedMs: Math.max(JD - this.stepAtMs, 0),
+             hides: this.hides,
+             page: null === uD ? "" : this.gap.words(!1, JD),
+             seenMs: null !== (FD = null === uD || void 0 === uD ? void 0 : uD.spanMs) && void 0 !== FD ? FD : 0,
+             rafs: null !== (kD = null === uD || void 0 === uD ? void 0 : uD.rafs) && void 0 !== kD ? kD : 0,
+             timers: null !== (sD = null === uD || void 0 === uD ? void 0 : uD.timers) && void 0 !== sD ? sD : 0,
+             timerGapMs: null !== (UD = null === uD || void 0 === uD ? void 0 : uD.longestGapMs) && void 0 !== UD ? UD : 0
+           };
+         return this.done(), pD
+       }
+       show(DD) {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L136` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L159) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L136)

```diff
-   11930: (pp, op, gp) => {
+   41562: (DD, JD, FD) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L138-L148` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L161-L162) · [Before (L138-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L138-L148)

```diff
-       A: () => Vp,
-       B: () => ip,
-       C: () => qp,
-       E: () => Ip,
-       I: () => Cp,
-       K: () => Fp,
-       L: () => Ap,
-       N: () => lp,
-       b: () => Tp,
-       d: () => zp,
-       f: () => Up,
+       e: () => xD,
+       h: () => pD,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L150-L155` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L164) · [Before (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L150-L155)

```diff
-       k: () => Dp,
-       n: () => Op,
-       o: () => vp,
-       p: () => bp,
-       s: () => Rp,
-       w: () => Bp
+       m: () => UD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L157-L166` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L166-L167) · [Before (L157-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L157-L166)

```diff
-     var Zp = gp(11935);
-     const Tp = 6,
-       zp = 4,
-       Op = ["HudMove-inventory", "HudLocked-inventory"],
-       Dp = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
-       ap = [...Op, "HudMove-shop", "HudMove-bag"];
- 
-     function Bp(pp) {
-       return pp.contains("TouchHotbar") && !pp.contains("TouchHotbarKeysAbove") && !Op.some((op => pp.contains(op)))
-     }
+     var kD = FD(870),
+       sD = FD(3352);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L169-L182` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L170-L173) · [Before (L169-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L169-L182)

```diff
-       let {
-         left: op,
-         right: gp,
-         height: Zp,
-         rowTop: Op,
-         besideBottom: Dp,
-         obstacles: ap
-       } = pp;
-       const Bp = ap.filter((pp => pp.left < gp + Tp && pp.right > op - Tp));
-       let Ip = Dp;
-       for (let Tp = 0; Tp <= Bp.length; Tp++) {
-         const pp = Bp.filter((pp => pp.top < Ip + zp && pp.bottom > Ip - Zp - zp));
-         if (0 === pp.length) break;
-         Ip = Math.min(...pp.map((pp => pp.top))) - zp
+       const JD = DD.endsWith(kD.n);
+       return {
+         text: (JD ? DD.slice(0, -kD.n.length) : DD) || null,
+         dropsCache: JD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L187-L195` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L178-L180) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L187-L195)

```diff
-     function lp(pp) {
-       let {
-         start: op,
-         end: gp,
-         width: Zp,
-         zoneRight: zp
-       } = pp;
-       const Op = Math.max(0, Math.floor(gp - op - Zp));
-       return null === zp ? 0 : Math.min(Op, Math.max(0, Math.ceil(zp + Tp - op)))
+     function dD(DD, JD) {
+       const FD = pD(DD);
+       return null !== FD.name && "" === kD.d[FD.name].text && null !== JD ? JD : FD.reason
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L200-L209` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L186-L207) · [Before (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L200-L209)

```diff
-       const gp = pp.querySelector(".JoystickZone"),
-         Zp = null === gp || void 0 === gp ? void 0 : gp.getBoundingClientRect();
-       if (!gp || !Zp || 0 === Zp.width) return null;
-       const Tp = null === (op = gp.parentElement) || void 0 === op ? void 0 : op.getBoundingClientRect();
-       return Tp && Tp.width > 0 ? Math.min(Zp.right, Tp.left + Tp.width * jp) : Zp.right
-     }
-     const jp = .35;
- 
-     function qp(pp) {
-       return Array.from(pp.children).filter((pp => !pp.classList.contains("HotBarRow")))
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const UD = null !== (JD = Object.keys(kD.d).find((JD => kD.d[JD].code === DD))) && void 0 !== JD ? JD : null;
+       if (null === UD) return {
+         code: DD,
+         name: UD,
+         reason: null !== FD && void 0 !== FD ? FD : `${xD}\nCode: ${DD}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
+       };
+       const {
+         text: dD,
+         canReconnect: pD = !1
+       } = kD.d[UD], zD = DD === kD.d.outdatedVersion.code || DD === kD.d.loadRecaptchaError.code;
+       return {
+         code: DD,
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L211-L218` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L209-L221) · [Before (L211-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L211-L218)

```diff
- 
-     function Cp(pp, op, gp, Zp) {
-       let Tp = pp;
-       for (let zp = 0; zp < op.length; zp++) {
-         const pp = gp(Tp),
-           zp = op.filter((op => op.left < pp.right && op.right > pp.left && op.top < pp.bottom && op.bottom > pp.top));
-         if (0 === zp.length) break;
-         Tp = Zp(Math.min(...zp.map((pp => pp.top))))
+   },
+   41507: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD,
+       f: () => zD,
+       g: () => xD,
+       j: () => sD,
+       n: () => dD,
+       r: () => pD
+     });
+     class kD extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L224-L251` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L226) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L224-L251)

```diff
-       return function(pp) {
-         const op = [],
-           gp = (pp, Zp) => {
-             const Tp = pp.getBoundingClientRect();
-             if (Tp.width > 0 && Tp.height > 0) op.push(pp);
-             else if (Zp < 2)
-               for (const op of Array.from(pp.children)) gp(op, Zp + 1)
-           };
-         for (const Zp of pp) gp(Zp, 0);
-         return op
-       }(qp(pp).flatMap((pp => pp.classList.contains("AuraBarWrapper") ? [] : pp.classList.contains("BottomScreenStatBarList") ? Array.from(pp.children) : [pp]))).filter((pp => !pp.matches(Up)))
-     }
-     const Up = "[data-over-keys]",
-       rp = 8;
- 
-     function dp(pp, op, gp) {
- ... (12 more removed lines; see GitHub link above)
+       return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L255-L269` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L231-L232) · [Before (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L255-L269)

```diff
-       const op = pp.querySelector(".BottomMiddleElements"),
-         gp = op ? Array.from(op.querySelectorAll(Up)) : [];
-       if (0 === gp.length || pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const Tp = Array.from(pp.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Zp.f).filter((pp => null !== pp));
-       for (const Zp of gp) {
-         const pp = Zp.getBoundingClientRect(),
-           op = parseFloat(Zp.style.getPropertyValue("--over-keys-lift")) || 0,
-           gp = pp.width > 0 ? dp({
-             left: pp.left,
-             top: pp.top + op,
-             right: pp.right,
-             bottom: pp.bottom + op
-           }, Tp, 0) : 0;
-         gp !== op && (0 === gp ? Zp.style.removeProperty("--over-keys-lift") : Zp.style.setProperty("--over-keys-lift", `${gp}px`))
-       }
+       var JD;
+       return DD instanceof WebAssembly.RuntimeError || DD instanceof kD || sD(DD) && UD.test(null !== (JD = DD.stack) && void 0 !== JD ? JD : "")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L273-L275` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L236-L237) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L273-L275)

```diff
-       var gp;
-       const Zp = null === (gp = pp.querySelector(":scope > .AuraBarWrapper")) || void 0 === gp ? void 0 : gp.getBoundingClientRect();
-       return (Zp && Zp.height > 0 ? Zp.top : op) - zp
+       if (xD(DD)) throw DD;
+       console.error(JD, DD)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L280-L298` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L241) · [Before (L280-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L280-L298)

```diff
-       const zp = pp => pp.map((pp => pp.getBoundingClientRect())),
-         Op = Ip({
-           ...gp,
-           obstacles: zp(gp.obstacles.filter((pp => !pp.matches(Sp))))
-         }),
-         Dp = op.ownerDocument.defaultView,
-         ap = `${null===Dp||void 0===Dp?void 0:Dp.innerWidth}x${null===Dp||void 0===Dp?void 0:Dp.innerHeight}:${Zp}:${Math.round(gp.rowTop)}`,
-         Bp = pp.get(op),
-         lp = (null === Bp || void 0 === Bp ? void 0 : Bp.at) === ap ? (bp = Bp.rise, jp = Op, null === bp ? jp : null === jp ? bp : Math.max(bp, jp)) : Op;
-       var bp, jp;
-       const qp = Ip({
-         ...gp,
-         besideBottom: null === lp ? gp.besideBottom : gp.rowTop - lp,
-         obstacles: zp(gp.obstacles)
-       });
-       return Tp && pp.set(op, {
- ... (3 more removed lines; see GitHub link above)
+       if (JD % sD !== 0 || JD + FD > DD.byteLength) throw new kD(`${UD}: ${FD} bytes at ${JD}, ${sD}-aligned, outside ${DD.byteLength} bytes of memory`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L301-L303` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L244-L245) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L301-L303)

```diff
-     function Fp(pp, op, gp, Zp) {
-       var Tp;
-       return (null === op || void 0 === op ? void 0 : op.shift) !== gp.shift && pp.style.setProperty(Zp.shift, `${gp.shift}px`), (null === op || void 0 === op ? void 0 : op.rise) !== gp.rise && Ap(pp, Zp.riseClass, Zp.rise, gp.rise), (null !== (Tp = null === op || void 0 === op ? … [truncated]
+     function pD(DD, JD, FD, kD, sD) {
+       return 0 === FD ? null : (uD(JD, FD, kD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, sD), new DD(JD, FD, kD))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L306-L307` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L248-L249) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L306-L307)

```diff
-     function Ap(pp, op, gp, Zp) {
-       pp.classList.toggle(op, null !== Zp), null === Zp ? pp.style.removeProperty(gp) : pp.style.setProperty(gp, `${Zp}px`)
+     function zD(DD, JD, FD, kD, sD) {
+       return 0 === JD ? null : (uD(DD, JD, FD, kD, sD), new DataView(DD, JD, FD))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L310` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L252) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L310)

```diff
-   11927: (pp, op, gp) => {
+   41610: (DD, JD, FD) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L315-L390` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L256-L266) · [Before (L315-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L315-L390)

```diff
-     var Zp = gp(11930),
-       Tp = gp(4344),
-       zp = gp(11939);
-     const Op = new WeakMap,
-       Dp = new WeakMap,
-       ap = new WeakMap,
-       Bp = 1.9,
-       Ip = "(orientation: portrait) and (max-width: 600px)";
- 
-     function lp(pp) {
-       bp(pp) && bp(pp)
-     }
- 
-     function bp(pp) {
-       var op, gp, lp;
-       const bp = pp.documentElement,
- ... (60 more removed lines; see GitHub link above)
+     const kD = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
+       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
+       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
+       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
+       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
+       destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
+       destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L393` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L269) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L393)

```diff
-   11941: (pp, op, gp) => {
+   41490: (DD, JD, FD) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L396` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L274) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L396)

```diff
-       g: () => Mp
+       f: () => jD
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L398-L443` → after: `L276-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L276-L281) · [Before (L398-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L398-L443)

```diff
-     var Zp = gp(64),
-       Tp = gp(20),
-       zp = gp(11907),
-       Op = gp(4344),
-       Dp = gp(11935),
-       ap = gp(6167),
-       Bp = gp(1432),
-       Ip = gp(11930),
-       lp = gp(11939),
-       bp = gp(11927);
-     const jp = 8,
-       qp = 10,
-       Cp = 6.5;
- 
-     function ip(pp) {
-       var op, gp, Zp, Tp;
- ... (30 more removed lines; see GitHub link above)
+     const kD = 2e3,
+       sD = "unavailable";
+     let UD = () => Promise.resolve().then((() => FD(2531))),
+       xD = null,
+       dD = null,
+       uD = pD();
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L445-L494` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L283-L284) · [Before (L445-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L445-L494)

```diff
-     function rp(pp) {
-       var op, gp, Zp, Tp;
-       let zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op => (0, Ip.E)({
-         ...pp,
-         ...op
-       });
-       if (pp.shopMoved) return {
-         overSlots: !0,
-         shift: (0, Ip.N)({
-           start: pp.slotsLeft,
-           end: pp.slotsRight,
-           width: pp.width,
-           zoneRight: pp.zoneRight
-         }),
-         rise: null
-       };
- ... (34 more removed lines; see GitHub link above)
+     function pD() {
+       let DD = () => {};
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L496-L498` → after: `L286-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L286-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L286-L291) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L496-L498)

```diff
-         overSlots: !1,
-         shift: 0,
-         rise: dp(pp, Vp(pp, Cp, ip, zp))
+         promise: new Promise((JD => {
+           DD = () => {
+             JD(null)
+           }
+         })),
+         resolve: DD
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L502-L514` → after: `L295-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L295-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L295-L304) · [Before (L502-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L502-L514)

```diff
-     function dp(pp, op) {
-       return null === op ? null : Math.min(op, Math.max(0, Math.floor(pp.rowTop - pp.height)))
-     }
- 
-     function Vp(pp, op, gp, Zp) {
-       var Tp;
-       const zp = op.right - Math.max(pp.width, Sp);
-       return vp(pp, op, gp, Zp, null !== (Tp = pp.keyFaces) && void 0 !== Tp ? Tp : [], Ip.d, (gp => ({
-         left: zp,
-         top: gp - Math.max(pp.height, Sp),
-         right: op.right,
-         bottom: gp
-       })))
+     function zD() {
+       if (null === xD) {
+         const DD = UD();
+         xD = DD, DD.then((JD => {
+           xD === DD && (dD = JD)
+         }), (() => {
+           xD === DD && (xD = null)
+         }))
+       }
+       return xD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L517-L526` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L307-L308) · [Before (L517-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L517-L526)

```diff
-     function vp(pp, op, gp, Zp, Tp, zp, Op) {
-       return (0, Ip.I)(gp, Tp, (gp => Op(null === gp ? op.besideBottom : pp.rowTop - gp)), (gp => {
-         var Tp;
-         const Op = gp - zp;
-         return null !== (Tp = Zp({
-           ...op,
-           besideBottom: Op,
-           judge: !0
-         })) && void 0 !== Tp ? Tp : Math.ceil(pp.rowTop - Op)
-       }))
+     function jD() {
+       zD().catch((() => {}))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L533-L597` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L311-L312) · [Before (L533-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L533-L597)

```diff
-     function yp(pp) {
-       let {
-         inGame: op = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       sp(pp) && sp(pp), (0, bp.d)(pp), (0, Up.b)(pp), op && (0, lp.j)(pp), (0, Ip.A)(pp), ip(pp)
-     }
- 
-     function sp(pp) {
-       var op, gp, Zp;
-       const Tp = pp.documentElement.classList,
-         zp = (0, lp.l)(pp.documentElement, "shop");
-       if (!(0, Ip.w)(Tp) || zp && (null === (op = pp.defaultView) || void 0 === op || null === (gp = op.matchMedia) || void 0 === gp || !gp.call(op, Bp.b).matches)) return !1;
-       const Op = pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         Dp = null === Op || void 0 === Op ? void 0 : Op.parentElement,
-         ap = null === Op || void 0 === Op ? void 0 : Op.closest(".BottomMiddleElements"),
-         bp = null === ap || void 0 === ap ? void 0 : ap.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
- ... (49 more removed lines; see GitHub link above)
+     function tD() {
+       uD.resolve()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L600-L604` → after: `L315-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L315-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L315-L328) · [Before (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L600-L604)

```diff
-     function Jp(pp) {
-       return Array.from(pp.querySelectorAll(Lp)).flatMap((pp => {
-         const op = pp.firstElementChild ? (0, Dp.b)(pp) : null;
-         return op && op.right > op.left && op.bottom > op.top ? [op] : []
-       }))
+     function eD(DD, JD, FD, kD) {
+       if (null === DD) return {
+         errorKind: JD,
+         fingerprint: sD,
+         dedupe: `${JD}|${kD}`
+       };
+       const {
+         fingerprint: UD
+       } = DD.clientErrorKey(JD, FD, kD);
+       return {
+         errorKind: JD,
+         fingerprint: UD,
+         dedupe: UD
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L608-L612` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L331-L332) · [Before (L608-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L608-L612)

```diff
-     function kp(pp) {
-       return Array.from(pp.querySelectorAll(Lp)).flatMap((pp => {
-         const op = pp.getBoundingClientRect();
-         return op.width > 0 && op.height > 0 ? [(0, zp.l)(op)] : []
-       }))
+     function yD(DD, JD, FD, kD) {
+       return null === dD ? kD ? (jD(), eD(null, DD, JD, FD)) : null : eD(dD, DD, JD, FD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L614-L671` → after: `L334-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L334-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L334-L347) · [Before (L614-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L614-L671)

```diff
- 
-     function Mp(pp, op, gp) {
-       (0, Zp.useLayoutEffect)((() => {
-         var op;
-         const Zp = null === (op = pp.current) || void 0 === op ? void 0 : op.closest(".BottomMiddleElements");
-         if (!Zp || gp) return;
-         const zp = new ResizeObserver((() => {
-           qp(!1)
-         }));
-         let Dp = "";
-         const Bp = new MutationObserver((pp => {
-             const op = (0, Up.d)(pp[0].target);
-             op !== Dp && (Dp = op, qp(!1))
-           })),
-           lp = () => {
-             zp.disconnect(), Bp.disconnect();
- ... (42 more removed lines; see GitHub link above)
+     async function hD(DD, JD, FD) {
+       let sD;
+       const UD = new Promise((DD => {
+         sD = setTimeout((() => {
+           DD(null)
+         }), kD)
+       }));
+       try {
+         return eD(await Promise.race([zD(), UD, uD.promise]), DD, JD, FD)
+       } catch {
+         return eD(null, DD, JD, FD)
+       } finally {
+         clearTimeout(sD)
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L674-L677` → after: `L350-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L350-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L350-L437) · [Before (L674-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L674-L677)

```diff
-   11949: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => ip,
-       d: () => Cp
+   41482: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       BUILT_IN_ANIMATIONS_SITE: () => FJ,
+       CAMERA_DIRECTOR_SITE: () => uJ,
+       CORE_ERRORS_SITE: () => PD,
+       EVENT_OVERFLOW_SITE: () => JJ,
+       FIRST_VIEW_SITE: () => UJ,
+       GraphicsLostError: () => pF,
+       JOIN_SITE: () => OD,
+       LEAVE_SITE: () => QD,
+       MAIN_THREAD_SITE: () => xJ,
+       MODEL_FEED_SITE: () => XD,
+       MODEL_POOL_SITE: () => wD,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => tJ,
+       NON_FATAL_REPORTS_PER_SESSION: () => KJ,
+       PIXEL_N_CHANGE_MEASUREMENT: () => QF,
+ ... (72 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L679-L684` → after: `L439-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L439-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L439-L515) · [Before (L679-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L679-L684)

```diff
-     var Zp = gp(11907),
-       Tp = gp(11930),
-       zp = gp(11939),
-       Op = gp(11927),
-       Dp = gp(6585);
-     const ap = 36;
+     var kD = FD(734),
+       sD = FD(123),
+       UD = FD(856),
+       xD = FD(1725),
+       dD = FD(1585),
+       uD = FD(2543),
+       pD = FD(905),
+       zD = FD(6702),
+       jD = FD(2537),
+       tD = FD(6474),
+       eD = FD(41490),
+       yD = FD(7543),
+       hD = FD(41492),
+       rD = FD(38170),
+       GD = FD(3352),
+       BD = FD(38162),
+ ... (61 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L687-L692` → after: `L518-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L518-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L518-L534) · [Before (L687-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L687-L692)

```diff
-       var Op, Dp;
-       let ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Tp.b;
-       if (!op) return {
-         x: 0,
-         y: 0
-       };
+       let {
+         backend: sD,
+         adPreload: UD,
+         coreRecycles: xD
+       } = FD;
+       const {
+         kind: uD,
+         code: pD,
+         site: zD,
+         fatal: tD,
+         details: eD
+       } = DD;
+       if (!tD)
+         if (null === kD || (0, jD.c)(kD.errorKind) || yJ.has(kD.dedupe)) {
+           if (eJ >= tJ) return;
+           eJ++
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L694-L701` → after: `L536-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L536-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L536-L541) · [Before (L694-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L694-L701)

```diff
-         left: op.left - ap,
-         top: op.top - ap,
-         right: op.right + ap,
-         bottom: op.bottom + ap
-       };
-       if (!(0, Zp.s)(pp, Bp, 0)) return {
-         x: 0,
-         y: 0
+         ...eD,
+         kind: uD,
+         code: pD,
+         site: zD,
+         fatal: String(tD),
+         backend: sD
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L703-L730` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L543) · [Before (L703-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L703-L730)

```diff
-       const Ip = [{
-           x: 0,
-           y: Bp.top - pp.bottom
-         }, {
-           x: 0,
-           y: Bp.bottom - pp.top
-         }, {
-           x: Bp.left - pp.right,
-           y: 0
-         }, {
-           x: Bp.right - pp.left,
-           y: 0
-         }].sort(((pp, op) => Math.abs(pp.x) + Math.abs(pp.y) - (Math.abs(op.x) + Math.abs(op.y)))),
-         lp = op => ({
-           left: pp.left + op.x,
-           top: pp.top + op.y,
- ... (12 more removed lines; see GitHub link above)
+       UD && (yD.adPreload = "true"), xD > 0 && (yD.coreRecycles = String(xD)), null !== kD && (yD.errorKind = kD.errorKind, yD.fingerprint = kD.fingerprint), JD instanceof Error && "string" === typeof JD.stack && (yD.causeStack = JD.stack.slice(0, 2e3)), (0, dD.zB)(RJ(DD, JD), yD … [truncated]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L733-L756` → after: `L547-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L547-L549) · [Before (L733-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L733-L756)

```diff
-     function Ip(pp, op, gp, zp) {
-       let Op = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Tp.b;
-       if (!op || !(0, Zp.s)(pp, {
-           left: op.left - Op,
-           top: op.top - Op,
-           right: op.right + Op,
-           bottom: op.bottom + Op
-         }, 0)) return {
-         x: 0,
-         y: 0
-       };
-       const Dp = (0, Tp.I)(Math.floor(op.top - Op - pp.bottom), zp, (op => ({
-         left: pp.left,
-         top: pp.top + op,
-         right: pp.right,
-         bottom: pp.bottom + op
- ... (8 more removed lines; see GitHub link above)
+     function BJ(DD) {
+       const JD = GJ;
+       return GJ = DD, JD
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L758-L773` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L551) · [Before (L758-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L758-L773)

```diff
-     const lp = new WeakMap,
-       bp = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];
- 
-     function jp(pp, op) {
-       var gp;
-       const Zp = `${op.x},${op.y}`;
-       if ((null !== (gp = lp.get(pp)) && void 0 !== gp ? gp : "0,0") !== Zp) {
-         lp.set(pp, Zp);
-         for (const [gp, Tp] of [
-             [bp[0], 0 === op.x ? "" : `${op.x}px`],
-             [bp[1], 0 === op.y ? "" : `${op.y}px`],
-             [bp[2], "0,0" === Zp ? "" : "1"]
-           ]) "" === Tp ? pp.style.removeProperty(gp) : pp.style.setProperty(gp, Tp)
-       }
-     }
-     const qp = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
+     let LJ = () => {};
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L776-L780` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L554-L555) · [Before (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L776-L780)

```diff
-       const {
-         classList: op,
-         style: gp
-       } = pp, Zp = op.contains("Resting") || op.contains("AutorunHome");
-       return [op.contains("Resting"), Zp, gp.display, gp.width, Zp ? gp.transform : "" !== gp.transform].join("|")
+       const JD = LJ;
+       return LJ = DD, JD
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L784-L889` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L562) · [Before (L784-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L784-L889)

```diff
-       var op;
-       const gp = pp.documentElement.classList,
-         Zp = pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         lp = null === Zp || void 0 === Zp ? void 0 : Zp.closest(".BottomMiddleElements"),
-         bp = null !== lp && void 0 !== lp ? lp : pp.querySelector(".BottomMiddleElements"),
-         Cp = pp.defaultView,
-         ip = (0, zp.l)(pp.documentElement, "shop"),
-         Up = (0, Tp.w)(gp) && !ip;
-       if (!Zp || !lp || !Cp || !gp.contains("TouchHotbar") || ip || !Up && (!gp.contains("TouchHotbarKeysAbove") || !0 !== (null === (op = Cp.matchMedia) || void 0 === op ? void 0 : op.call(Cp, Op.c).matches)) || "hidden" === getComputedStyle(Zp).visibility) return void(bp && jp( … [truncated]
-         x: 0,
-         y: 0
-       }));
-       if (Zp.closest(".InventoryOpen") || pp.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const rp = function(pp, op) {
-         const gp = pp.querySelector(".JoystickZone .Joystick"),
-           Zp = null === gp || void 0 === gp ? void 0 : gp.closest(".JoystickZone");
- ... (90 more removed lines; see GitHub link above)
+       fJ = DD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L907-L908` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L566) · [Before (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L907-L908)

```diff
-       const op = pp.getBoundingClientRect();
-       return op.width > 0 && op.height > 0 ? (0, zp.l)(op) : null
+       nJ = DD
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L912-L915` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L570) · [Before (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L912-L915)

```diff
-       if (pp.classList.contains("TouchInventoryKey") && pp.classList.contains("Hidden")) return null;
-       const op = pp.ownerDocument.documentElement.classList,
-         gp = pp.classList.contains("ShopKey") ? "HudHide-shop" : pp.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== gp && (op.contains(gp) || op.contains("HudHide-inventory")) ? null : Ip(pp)
+       qJ = DD
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L919-L931` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L614) · [Before (L919-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L919-L931)

```diff
-       const op = Ip(pp),
-         gp = pp.firstElementChild;
-       if (null === op) return null;
-       const {
-         x: Zp,
-         y: Tp
-       } = (0, zp.e)(op), Op = gp.offsetWidth / 2, Dp = gp.offsetHeight / 2;
-       return {
-         left: Zp - Op,
-         top: Tp - Dp,
-         right: Zp + Op,
-         bottom: Tp + Dp
-       }
+       return TJ.has(DD) || bJ.has(DD)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L933` → after: `L616-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L616-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L616-L622) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L933)

```diff
-     const jp = `.TouchInventoryKey, .TouchSprintKey, ${Op.c}`;
+     let mJ = !1;
+     const KJ = 20,
+       EJ = new Map;
+     let YJ = 0,
+       MJ = 0;
+     const NJ = new Set,
+       aJ = new Set;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L936-L953` → after: `L625-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L625-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L625-L664) · [Before (L936-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L936-L953)

```diff
-       const gp = op.map((op => {
-         const gp = pp.ownerDocument.createElement("div");
-         return gp.className = `TouchSlotProbe TouchSlot${op}`, {
-           slot: op,
-           probe: gp
-         }
-       }));
-       pp.append(...gp.map((pp => {
-         let {
-           probe: op
-         } = pp;
-         return op
-       })));
-       try {
-         const Zp = gp.map((pp => {
-           let {
- ... (2 more removed lines; see GitHub link above)
+       const FD = Object.assign(new Error(`${DD.code}: ${DD.message}`), {
+         name: "WasmClientCrash",
+         cause: null !== JD && void 0 !== JD ? JD : void 0
+       });
+       return JD instanceof Error && JD.stack && (FD.stack = JD.stack), FD
+     }
+ 
+     function HJ(DD) {
+       var JD, kD;
+       const {
+         kind: sD,
+         code: UD,
+         site: xD,
+         fatal: dD,
+         message: pD,
+         error: zD
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L955-L983` → after: `L666-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L666-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L666-L695) · [Before (L955-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L955-L983)

```diff
-           return {
-             slot: op,
-             face: Ip(gp)
-           }
-         }));
-         if (Zp.every((pp => {
-             let {
-               face: op
-             } = pp;
-             return null === op
-           }))) return null;
-         const Tp = [...pp.querySelectorAll(":scope > .TouchKeyHit")].filter((pp => pp.classList.contains("BoostKey") || !op.some((op => pp.classList.contains(`TouchSlot${op}`))))).map(bp),
-           Op = [...pp.ownerDocument.querySelectorAll(jp)].map(lp);
-         return function(pp, op) {
-           const gp = [...op],
-             Zp = [],
- ... (13 more removed lines; see GitHub link above)
+           lJ((() => {
+             (jD ? console.error : console.warn)(`${vD} ${dD} ${pD} at ${zD}: ${tD}`, eD, null !== JD && void 0 !== JD ? JD : "")
+           }));
+           const yD = VJ[dD],
+             hD = null !== (UD = null !== (xD = ZJ[dD]) && void 0 !== xD ? xD : yD) && void 0 !== UD ? UD : null;
+           sD || null === hD || oJ((async () => {
+             const {
+               reportCappedWasmFailure: JD,
+               reportUncappedWasmFailure: kD,
+               reportWasmFailure: sD
+             } = await FD.e(278).then((() => FD(38157))), UD = TJ.has(dD) ? kD : void 0 === yD ? sD : JD, xD = function(DD) {
+               let {
+                 kind: JD,
+                 site: FD,
+                 fatal: kD,
+                 details: sD
+ ... (14 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L985-L990` → after: `L697-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L697-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L697-L706) · [Before (L985-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L985-L990)

```diff
-         }(Zp, [...Tp, ...Op].filter((pp => null !== pp)))
-       } finally {
-         for (const {
-             probe: pp
-           }
-           of gp) pp.remove()
+         }(eD, zD, jD, void 0 !== DD.countAs)), dD) {
+         var rD;
+         const JD = null !== (rD = DD.screen) && void 0 !== rD ? rD : {
+           text: (0, ND.g)(eD, !0),
+           reload: !0,
+           stillBlocked: null
+         };
+         lJ((() => {
+           LJ(JD)
+         }))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L994-L1016` → after: `L711-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L711-L717) · [Before (L994-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L994-L1016)

```diff
-     function Cp(pp, op) {
-       const [gp, zp] = (0, Zp.useState)((() => (0, Dp.j)(pp)));
-       return (0, Zp.useLayoutEffect)((() => {
-         var gp;
-         const Zp = op.current;
-         if (!Zp) return;
-         const ap = (0, Dp.j)(pp),
-           Ip = () => {
-             const pp = qp(Zp, ap);
-             zp((op => {
-               const gp = null !== pp && void 0 !== pp ? pp : op.length === ap.length ? op : ap;
-               return gp.join() === op.join() ? op : gp
-             }))
-           };
-         Ip(), window.addEventListener("resize", Ip);
-         const lp = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Ip);
- ... (7 more removed lines; see GitHub link above)
+     function oJ(DD) {
+       OJ("counts", (async () => {
+         const {
+           peekVisitSessionId: JD
+         } = await Promise.resolve().then((() => FD(1186)));
+         null !== JD() && (await DD(), mJ = !0)
+       }))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1043-L1047` → after: `L720-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L720-L723) · [Before (L1043-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1043-L1047)

```diff
-     function Tp(pp) {
-       return {
-         x: (pp.left + pp.right) / 2,
-         y: (pp.top + pp.bottom) / 2
-       }
+     function gJ() {
+       Promise.all([Promise.resolve().then((() => FD(1186))), FD.e(278).then((() => FD(38157)))]).catch((DD => {
+         console.warn(`${vD} the counts' modules didn't load ahead`, DD)
+       }))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1051-L1055` → after: `L727-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L727-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L727-L731) · [Before (L1051-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1051-L1055)

```diff
-       return 0 === pp.length ? null : pp.reduce(((pp, op) => ({
-         left: Math.min(pp.left, op.left),
-         top: Math.min(pp.top, op.top),
-         right: Math.max(pp.right, op.right),
-         bottom: Math.max(pp.bottom, op.bottom)
+       NJ.has(DD.errorKind) || (NJ.add(DD.errorKind), oJ((async () => {
+         const {
+           reportClientError: JD
+         } = await Promise.resolve().then((() => FD(2522)));
+         JD(DD.errorKind, DD.error, DD.code, !0, void 0, DD.fields)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1060-L1066` → after: `L736-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L736-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L736-L752) · [Before (L1060-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1060-L1066)

```diff
-       const gp = Math.max(0, (op - (pp.right - pp.left)) / 2),
-         Zp = Math.max(0, (op - (pp.bottom - pp.top)) / 2);
-       return {
-         left: pp.left - gp,
-         top: pp.top - Zp,
-         right: pp.right + gp,
-         bottom: pp.bottom + Zp
+       OJ("render_lost", (async () => {
+         const [{
+           reportClientError: kD
+         }, {
+           CAPPED_COUNTS_VISIT_CAP: sD
+         }] = await Promise.all([Promise.resolve().then((() => FD(2522))), FD.e(278).then((() => FD(38157)))]);
+         kD("render_lost", JD, DD, !0, sD)
+       }))
+     }
+ 
+     function lJ(DD) {
+       try {
+         DD()
+       } catch (JD) {
+         try {
+           console.warn(`${vD} could not send a report`, JD)
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1071` → after: `L757-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L757-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L757-L766) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1071)

```diff
-       return op.x >= pp.left && op.x <= pp.right && op.y >= pp.top && op.y <= pp.bottom
+       try {
+         const FD = JD().catch((JD => {
+           console.warn(`${vD} could not send the report to ${DD}`, JD)
+         })).finally((() => {
+           aJ.delete(FD)
+         }));
+         aJ.add(FD)
+       } catch (FD) {
+         console.warn(`${vD} could not send the report to ${DD}`, FD)
+       }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1073-L1083` → after: `L768-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L768-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L768-L783) · [Before (L1073-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1073-L1083)

```diff
- 
-     function ap(pp, op, gp) {
-       let Zp = null,
-         zp = 1 / 0;
-       for (const {
-           id: Tp,
-           box: Op
-         }
-         of op) {
-         const op = (Op.right - Op.left) * (Op.bottom - Op.top);
-         Dp(Op, pp) && op < zp && (zp = op, Zp = Tp)
+     async function QJ(DD) {
+       let JD;
+       (0, eD.e)();
+       const FD = new Promise((FD => {
+         JD = setTimeout(FD, DD)
+       }));
+       await Promise.race([XJ(), FD]), clearTimeout(JD)
+     }
+     async function XJ() {
+       if (await Promise.allSettled([...aJ]), mJ) try {
+         const {
+           flushClientAnalyticsEvents: DD
+         } = await Promise.resolve().then((() => FD(1921)));
+         await DD()
+       } catch (DD) {
+         console.warn(`${vD} could not send the counts`, DD)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1085-L1086` → after: `L785-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L785-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L785-L800) · [Before (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1085-L1086)

```diff
-       if (null !== Zp) return Zp;
-       let ap = 1 / 0;
+     }
+     async function wJ() {
+       for (; aJ.size > 0;) await Promise.allSettled([...aJ])
+     }
+ 
+     function WJ() {
+       EJ.clear(), YJ = 0, mJ = !1, eJ = 0, yJ.clear(), MJ = 0, NJ.clear(), (0, hD.Q)()
+     }
+ 
+     function AJ(DD) {
+       const JD = "object" === typeof DD && null !== DD ? DD.type : DD;
+       return "string" !== typeof JD ? "sky not named" : `sky ${JSON.stringify(Array.from(JD).slice(0,jJ).join(""))}`
+     }
+ 
+     function DF(DD, JD, FD, kD, sD) {
+       MJ += JD;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1088-L1089` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L802-L803) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1088-L1089)

```diff
-           id: Bp,
-           box: Ip
+           code: uD,
+           detail: pD
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1092-L1095` → after: `L806-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L806-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L806-L847) · [Before (L1092-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1092-L1095)

```diff
-         if (!Dp(Op(Ip, gp), pp)) continue;
-         const op = Tp(Ip),
-           zp = Math.hypot(pp.x - op.x, pp.y - op.y);
-         zp < ap && (ap = zp, Zp = Bp)
+         var UD, xD, dD;
+         const DD = (0, yD.fe)(uD),
+           JD = (0, hD.r)(uD, pD),
+           jD = JD || (0, hD.m)(uD, pD),
+           tD = (0, hD.D)(uD, pD),
+           eD = JD ? "CORE-RenderPreviewLinkPending" : jD ? "CORE-RenderLinkPending" : null !== tD ? (0, hD.z)(tD) : `CORE-${DD}`,
+           GD = (0, hD.f)(uD, pD),
+           BD = null === kD || void 0 === kD ? void 0 : kD(uD, pD),
+           LD = void 0 !== (null === GD || void 0 === GD ? void 0 : GD.gpuDetails),
+           SD = LD ? null === (UD = (0, fD.B)()) || void 0 === UD ? void 0 : UD.renderer : void 0,
+           nD = LD ? ` ${(0,hD.G)()}` : "",
+           qD = Array.from([SD && `gpu ${(0,rD.d)(SD)}`, BD].filter(Boolean).join("; ")).slice(0, zJ).join(""),
+           ID = `core error ${DD}${null!==(xD=null===GD||void 0===GD?void 0:GD.words)&&void 0!==xD?xD:""}${nD}${qD?`: ${qD}`:""}`,
+           cD = {
+             errorCode: String(uD),
+             detail: String(pD),
+ ... (26 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1100-L1106` → after: `L851-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L851-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L851-L857) · [Before (L1100-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1100-L1106)

```diff
-     function Bp(pp, op, gp) {
-       return {
-         left: gp.left,
-         top: gp.top,
-         right: pp - gp.right,
-         bottom: op - gp.bottom
-       }
+     function JF(DD) {
+       if (DD !== yD.N.AudioUnknownSound && DD !== yD.N.PresentationClipUnplayable) return !1;
+       const {
+         gameNameWithVariation: JD,
+         lobbyName: FD
+       } = (0, xD.d)();
+       return null !== JD && (!!(0, kD.n)(JD) || DD === yD.N.AudioUnknownSound && (0, sD.i)(JD, FD))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1109-L1110` → after: `L860-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L860-L863) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1109-L1110)

```diff
-     function Ip(pp, op, gp, Zp) {
-       const Tp = (pp, op, gp) => Math.max(Math.min(op, 0), Math.min(Math.max(gp, 0), pp));
+     function FF(DD, JD) {
+       if (DD !== yD.N.RenderDeviceLost) return;
+       const FD = JD >>> yD.U.LINKS_IN_FLIGHT_SHIFT & yD.U.LINKS_IN_FLIGHT_MAX,
+         kD = JD >>> yD.U.OLDEST_LINK_SHIFT & yD.U.OLDEST_LINK_MAX;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1112-L1113` → after: `L865-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L865-L866) · [Before (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1112-L1113)

```diff
-         x: Tp(op, Zp.left - pp.left, Zp.right - pp.right),
-         y: Tp(gp, Zp.top - pp.top, Zp.bottom - pp.bottom)
+         linksInFlight: String(FD),
+         oldestLinkMs: String(kD * yD.U.OLDEST_LINK_UNIT_MS)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1117-L1124` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L870-L871) · [Before (L1117-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1117-L1124)

```diff
-     function lp(pp, op, gp, Zp, Tp) {
-       const zp = pp.dx * Zp + op,
-         Op = pp.dy * Tp + gp,
-         Dp = pp => Math.max(-1, Math.min(1, pp));
-       return {
-         dx: Dp(zp / Zp),
-         dy: Dp(Op / Tp)
-       }
+     function kF(DD, JD, FD) {
+       if (DD === yD.N.RenderDeviceLost) return null !== FD && void 0 !== FD ? FD : 0 !== (JD & yD.U.RESTORE_UNHELD) ? "restoreUnheld" : void 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1127-L1128` → after: `L874-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L874-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L874-L879) · [Before (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1127-L1128)

```diff
-     function bp(pp, op, gp, Zp) {
-       return op <= 0 || gp <= 0 ? 1 : Math.max(.05, Math.min(1, pp / op, Zp / gp))
+     function sF(DD, JD) {
+       return DD === yD.N.JobsHeapGaveUp ? "meshHeap" : (0, hD.q)(DD, JD) ? "linksReadAfterView" : (0, hD.j)(DD, JD) ? "linkCensus" : "coreError"
+     }
+ 
+     function UF(DD) {
+       return (0, RD.k)(DD instanceof HD.c ? DD.trap : DD, mD.A, mD.X)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1132` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L883) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1132)

```diff
-       return Math.min(pp.right, op.right) - Math.max(pp.left, op.left) > gp && Math.min(pp.bottom, op.bottom) - Math.max(pp.top, op.top) > gp
+       return uF(DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1135-L1136` → after: `L886-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L886-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L886-L940) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1135-L1136)

```diff
-     function qp(pp, op) {
-       const gp = (pp, op, gp, Zp) => op - pp > Zp - gp ? gp - pp > op - Zp ? Zp - op : gp - pp : pp < gp ? gp - pp : op > Zp ? Zp - op : 0;
+     function dF(DD, JD, FD) {
+       return uF(DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
+     }
+ 
+     function uF(DD, JD, FD, kD, sD) {
+       let {
+         memoryDetails: UD = {},
+         memoryStep: xD
+       } = kD;
+       const {
+         code: dD,
+         details: uD,
+         message: pD
+       } = (0, cD.Q)(DD, JD), zD = [];
+       Object.assign(uD, (0, oD.c)(DD.error)), null !== FD && (uD.trapKind = FD.kind, null !== FD.panic && (uD.panic = (0, RD.h)(FD.panic)), FD.refusedBytes > 0 && (uD.refusedAllocation = String(FD.refusedBytes)), zD.push((0, RD.o)(FD.kind, FD.refusedBytes))), void 0 !== xD && zD. … [truncated]
+       const jD = DD.error instanceof pF;
+ ... (39 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1138-L1139` → after: `L942-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L942-L944) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1138-L1139)

```diff
-         x: gp(pp.left, pp.right, op.left, op.right),
-         y: gp(pp.top, pp.bottom, op.top, op.bottom)
+         text: FD,
+         reload: "general:tryAgain" === FD.confirm,
+         stillBlocked: kD
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1144-L1149` → after: `L949-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L949-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L949-L960) · [Before (L1144-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1144-L1149)

```diff
-       return jp(pp, {
-         left: 0,
-         top: 0,
-         right: op,
-         bottom: gp
-       }, 0)
+       return HJ({
+         kind: "recovered",
+         code: "reprobed" === DD ? "no_backend_reprobed" : "no_backend_wasm_reload",
+         site: lD,
+         fatal: !1,
+         message: FD,
+         details: {
+           ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+           decline: JD,
+           step: DD
+         }
+       })
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1152-L1162` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L964-L967) · [Before (L1152-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1152-L1162)

```diff
-     function ip(pp, op) {
-       let {
-         avoid: gp = null,
-         bounds: Zp = null
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Tp = 0, zp = 1 / 0;
-       return pp.forEach(((pp, Op) => {
-         const Dp = op.filter((op => jp(pp, op, 0))).length,
-           ap = null !== Zp && (pp.left < Zp.left || pp.top < Zp.top || pp.right > Zp.right || pp.bottom > Zp.bottom),
-           Bp = Dp + (gp && jp(pp, gp, 0) ? 1e3 : 0) + (ap ? 1e6 : 0);
-         Bp < zp && (Tp = Op, zp = Bp)
-       })), Tp
+     function yF(DD) {
+       const JD = "recovered" === DD.outcome ? "recovered" : "gave_up",
+         FD = "load" === DD.step ? `wasm_load_${JD}${DD.oom?"_oom":""}` : `no_context_${JD}`;
+       return "recovered" === DD.outcome ? `${FD}_t${Math.min(DD.tries,eF)}` : "load" === DD.step ? `${FD}_${DD.stage}` : FD
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1249-L1257` → after: `L970-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L970-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L970-L996) · [Before (L1249-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1249-L1257)

```diff
-     function vp(pp, op, gp, Zp) {
-       const Tp = gp(function(pp, op) {
-           return "attack" !== pp || op ? dp[pp].label : "hudLayout:attackContext"
-         }(pp, op)),
-         zp = Zp[pp];
-       return zp ? gp("hudLayout:slotWithKey", {
-         slot: Tp,
-         key: zp
-       }) : Tp
+     function hF(DD) {
+       const {
+         step: JD,
+         outcome: FD,
+         tries: kD,
+         detail: sD,
+         details: UD = {}
+       } = DD, xD = "load" === DD.step ? {
+         stage: DD.stage,
+         ...DD.oom ? {
+           oom: "true"
+         } : {}
+       } : {};
+       return HJ({
+         kind: "recovered",
+         code: yF(DD),
+ ... (11 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1260-L1261` → after: `L999-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L999-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L999-L1009) · [Before (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1260-L1261)

```diff
-     function Sp(pp, op, gp, Zp) {
-       return pp.map((pp => vp(pp, op, gp, Zp))).join(", ")
+     function rF(DD) {
+       return HJ({
+         kind: "recovered",
+         code: "WEBGPU-unknownLimits",
+         site: dJ,
+         fatal: !1,
+         message: "WebGPU dropped required limits the browser doesn't name",
+         details: {
+           limits: DD.join(",")
+         }
+       })
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1292-L1306` → after: `L1013-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1013-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1013-L1018) · [Before (L1292-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1292-L1306)

```diff
-       return pp ? ["X"] : ["P", "X"]
-     }
-     const ap = Object.freeze({
-       faces: null,
-       names: Object.freeze({}),
-       shop: !0,
-       bag: !0,
-       sprint: !0,
-       items: null,
-       legacyRow: Zp.c ? null : Object.freeze({
-         rowIcons: Tp.E,
-         pinnedIcons: Object.freeze({
-           rightOfCamera: null,
-           leftEnd: null
-         })
+       return HJ({
+         kind: "recovered",
+         code: "gl_open_wasm_reload",
+         site: lD,
+         fatal: !1,
+         message: DD
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1308` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1020-L1021) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1308)

```diff
-     });
+     }
+     const BF = "reload=wasm";
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1310-L1322` → after: `L1023-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1023-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1023-L1033) · [Before (L1310-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1310-L1322)

```diff
-     function Bp(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const gp = pp.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!gp) return ap;
-       const Zp = {},
-         Tp = {};
-       for (const ap of zp) {
-         const pp = gp.querySelector(`.TouchSlot${ap} > .TouchKey`);
-         if (pp) {
-           var Op, Dp;
-           Zp[ap] = pp.cloneNode(!0);
-           const op = (null !== (Op = null === (Dp = pp.querySelector(".TouchKeyLabel")) || void 0 === Dp ? void 0 : Dp.textContent) && void 0 !== Op ? Op : "").split(/\s+/).filter((pp => !/[\d\xd7]/.test(pp))).join(" ");
-           op && (Tp[ap] = op)
+     function LF(DD, JD, FD) {
+       return HJ({
+         kind: "unsupported",
+         code: JD,
+         site: lD,
+         fatal: !1,
+         message: [BF, FD].join("; "),
+         details: {
+           cause: DD,
+           status: JD,
+           fallback: "wasmReload"
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1324-L1338` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1035) · [Before (L1324-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1324-L1338)

```diff
-       }
-       const Bp = op => {
-           const gp = pp.querySelector(`.InGameUi ${op}`);
-           return null !== gp && !gp.classList.contains("Hidden")
-         },
-         Ip = [...pp.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((pp => pp.cloneNode(!0)));
-       return {
-         faces: Object.keys(Zp).length > 0 ? Zp : null,
-         names: Tp,
-         shop: Bp(".TouchInventoryKey.ShopKey"),
-         bag: Bp(".TouchInventoryKey.BagKey"),
-         sprint: Bp(".TouchSprintHit"),
-         items: Ip.length > 0 ? Ip : null,
-         legacyRow: op
-       }
+       })
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1341` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1038) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1341)

```diff
-     function Ip(pp, op) {
+     function SF() {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1343-L1345` → after: `L1040-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1040-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1040-L1049) · [Before (L1343-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1343-L1345)

```diff
-         faces: gp
-       } = pp;
-       return null === gp || zp.some((pp => Op[pp] === op && void 0 !== gp[pp]))
+         code: DD,
+         message: JD
+       } = aD.b;
+       return HJ({
+         kind: "unstreamedLoad",
+         code: DD,
+         site: lD,
+         fatal: !1,
+         message: JD
+       })
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1347-L1352` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1051-L1053) · [Before (L1347-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1347-L1352)

```diff
- 
-     function lp(pp, op) {
-       const gp = {};
-       for (const Zp of [...Dp(op), "G"]) {
-         const op = pp.names[Zp];
-         op && (gp[Op[Zp]] = op)
+     class fF extends Error {
+       constructor() {
+         super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1357-L1363` → after: `L1057-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1057-L1058) · [Before (L1357-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1357-L1363)

```diff
-     function bp(pp, op) {
-       const {
-         faces: gp
-       } = pp;
-       if (null === gp) return [];
-       const Zp = new Set(Object.keys(gp).map((pp => Op[pp])));
-       return Dp(op).filter((pp => !Zp.has(Op[pp])))
+     function nF(DD) {
+       return DD instanceof bD.m ? 0 === DD.code ? "JOIN-matchmake" : `JOIN-${DD.code}` : DD instanceof bD.b ? 0 === DD.code ? `JOIN-${DD.stage}` : `JOIN-${DD.stage}-${DD.code}` : DD instanceof VD.b ? "JOIN-gameCode" : DD instanceof fF ? "JOIN-turnstilePage" : DD instanceof bD.y ? … [truncated]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1367` → after: `L1062-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1062-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1062-L1085) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1367)

```diff
-       pp.replaceChildren(...[...op.childNodes].map((pp => pp.cloneNode(!0))))
+       const FD = (0, oD.i)(DD),
+         kD = {
+           wasmBuild: JD.wasm,
+           clientVersion: JD.client
+         },
+         sD = DD instanceof fF ? {
+           text: (0, ND.q)(),
+           reload: !1,
+           stillBlocked: null
+         } : void 0,
+         UD = (0, TD.c)(DD),
+         xD = "expected" !== UD;
+       return HJ({
+         kind: "join",
+         code: nF(DD),
+         site: OD,
+ ... (8 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1369-L1373` → after: `L1087-L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1087-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L1087-L2869) · [Before (L1369-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1369-L1373)

```diff
-   },
-   11913: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Dp,
-       f: () => Ip
+ 
+     function IF(DD, JD, FD) {
+       var kD;
+       const sD = (0, TD.c)(DD),
+         UD = {
+           cause: (DD instanceof bD.b || DD instanceof bD.m) && null !== (kD = DD.serverText) && void 0 !== kD ? kD : "",
+           sinceJoinStart: (0, nD.e)(FD.sinceJoinStartMs),
+           game: FD.game,
+           ...(0, nD.j)(),
+           wasmBuild: JD.wasm,
+           clientVersion: JD.client
+         };
+       return HJ({
+         kind: "pageJoin",
+         code: nF(DD),
+         site: OD,
+ ... (1767 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1375-L1388` → after: `L2871-L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L2871-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L2871-L2908) · [Before (L1375-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1375-L1388)

```diff
-     var Zp = gp(11907),
-       Tp = gp(11905),
-       zp = gp(4291),
-       Op = gp(4338);
-     const Dp = 2,
-       ap = new Set(["effects"]),
-       Bp = (pp, op, gp) => {
-         const Zp = (0, Tp.q)(op).includes(pp) ? pp : (0, Tp.q)(pp).includes(op) ? op : null;
-         if (null === Zp || "joystick" === Zp || "chat" === Zp) return !1;
-         const Dp = Zp === pp ? op : pp;
-         if ("menu" === Zp) return (0, Op.H)(Dp, gp.hudElements[Dp]);
-         if ("hotbar" !== Zp || !(0, Tp.C)(Dp)) return !0;
-         if ((0, zp.N)(gp.hudElements[Dp]) || (0, zp.N)(gp.hudElements.inventory)) return !1;
-         return !(gp.hudLocked.includes(Dp) || gp.hudLocked.includes("inventory")) || (0, zp.K)(gp.hudElements.hotbar)
+     var kD = FD(7546),
+       sD = FD(41496),
+       UD = FD(38170);
+     const xD = 1,
+       dD = 18,
+       uD = 19,
+       pD = 20,
+       zD = 21,
+       jD = 22,
+       tD = 25,
+       eD = 23,
+       yD = 24,
+       hD = {
+         [xD]: "link",
+         2: "draw",
+         3: "draw base vertex",
+ ... (22 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1392-L1414` → after: `L2912-L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L2912-L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L2912-L3141) · [Before (L1392-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1392-L1414)

```diff
-       let Ip = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const lp = pp => (0, Tp.I)(pp).some((pp => (0, zp.q)(gp.hudElements, pp) || (0, Op.D)(pp, gp, Ip)));
-       if (lp(pp) || ap.has(pp)) return [];
-       const bp = pp => {
-           var op, Zp;
-           return "shop" === pp && 1 !== (null !== (op = null === (Zp = gp.hudElements.bag) || void 0 === Zp ? void 0 : Zp[2]) && void 0 !== op ? op : 1) || (0, Tp.I)(pp).some((pp => void 0 !== gp.hudElements[pp]))
-         },
-         jp = Tp.n.get(pp),
-         qp = op.filter((op => {
-           let {
-             id: gp
-           } = op;
-           return jp ? jp.has(gp) && !lp(gp) : gp === pp
-         })),
-         Cp = new Set;
-       for (const Tp of op) Tp.id === pp || null !== jp && void 0 !== jp && jp.has(Tp.id) || Cp.has(Tp.id) || lp(Tp.id) || ap.has(Tp.id) || qp.some((pp => {
- ... (7 more removed lines; see GitHub link above)
+       return DD === dD ? "program retry" : DD === xD ? "program link" : DD === zD ? "program link stall" : DD === jD ? "program link pending" : DD === tD ? "program preview link pending" : DD === uD || DD === pD || DD === eD || DD === yD ? `program ${JD} ${FD}` : "program"
+     }
+     const GD = 6,
+       BD = 7,
+       LD = {
+         1: "renderer",
+         2: "sky",
+         3: "meshes",
+         4: "terrain",
+         5: "scene warm stuck",
+         [GD]: "meshes pack retry recovered",
+         [BD]: "meshes pack retry failed"
+       };
+ 
+     function SD(DD, JD) {
+       return DD !== kD.n.RenderInternal ? null : JD === GD ? "recovered" : JD === BD ? "failed" : null
+ ... (214 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1417` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3144) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1417)

```diff
-   9364: (pp, op, gp) => {
+   41565: (DD, JD, FD) => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1419-L1420` → after: `L3146-L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3146-L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3146-L3147) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1419-L1420)

```diff
-       d: () => zp,
-       h: () => lp
+       c: () => qD,
+       f: () => bD
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1422-L1425` → after: `L3149-L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3149-L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3149-L3158) · [Before (L1422-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1422-L1425)

```diff
-     var Zp = gp(64);
-     const Tp = "data-tab-swipe-ignore",
-       zp = {
-         [Tp]: ""
+     var kD = FD(5571),
+       sD = FD(5573),
+       UD = FD(22),
+       xD = FD(6462),
+       dD = FD(905),
+       uD = FD(27);
+     FD(5555);
+     const pD = {
+         adreno_6: 1,
+         adreno_7: .1
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1427-L1431` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3160) · [Before (L1427-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1427-L1431)

```diff
-       Op = 60,
-       Dp = 2.5,
-       ap = 700,
-       Bp = 24,
-       Ip = `input, textarea, select, [contenteditable], [${Tp}]`;
+       zD = "lowFullModelDraw";
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1433-L1464` → after: `L3162-L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3162-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3162-L3366) · [Before (L1433-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1433-L1464)

```diff
-     function lp(pp, op, gp) {
-       const Tp = (0, Zp.useRef)(gp);
-       Tp.current = gp, (0, Zp.useEffect)((() => {
-         const gp = pp.current;
-         if (!op || null === gp) return;
-         let Zp = null;
-         const zp = pp => {
-             Zp = null;
-             const op = pp.touches[0];
-             1 !== pp.touches.length || !(pp.target instanceof Element) || op.clientX < Bp || op.clientX > window.innerWidth - Bp || null !== pp.target.closest(Ip) || (Zp = {
-               x: op.clientX,
-               y: op.clientY,
-               time: pp.timeStamp,
-               target: pp.target
-             })
-           },
- ... (16 more removed lines; see GitHub link above)
+     function jD() {
+       const DD = (0, dD.u)(),
+         JD = null === DD ? void 0 : pD[DD];
+       return void 0 !== JD && function() {
+         const DD = uD.h.getItem(zD);
+         if ("number" === typeof DD && DD >= 0 && DD < 1) return DD;
+         const JD = Math.random();
+         return uD.h.setItem(zD, JD), JD
+       }() >= JD
+     }
+     var tD = FD(7546),
+       eD = FD(41570),
+       yD = FD(41572),
+       hD = FD(9494);
+ 
+     function rD(DD, JD) {
+ ... (189 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1466-L1473` → after: `L3368-L3457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3368-L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3368-L3457) · [Before (L1466-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1466-L1473)

```diff
-         return gp.addEventListener("touchstart", zp, {
-           passive: !0
-         }), gp.addEventListener("touchend", lp, {
-           passive: !0
-         }), gp.addEventListener("touchcancel", bp, {
-           passive: !0
-         }), () => {
-           gp.removeEventListener("touchstart", zp), gp.removeEventListener("touchend", lp), gp.removeEventListener("touchcancel", bp)
+           UD.h.zj(ZD, kD, !0)
+         },
+         failInGame: (DD, JD) => {
+           JD && FD.e(321).then((() => FD(43968))).then((DD => {
+             let {
+               reportShaderPackFailedInGame: JD
+             } = DD;
+             JD()
+           })).catch((DD => {
+             sD("the shader pack's failure could not be reported", DD)
+           })), UD.h.zj(xD.g, DD)
+         },
+         warn: sD
+       })
+     }
+     async function TD() {
+ ... (74 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1475` → after: `L3459-L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3459-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3459-L3568) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1475)

```diff
-       }), [pp, op])
+       }
+     }
+     async function zD(DD) {
+       const JD = new AbortController,
+         FD = setTimeout((() => {
+           JD.abort(new DOMException(`${DD} took over ${xD} ms`, "TimeoutError"))
+         }), xD);
+       let kD;
+       try {
+         const FD = await fetch(DD, {
+           signal: JD.signal
+         });
+         if (!FD.ok) throw new dD(DD, FD.status);
+         kD = await FD.blob()
+       } finally {
+         clearTimeout(FD)
+ ... (94 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1477-L1549` → after: `L3570-L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3570-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3570-L3582) · [Before (L1477-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1477-L1549)

```diff
-   },
-   11594: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Tp,
-       f: () => Zp
-     });
-     const Zp = "controllerOpenKeyboard",
-       Tp = "controllerKeyboardVisible"
-   },
-   11725: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Up,
-       f: () => vp,
-       i: () => Vp,
-       j: () => dp,
-       n: () => Sp,
- ... (57 more removed lines; see GitHub link above)
+     const yD = [2e3, 1e4, 3e4, 6e4, 12e4];
+ 
+     function hD() {}
+     class rD {
+       constructor(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD,
+           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = DD, this.retryMs = JD, this.keepBelow = FD, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD,
+           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const kD = ++this.started,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1551` → after: `L3584-L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3584-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3584-L3585) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1551)

```diff
-             ...Cp
+             decode: FD.decode,
+             wholeAtlas: FD.wholeAtlas
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1553-L1571` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3587) · [Before (L1553-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1553-L1571)

```diff
-         null === Zp || Zp === gp ? delete Tp[pp] : Tp[pp] = Zp, Tp[pp] !== Cp[pp] && rp(Tp)
-       },
-       Vp = pp => {
-         if (void 0 !== Cp[pp]) {
-           const op = {
-             ...Cp
-           };
-           delete op[pp], rp(op)
-         }
-       },
-       vp = () => {
-         Object.keys(Cp).length > 0 && rp({})
-       },
-       Sp = () => (0, zp.h)(lp, Cp),
-       Rp = () => {
-         const {
- ... (3 more removed lines; see GitHub link above)
+         return this.loadAndHandOver(JD, sD, DD, (() => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1573-L1574` → after: `L3589-L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3589-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3589-L3600) · [Before (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1573-L1574)

```diff
-           return null !== (Zp = op[gp]) && void 0 !== Zp ? Zp : pp(gp)
-         }))), [pp, op])
+           return kD < this.landed || !1 === (null === (DD = FD.wanted) || void 0 === DD ? void 0 : DD.call(FD))
+         }), {
+           onTaken: (DD, FD) => {
+             this.landed = kD, this.current = {
+               mine: kD,
+               sources: JD,
+               load: sD,
+               ej: DD,
+               failed: FD
+             }
+           }
+         })
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1576-L1589` → after: `L3602-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3602-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3602-L3631) · [Before (L1576-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1576-L1589)

```diff
-   },
-   11722: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => zp,
-       f: () => Zp,
-       h: () => Tp
-     });
-     const Zp = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const Tp = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(pp) {
-           return !(pp - this.lastSendMs < 2e3) && (this.lastSendMs = pp, !0)
+       restore(DD) {
+         var JD;
+         const FD = this.current;
+         if (null === FD) return Promise.resolve(null);
+         if ((null === (JD = this.restoring) || void 0 === JD ? void 0 : JD.mine) === FD.mine) return this.restoring.done;
+         const kD = {
+           mine: FD.mine,
+           done: this.restoreLanded(FD, DD).finally((() => {
+             this.restoring === kD && (this.restoring = null)
+           }))
+         };
+         return this.restoring = kD, kD.done
+       }
+       async restoreLanded(DD, JD) {
+         const FD = () => this.landed !== DD.mine,
+           {
+ ... (14 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1591-L1592` → after: `L3633-L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3633-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3633-L3651) · [Before (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1591-L1592)

```diff
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
+       }
+       stopped() {
+         return !0 === this.core.isStopped
+       }
+       async loadAndHandOver(DD, JD, FD, kD) {
+         let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+         if (this.stopped()) return null;
+         const UD = this.core.terrainTextureNames();
+         var xD;
+         if (0 === UD.length) return null === (xD = sD.onTaken) || void 0 === xD || xD.call(sD, null, new Set), !0;
+         let dD, pD;
+         try {
+           dD = await DD(), pD = await eD(UD, dD, JD.decode)
+         } catch (rD) {
+           return kD() ? null : (FD({
+             name: null,
+ ... (3 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1594-L1600` → after: `L3653-L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3653-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3653-L3692) · [Before (L1594-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1594-L1600)

```diff
-       },
-       zp = (pp, op, gp) => {
-         if (!pp.startsWith("/")) return [];
-         const Zp = [];
-         for (let Tp = op.length - 1; Tp >= 0 && Zp.length < gp; Tp--) {
-           const gp = op[Tp].trim();
-           gp.startsWith(pp) && gp !== pp && !Zp.includes(gp) && Zp.push(gp)
+         if (kD() || this.stopped()) return null;
+         for (const uD of pD.failures) FD(uD);
+         const zD = sD.allOrNothingExcept;
+         if (void 0 !== zD && pD.failures.some((DD => {
+             let {
+               name: JD
+             } = DD;
+             return null === JD || !zD.has(JD)
+           })) || !0 === JD.wholeAtlas && pD.failures.some((DD => {
+             let {
+               name: JD
+             } = DD;
+             return null === JD || null !== uD(JD)
+           }))) return !1;
+         const {
+           handOver: jD
+ ... (24 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1605` → after: `L3698-L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3698-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3698-L3701) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1605)

```diff
-   11882: (pp, op, gp) => {
+   41618: (DD, JD, FD) => {
+     function kD(DD) {
+       return "fetch" === DD || "timeout" === DD || "integrity" === DD ? "download" : "browser"
+     }
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1607-L1608` → after: `L3703-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3703-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3703-L3710) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1607-L1608)

```diff
-       b: () => Dp,
-       c: () => ap
+       e: () => sD,
+       g: () => uD,
+       i: () => zD,
+       m: () => dD,
+       n: () => xD,
+       q: () => pD,
+       r: () => kD,
+       t: () => UD
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1610-L1657` → after: `L3712-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3712-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3712-L3738) · [Before (L1610-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1610-L1657)

```diff
-     var Zp = gp(18),
-       Tp = gp(1817),
-       zp = gp(106);
-     const Op = {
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
- ... (32 more removed lines; see GitHub link above)
+     const sD = "https://discord.gg/playbloxd";
+ 
+     function UD(DD, JD) {
+       return "download" === DD ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === DD || "noContext" === DD || "graphicsLost" === DD ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${DD}Title`,
+         help: `wasmUnsupported:${DD}Help${JD?"App":""}`,
+         helpValues: {},
+ ... (11 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1659` → after: `L3740-L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3740-L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3740-L3773) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1659)

```diff
-     };
+     }
+ 
+     function xD(DD, JD) {
+       return {
+         ...UD(DD, JD),
+         help: JD ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${DD}StillHelp`
+       }
+     }
+ 
+     function dD(DD) {
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${DD}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+ ... (18 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1662` → after: `L3776-L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3776-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3776-L3784) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1662)

```diff
-       return (0, zp.isMobile)() && "function" === typeof navigator.vibrate
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1664-L1666` → after: `L3786-L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3786-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3786-L3797) · [Before (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1664-L1666)

```diff
-     const ap = new class {
-       constructor(pp) {
-         this.deps = pp, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+ 
+     function zD(DD, JD, FD) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: FD ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: DD.reason
+         },
+         discordLink: null === DD.name,
+         confirm: JD ? "general:reconnect" : DD.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1668-L1683` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3799) · [Before (L1668-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1668-L1683)

```diff
-       play(pp, op) {
-         var gp;
-         if (!this.deps.enabled()) return;
-         const Zp = Op[pp],
-           Tp = null !== op && void 0 !== op ? op : Zp.pattern;
-         if (null === Tp) return void console.warn("No vibration pattern for", pp);
-         const zp = this.deps.now();
-         zp - this.lastAnyAt < 40 && Zp.priority < this.playingPriority || zp - (null !== (gp = this.lastAt.get(pp)) && void 0 !== gp ? gp : -1 / 0) < Zp.minGapMs || zp < this.playingUntil && Zp.priority < this.playingPriority || (this.lastAt.set(pp, zp), this.lastAnyAt = zp, this … [truncated]
-       }
-     }({
-       vibrate: pp => {
-         navigator.vibrate([...pp])
-       },
-       now: () => performance.now(),
-       enabled: () => Dp() && Zp.b.get("isTouchScreen") && Zp.b.get("clientEscMenuOptions").vibration && !(0, Tp.f)()
-     })
+     }
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1685` → after: `L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3801) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1685)

```diff
-   11791: (pp, op, gp) => {
+   41496: (DD, JD, FD) => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1693` → after: `L3816-L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3816-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3816-L3822) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1693)

```diff
-       Zp = performance.now()
+       if (null === dD) try {
+         DD = (0, kD.getBrowserName)(), JD = (0, kD.getBrowserVersion)(), FD = (0, kD.getOperatingSystem)(), sD = (0, kD.getOperatingSystemVersion)(), dD = `${DD.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===JD?"unknown":xD(JD)}-${FD}${void 0===sD?"":`_${xD(sD)}`}`
+       } catch (UD) {
+         console.warn("The user agent couldn't be read for its browser code", UD), dD = "unknown"
+       }
+       var DD, JD, FD, sD;
+       return dD
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1697` → after: `L3826-L3867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3826-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3826-L3867) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1697)

```diff
-       return Zp
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const JD = `WGPU-${uD()}`,
+         kD = (DD, kD) => {
+           const {
+             reason: xD,
+             message: dD
+           } = kD, uD = String(dD);
+           if ((0, sD.z)(xD, uD)) return;
+           const pD = {
+             pipeline: null !== DD && void 0 !== DD ? DD : "",
+             reason: String(xD),
+             browserMessage: uD
+           };
+           Promise.resolve().then((() => FD(41482))).then((DD => {
+             let {
+               reportCrash: FD
+ ... (26 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1700` → after: `L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3870) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1700)

```diff
-   11867: (pp, op, gp) => {
+   9494: (DD, JD, FD) => {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1702-L1705` → after: `L3872-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3872-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3872-L3875) · [Before (L1702-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1702-L1705)

```diff
-       e: () => Tp,
-       i: () => Op,
-       k: () => Dp,
-       n: () => ap
+       c: () => ZD,
+       d: () => VD,
+       f: () => ID,
+       j: () => qD
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1707-L1709` → after: `L3877-L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3877-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3877-L3894) · [Before (L1707-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1707-L1709)

```diff
-     var Zp = gp(20);
-     const Tp = "touchSprintChanged";
-     let zp = !0;
+     var kD = FD(5573);
+     const sD = 8,
+       UD = 3,
+       xD = 1,
+       dD = 2,
+       uD = 4,
+       pD = 8,
+       zD = 16,
+       jD = 32,
+       tD = 64,
+       eD = 128,
+       yD = 256,
+       hD = 512,
+       rD = 1024,
+       GD = 2048,
+       BD = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1711` → after: `L3896-L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3896-L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3896-L3899) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1711)

```diff
-     function Op() {
+     function fD(DD) {
+       if (!DD) return 0;
+       const JD = SD.indexOf(DD);
+       if (JD <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1716` → after: `L3904-L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3904-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3904-L3907) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1716)

```diff
-       pp !== zp && (zp = pp, Zp.e.Zl(Tp, pp))
+       if (0 === DD) return null;
+       const JD = SD[DD];
+       if (void 0 === JD) throw new Error(`${DD} is not a shader pack hook function id`);
+       return JD
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1719-L1720` → after: `L3910-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3910-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3910-L3915) · [Before (L1719-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1719-L1720)

```diff
-     function ap(pp, op) {
-       return null !== pp && null !== op && pp > op
+     function qD(DD) {
+       const JD = kD.d.length;
+       return {
+         strict: DD >= JD,
+         program: kD.d[DD % JD]
+       }
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1722-L1725` → after: `L3917-L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3917-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3917-L3919) · [Before (L1722-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1722-L1725)

```diff
-   },
-   11718: (pp, op, gp) => {
-     function Zp(pp, op) {
-       return !pp.hidden && (op || !pp.isRewardedAd)
+ 
+     function ID(DD) {
+       return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1729` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3923) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1729)

```diff
-       return "object" === typeof pp ? pp.option : pp
+       return "" === DD ? [] : DD.split(" ")
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1732-L1737` → after: `L3926-L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3926-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3926-L3948) · [Before (L1732-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1732-L1737)

```diff
-     function zp(pp, op) {
-       var gp;
-       if ("dropdown" === (null === (gp = pp.userInput) || void 0 === gp ? void 0 : gp.type) && "object" === typeof pp.userInput.dropdownOptions[0]) {
-         for (const gp of pp.userInput.dropdownOptions)
-           if (Tp(gp) === op) return "object" === typeof gp ? gp.cost : pp.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", pp, "input:", op)
+     function CD(DD) {
+       if (null === DD) return 0;
+       if (DD === kD.n) return yD;
+       if (DD === kD.j) return hD;
+       throw new Error(`"${DD}" is not what bloxdSky calls`)
+     }
+ 
+     function ZD(DD) {
+       const JD = {
+         variantFlags: new Uint16Array(sD),
+         hooks: new Uint8Array(sD * UD),
+         moduleCodes: Array(sD).fill(""),
+         reads: Array(2 * sD).fill("")
+       };
+       for (const FD of DD) {
+         const DD = ID(FD.key),
+ ... (7 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1739` → after: `L3950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3950) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1739)

```diff
-       return pp.cost
+       return JD
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1742-L1745` → after: `L3953-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3953-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3953-L3989) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1742-L1745)

```diff
-     function Op(pp, op, gp) {
-       var Zp;
-       const Tp = null !== (Zp = gp.excludedPlayers) && void 0 !== Zp ? Zp : [op];
-       return pp.filter((pp => !Tp.includes(pp)))
+     function VD(DD) {
+       const {
+         hooks: JD,
+         moduleCodes: FD,
+         reads: jD
+       } = DD;
+       return Array.from(DD.variantFlags, ((DD, tD) => {
+         const eD = tD * UD,
+           SD = FD[sD + tD];
+         return {
+           key: qD(tD),
+           hooks: {
+             vertex: nD(JD[eD]),
+             surface: nD(JD[eD + 1]),
+             light: nD(JD[eD + 2])
+           },
+ ... (21 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1748` → after: `L3994-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR3994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L3994-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L3994-L3998) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1748)

```diff
-       c: () => zp,
+       A: () => xD,
+       D: () => LD,
+       E: () => rD,
+       F: () => GD,
+       G: () => BD,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L1751-L1752` → after: `L4001-L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4001-L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/185.js#L4001-L4150) · [Before (L1751-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/185.js#L1751-L1752)

```diff
-       k: () => Zp
-     })
+       i: () => hD,
+       l: () => eD,
+       m: () => SD,
+       p: () => zD,
+       s: () => jD,
+       t: () => UD,
+       u: () => pD,
+       x: () => dD,
+       y: () => uD
+     });
+     const kD = 3,
+       sD = 0,
+       UD = 1,
+       xD = 2,
+       dD = {
+         uniform: 3,
+ ... (134 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L2)

```diff
- export const ids = [186, 279];
+ export const ids = [186];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   41048: (pp, op, gp) => {
+   9494: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L10-L23` → after: `L11-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L11-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L11-L91) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L10-L23)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(4400),
-       Op = gp(41060),
-       Dp = gp(41080),
-       ap = gp(1521),
-       Bp = gp(41056),
-       Ip = gp(41077),
-       lp = gp(1620);
- 
-     function bp(pp) {
-       let {
-         achievementKey: op,
-         unlockedAt: gp
+     var kD = FD(5573);
+     const sD = 8,
+       UD = 3,
+       xD = 1,
+       dD = 2,
+       uD = 4,
+       pD = 8,
+       zD = 16,
+       jD = 32,
+       tD = 64,
+       eD = 128,
+       yD = 256,
+       hD = 512,
+       rD = 1024,
+       GD = 2048,
+       BD = 16384,
+ ... (65 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L25-L128` → after: `L93-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L93-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L93-L123) · [Before (L25-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L25-L128)

```diff
-       const {
-         t: Zp,
-         selectedLanguage: Tp
-       } = (0, ap.D)(), Dp = (0, zp.o)(op), bp = Op.f.getDefinition(op);
-       if (!Dp || !bp) return null;
-       const jp = null === gp ? bp.title : `${bp.title}\n${Zp("achievements:unlockedOn",{date:(0,Ip.d)(Tp.code,gp)})}`;
-       return (0, lp.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: jp,
-         children: (0, lp.jsx)(Bp.b, {
-           scope: Dp.scope,
-           id: Dp.name,
-           locked: !1
-         })
-       })
-     }
- ... (88 more removed lines; see GitHub link above)
+       return Array.from(DD.variantFlags, ((DD, tD) => {
+         const eD = tD * UD,
+           SD = FD[sD + tD];
+         return {
+           key: qD(tD),
+           hooks: {
+             vertex: nD(JD[eD]),
+             surface: nD(JD[eD + 1]),
+             light: nD(JD[eD + 2])
+           },
+           moduleCode: FD[tD],
+           sceneDepth: 0 !== (DD & xD),
+           sunShadow: 0 !== (DD & uD),
+           airShadow: 0 !== (DD & pD),
+           movesVertices: 0 !== (DD & dD),
+           discards: 0 !== (DD & zD),
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L131-L356` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L126) · [Before (L131-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L131-L356)

```diff
-   54522: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       PlayerProfileAchievements: () => Rp,
-       default: () => Sp
-     });
-     gp(54530), gp(41039);
-     var Zp = gp(64),
-       Tp = gp(41099),
-       zp = gp(1521),
-       Op = gp(43423),
-       Dp = gp(43435),
-       ap = gp(43430),
-       Bp = (gp(54539), gp(1840)),
-       Ip = gp(43322),
-       lp = gp(43326),
-       bp = gp(1655),
- ... (210 more removed lines; see GitHub link above)
+   41572: (DD, JD, FD) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L358-L580` → after: `L128-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L128-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L128-L135) · [Before (L358-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L358-L580)

```diff
-       b: () => ap
-     });
-     var Zp = gp(1521),
-       Tp = gp(1954),
-       zp = gp(43348),
-       Op = gp(41077),
-       Dp = gp(1620);
- 
-     function ap(pp) {
-       let {
-         claim: op,
-         onClaim: gp
-       } = pp;
-       const {
-         t: ap,
-         selectedLanguage: Bp
- ... (207 more removed lines; see GitHub link above)
+       A: () => xD,
+       D: () => LD,
+       E: () => rD,
+       F: () => GD,
+       G: () => BD,
+       d: () => sD,
+       h: () => kD,
+       i: () => hD,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L583` → after: `L138-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L138-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L138-L143) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L583)

```diff
-       o: () => Bp
+       p: () => zD,
+       s: () => jD,
+       t: () => UD,
+       u: () => pD,
+       x: () => dD,
+       y: () => uD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L585-L614` → after: `L145-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L145-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L145-L219) · [Before (L585-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L585-L614)

```diff
-     var Zp = gp(64),
-       Tp = gp(79);
-     const zp = (0, Zp.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
-         }
-       }),
-       Op = (0, Zp.createContext)((() => {
-         console.warn("useMenuBarPlayer outside EverythingMenu")
-       })),
-       Dp = (0, Zp.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
- 
- ... (14 more removed lines; see GitHub link above)
+     const kD = 3,
+       sD = 0,
+       UD = 1,
+       xD = 2,
+       dD = {
+         uniform: 3,
+         Vt: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       uD = 10,
+       pD = {
+         uniform: 11,
+ ... (59 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L618-L622` → after: `L223-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L223-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L223-L242) · [Before (L618-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L618-L622)

```diff
-       (0, Zp.useLayoutEffect)((() => {
-         if (op) return pp((pp => pp + 1)), () => {
-           pp((pp => pp - 1))
-         }
-       }), [op, pp])
+       const FD = new DataView(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hD),
+         [kD, sD, UD, xD, dD, uD] = yD;
+       FD.setFloat32(kD.offset, JD.seconds, !0), FD.setUint32(sD.offset, JD.lit ? 1 : 0, !0);
+       for (let pD = 0; pD < 3; pD++) FD.setInt32(UD.offset + 4 * pD, JD.renderOffset[pD], !0), FD.setFloat32(xD.offset + 4 * pD, JD.sunDirection[pD], !0), FD.setFloat32(dD.offset + 4 * pD, JD.eyePosition[pD], !0), FD.setFloat32(uD.offset + 4 * pD, JD.shadowDirection[pD], !0)
+     }
+ 
+     function LD(DD) {
+       const JD = new Uint32Array(Math.max(1, DD.length));
+       return DD.forEach(((DD, FD) => {
+         let {
+           id: kD,
+           rotation: sD
+         } = DD;
+         JD[FD] = 65535 & kD | (3 & sD) << 16
+       })), JD
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L625-L627` → after: `L245-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L245-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L245-L278) · [Before (L625-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L625-L627)

```diff
-   37864: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => zp
+   55375: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       SHADER_PACK_BUILT_IN_PRESETS: () => sD.c,
+       SHADER_PACK_INPUTS_BINDING: () => xD.d,
+       SHADER_PACK_INPUTS_GROUP: () => xD.h,
+       SHADER_PACK_INPUTS_SIZE: () => xD.i,
+       SHADER_PACK_INPUTS_VAR: () => xD.l,
+       SHADER_PACK_MODES: () => xD.m,
+       SHADER_PACK_NOISE_BINDINGS: () => xD.p,
+       SHADER_PACK_NOISE_SIZE: () => xD.s,
+       SHADER_PACK_PROGRAMS: () => kD.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => xD.t,
+       SHADER_PACK_SKY_BINDINGS: () => xD.u,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => xD.x,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xD.y,
+       SHADER_PACK_TEXTURES_BINDING: () => xD.A,
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L629-L797` → after: `L280-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L280-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/186.js#L280-L284) · [Before (L629-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/186.js#L629-L797)

```diff
-     var Zp = gp(1875),
-       Tp = gp(1620);
- 
-     function zp(pp) {
-       let {
-         icon: op
-       } = pp;
-       return "string" === typeof op ? (0, Tp.jsx)(Zp.e, {
-         name: op
-       }) : (0, Tp.jsx)(op, {})
-     }
-   },
-   9364: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => zp,
-       h: () => lp
- ... (153 more removed lines; see GitHub link above)
+     var kD = FD(5573),
+       sD = FD(5571),
+       UD = FD(9494),
+       xD = FD(41572)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/187.js#L4-L64) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   9366: (pp, op, gp) => {
+   38105: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       compilePagePack: () => zD,
+       prefetchCompiler: () => uD,
+       reconcileHint: () => pD
+     });
+     var kD = FD(9478),
+       sD = FD(9517),
+       UD = FD(5606),
+       xD = FD(9502),
+       dD = FD(9509);
+ 
+     function uD() {
+       (0, kD.loadPageShaderPackCompiler)()
+     }
+     async function pD() {
+ ... (45 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/187.js#L66-L68) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/187.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => Tp
+       d: () => zD,
+       h: () => eD,
+       l: () => jD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L8` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/187.js#L70-L76) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/187.js#L8)

```diff
-     var Zp = gp(3415);
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L11` → after: `L79-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L79-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/187.js#L79-L169) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/187.js#L11)

```diff
-       return Zp.h.toBuffer(pp)
+       var JD;
+       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
+         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
+       return kD ? {
+         forWarnings: kD,
+         errors: FD,
+         warnings: []
+       } : {
+         forWarnings: kD,
+         errors: DD.errors,
+         warnings: FD
+       }
+     }
+ 
+     function jD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L8)

```diff
-   9399: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       BloxdDiscordSDK: () => ip,
-       DiscordLoginCancelledError: () => Cp,
-       discordPopupTimeoutMs: () => qp
+   43768: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => tD,
+       installListedShaderPack: () => jD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L10-L24` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/188.js#L9-L26) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/188.js#L10-L24)

```diff
-     var Zp = gp(762),
-       Tp = gp(430),
-       zp = gp(1446),
-       Op = gp(1467),
-       Dp = gp.n(Op),
-       ap = gp(1531),
-       Bp = gp(33),
-       Ip = gp(776),
-       lp = gp(2487),
-       bp = gp(1840),
-       jp = gp(1536);
-     const qp = 6e5;
-     class Cp extends Error {
-       constructor() {
-         super(...arguments), this.name = zp.discordLoginCancelledErrorName
+     var kD = FD(7637),
+       sD = FD(5586),
+       UD = FD(1455),
+       xD = FD(9478),
+       dD = FD(5579),
+       uD = FD(5576),
+       pD = FD(9517),
+       zD = FD(9502);
+     async function jD(DD) {
+       const JD = await (0, xD.loadPageShaderPackCompiler)();
+       if (null === JD) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FD = await tD(DD, JD);
+       return "failed" === FD.kind ? FD : await (0, pD.saveShaderPack)(FD.stored, JD) ? ((0, uD.c)(), FD) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L27-L37` → after: `L29-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L29-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/188.js#L29-L82) · [Before (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/188.js#L27-L37)

```diff
-     class ip {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const pp = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (op => {
-           var gp;
-           if (op.origin !== pp || "oauth_authentication_discord" !== (null === (gp = op.data) || void 0 === gp ? void 0 : gp.type)) return;
-           if ("string" !== typeof op.data.code || !op.data.code) return void this.failPopup(new Cp("Discord authentication was cancelled on Discord"));
-           const Zp = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === Zp || void 0 === Zp || Zp(op.data.code)
-         }))
+     async function tD(DD, JD) {
+       const FD = await async function(DD) {
+         let {
+           packId: JD,
+           sourceHash: FD
+         } = DD;
+         try {
+           const DD = await fetch(`${UD.clientSideServerUrls.s3Url}/${(0,kD.S)(JD,FD)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!DD.ok) return console.error(`Failed to download shader pack ${JD} (${DD.status})`), null;
+           const sD = await DD.json();
+           return "object" !== typeof sD || null === sD ? (console.error(`Shader pack ${JD}'s source isn't an object`), null) : sD
+         } catch (sD) {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L39-L139` → after: `L84-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L84-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/188.js#L84-L111) · [Before (L39-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/188.js#L39-L139)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
-       }
-       failPopup(pp) {
-         var op;
-         const gp = this.popupWindowPromiseReject;
-         null === (op = this.popupWindow) || void 0 === op || op.close(), this.resetPopupState(), null === gp || void 0 === gp || gp(pp)
-       }
-       openDiscordOAuthWindow() {
-         const pp = jp.e.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${pp}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((pp, op) => {
-           bp.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
- ... (85 more removed lines; see GitHub link above)
+     }
+   },
+   9502: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       h: () => eD,
+       l: () => jD
+     });
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L143-L144` → after: `L115-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L115-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/188.js#L115-L191) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/188.js#L143-L144)

```diff
-     function Up(pp) {
-       return pp instanceof Zp.b && 435 === pp.httpCode && !(0, lp.c)(pp)
+     function jD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
+       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
+     }
+     async function tD(DD, JD, FD, sD) {
+       if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
+       const UD = await
+       function(DD) {
+         return (0, dD.b)(DD, "validate the shader pack")
+       }(sD);
+       if (!UD) return null;
+       if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
+       const xD = await async function(DD) {
+         try {
+           return await DD.requestDevice()
+         } catch (JD) {
+ ... (61 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L7` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L23) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L7)

```diff
-   9408: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op,
-       f: () => Dp
+   9517: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       forgetOwnShaderPack: () => fD,
+       forgetShaderPackActiveHint: () => ED,
+       isOtherApiVersion: () => TD,
+       isShaderPackActive: () => VD,
+       loadOwnShaderPack: () => SD,
+       pageShaderPackValidationVersion: () => iD,
+       reconcileStoredShaderPackHint: () => KD,
+       removeShaderPack: () => CD,
+       removeShaderPackIf: () => ZD,
+       replaceShaderPack: () => qD,
+       restoreOwnShaderPack: () => LD,
+       saveShaderPack: () => GD,
+       saveShaderPackIfNone: () => nD,
+       shaderPackNeedsCheck: () => mD,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L11` → after: `L25-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/189.js#L25-L34) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/189.js#L9-L11)

```diff
-     var Zp = gp(106);
-     const Tp = "AW-16469618203",
-       zp = !(0, Zp.isMobileApp)();
+     var kD = FD(5586),
+       sD = FD(5579),
+       UD = FD(27),
+       xD = FD(5564),
+       dD = FD(1062),
+       uD = FD(5601),
+       pD = FD(5597),
+       zD = FD(5606);
+     const jD = "shaderPackOwn";
+     let tD = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L13-L14` → after: `L36-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L36-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/189.js#L36-L83) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/189.js#L13-L14)

```diff
-     function Op() {
-       zp && window.gtag("config", Tp)
+     function eD(DD, JD, FD) {
+       return {
+         manifest: DD.manifest,
+         files: (0, kD.B)(DD.files),
+         validation: JD,
+         ...FD && {
+           listing: FD
+         }
+       }
+     }
+ 
+     function yD(DD) {
+       return Object.keys(DD.files).map((JD => ({
+         path: JD,
+         source: DD.files[JD]
+       })))
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L18-L20` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/189.js#L87-L89) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/189.js#L18-L20)

```diff
-       zp && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Tp}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+       return rD((async () => {
+         await UD.d.removeItem(jD)
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L22-L51` → after: `L91-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L91-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/189.js#L91-L151) · [Before (L22-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/189.js#L22-L51)

```diff
-   },
-   9406: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       BloxdFirebaseSdk: () => jp
-     });
-     var Zp = gp(1235),
-       Tp = gp(5724),
-       zp = gp(9408),
-       Op = gp(120),
-       Dp = gp(106),
-       ap = gp(2287),
-       Bp = gp(2799);
-     const Ip = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
- ... (14 more removed lines; see GitHub link above)
+ 
+     function nD(DD, JD) {
+       return rD((async () => null === await (0, pD.i)(!0) && ID(DD, JD)))
+     }
+ 
+     function qD(DD, JD, FD) {
+       return rD((async () => JSON.stringify(await (0, pD.i)()) === JSON.stringify(DD) && (null === JD ? (await cD(), !0) : ID(JD, FD))))
+     }
+     async function ID(DD, JD) {
+       const FD = await UD.d.setItem(pD.e, DD);
+       return FD && YD(DD, JD), FD
+     }
+     async function cD() {
+       await UD.d.removeItem(pD.e), (0, dD.h)(null)
+     }
+ 
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L53-L180` → after: `L153-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L153-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/189.js#L153-L182) · [Before (L53-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/189.js#L53-L180)

```diff
-       static async setupInternal() {
-         const pp = await Promise.all([gp.e(325), gp.e(324)]).then((() => gp(42833))),
-           op = await Promise.all([gp.e(325), gp.e(326)]).then((() => gp(42857))),
-           qp = await Promise.all([gp.e(325), gp.e(327)]).then((() => gp(42859))),
-           Cp = pp.initializeApp({
-             ...Ip,
-             measurementId: Tp.bloxdGa4MeasurementId
-           });
-         (0, Tp.setUpGtag)(), window.gtag("config", Tp.bloxdGa4MeasurementId), (0, Tp.markBloxdGa4Configured)(), (0, zp.c)();
-         const ip = op.getAnalytics(Cp),
-           Up = {
-             portal: Op.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
-           };
-         op.setUserProperties(ip, Up);
-         const rp = qp.initializeAuth(Cp, {
- ... (112 more removed lines; see GitHub link above)
+     }
+ 
+     function TD(DD) {
+       return !(0, sD.g)(DD.manifest.apiVersion)
+     }
+ 
+     function iD(DD) {
+       return tD ??= DD.VY((0, zD.shaderPackTextures)()), tD
+     }
+ 
+     function mD(DD, JD) {
+       var FD;
+       return (null === (FD = DD.validation) || void 0 === FD ? void 0 : FD.headerVersion) !== iD(JD)
+     }
+ 
+     function KD(DD) {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L4)

```diff
-   9417: (pp, op, gp) => {
+   44731: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => Rp
+       ShaderPackCategory: () => TD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L8-L18` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L8-L32) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L8-L18)

```diff
-     var Zp = gp(9420),
-       Tp = gp(430),
-       zp = gp(776),
-       Op = gp(2348),
-       Dp = gp(1817),
-       ap = gp(18),
-       Bp = gp(1536),
-       Ip = gp(129),
-       lp = gp(1521),
-       bp = gp(1574),
-       jp = gp(3048);
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(9478),
+       uD = FD(987),
+       pD = FD(5576),
+       zD = FD(9517),
+       jD = FD(9502),
+       tD = FD(5597),
+       eD = FD(9509),
+       yD = FD(5601),
+       hD = FD(7630),
+       rD = FD(9526),
+       GD = FD(9546),
+       BD = FD(44740),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L20-L89` → after: `L34-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L34-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L34-L66) · [Before (L20-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L20-L89)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (54 more removed lines; see GitHub link above)
+       none: "settings.shader_pack_preset.none",
+       low: "settings.shader_pack_preset.low",
+       high: "settings.shader_pack_preset.high",
+       ultra: "settings.shader_pack_preset.ultra",
+       custom: "settings.shader_pack_preset.custom"
+     };
+ 
+     function bD(DD) {
+       return null !== DD && void 0 === DD.preset ? DD : null
+     }
+ 
+     function TD(DD) {
+       var JD;
+       let {
+         setApplySettingsCallback: FD
+       } = DD;
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L91-L102` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L68-L69) · [Before (L91-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L91-L102)

```diff
-     }
-     var Up = gp(235);
-     class rp {
-       constructor(pp, op, gp) {
-         this.fetchCount = pp, this.subscribeToCount = op, this.onChange = gp, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((pp => {
-           this.set(pp)
-         })).catch((pp => {
-           console.error("Failed to follow the Discord Activity's participants:", pp)
-         }));
+       async function kJ(DD, JD) {
+         PD(!0), wD(DD), DJ(null), (0, yD.noteShaderPackChosen)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L104-L105` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L71) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L104-L105)

```diff
-           const pp = await this.fetchCount();
-           null === this.count && (this.count = pp)
+           await JD()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L107` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L73-L75) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", pp)
+           console.error("Failed to change the shader pack", FD), DJ(TD("shaderPack:unexpectedError"))
+         } finally {
+           PD(!1), wD(null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L109-L150` → after: `L77-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L77-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L77-L112) · [Before (L109-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L109-L150)

```diff
-       }
-       getCount() {
-         return this.count
-       }
-       set(pp) {
-         pp !== this.count && (this.count = pp, this.onChange())
-       }
-     }
-     var dp = gp(2494);
-     class Vp {
-       constructor(pp) {
-         this.discordSdk = pp
-       }
-       async getSkus() {
-         const {
-           skus: pp
- ... (26 more removed lines; see GitHub link above)
+       }(0, kD.useEffect)((() => {
+         let DD = !1;
+         return async function() {
+           const JD = (0, xD.hasUsableWebGpuAdapter)(),
+             [FD, kD] = await Promise.all([(0, tD.i)(), (0, zD.loadOwnShaderPack)()]);
+           if (DD) return;
+           KD(FD), YD(kD), OD(!0), PD(!1);
+           const sD = null !== FD ? (0, dD.loadPageShaderPackCompiler)() : null,
+             UD = await JD;
+           if (DD) return;
+           RD(UD), UD || (0, CD.i)().then((JD => {
+             DD || gD(JD)
+           }));
+           const uD = await sD;
+           if (DD) return;
+           if (ND(uD), null === FD || null === uD) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L152-L389` → after: `L114-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L114-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/190.js#L114-L259) · [Before (L152-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/190.js#L152-L389)

```diff
-         return await (0, dp.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", op)), () => {
-           (0, dp.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", op)).catch((pp => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", pp)
-           }))
-         }
-       }
-     }
-     var vp = function(pp) {
-         return pp.APPLICATION_COMMANDS = "applications.commands", pp.IDENTIFY = "identify", pp.GUILDS = "guilds", pp.READ_DM_CHANNELS = "dm_channels.read", pp.WRITE_ACTIVITIES = "rpc.activities.write", pp
-       }(vp || {}),
-       Sp = function(pp) {
-         return pp[pp.PLAYING = 0] = "PLAYING", pp
-       }(Sp || {});
-     class Rp {
-       constructor(pp) {
-         this.discordSdk = pp, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new rp((async () => {
- ... (222 more removed lines; see GitHub link above)
+       return (0, ZD.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, ZD.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: TD("shaderPack:intro")
+         }), (0, ZD.jsx)(BD.e, {
+           value: sJ,
+           onChange: function(DD) {
+             const JD = (0, fD.g)(mD);
+             DD !== JD && ("custom" === DD && null === ED || (0, qD.reportAnalyticsClick)({
+               id: VD[DD],
+               value: JD
+             }), "custom" !== DD ? function(DD) {
+               kJ(DD, (async () => {
+                 let JD = MD,
+                   FD = null;
+ ... (130 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (133 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L4)

```diff
-   9420: (pp, op, gp) => {
+   12132: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L6-L32` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L6) · [Before (L6-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L6-L32)

```diff
-       d: () => cz,
-       f: () => oZ,
-       h: () => rO,
-       k: () => Kg
-     });
-     var Zp = {};
-     gp.r(Zp), gp.d(Zp, {
-       b: () => PZ,
-       g: () => YZ,
-       e: () => uZ,
-       k: () => LZ,
-       l: () => JZ,
-       p: () => bT,
-       v: () => XZ,
-       t: () => mZ,
-       w: () => CT,
- ... (11 more removed lines; see GitHub link above)
+       b: () => dD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L34` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L8-L11) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L34)

```diff
-     var Tp = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
+     var kD = FD(18),
+       sD = FD(1447),
+       UD = FD(9546),
+       xD = FD(1349);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L37` → after: `L14-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L14-L32) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L37)

```diff
-       return pp && pp.__esModule && Object.prototype.hasOwnProperty.call(pp, "default") ? pp.default : pp
+       let {
+         note: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, sD.I)(), {
+         clientEscMenuOptions: dD
+       } = (0, kD.p)(["clientEscMenuOptions"]);
+       return (0, xD.jsx)(UD.d, {
+         label: FD("touchSettings:actionButtons"),
+         checked: dD.touchActionButtons,
+         onClick: DD => {
+           kD.e.setClientEscMenuOptions({
+             touchActionButtons: DD
+           })
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L39-L57` → after: `L34-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L34-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L34-L62) · [Before (L39-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L39-L57)

```diff
-     var Op, Dp = {
-       exports: {}
-     };
-     var ap, Bp, Ip = (Op || (Op = 1, function(pp) {
-         var op = Object.prototype.hasOwnProperty,
-           gp = "~";
- 
-         function Zp() {}
- 
-         function Tp(pp, op, gp) {
-           this.Il = pp, this.context = op, this.once = gp || !1
-         }
- 
-         function zp(pp, op, Zp, zp, Op) {
-           if ("function" !== typeof Zp) throw new TypeError("The listener must be a function");
-           var Dp = new Tp(Zp, zp || pp, Op),
- ... (3 more removed lines; see GitHub link above)
+   },
+   12112: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => bD,
+       e: () => VD
+     });
+     FD(12116);
+     var kD = FD(1447),
+       sD = FD(66),
+       UD = FD(2686),
+       xD = FD(2688),
+       dD = FD(1319),
+       uD = FD.n(dD),
+       pD = FD(1530),
+       zD = FD(1862),
+       jD = FD(18),
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L59-L61` → after: `L64-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L64-L73) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L59-L61)

```diff
-         function Op(pp, op) {
-           0 === --pp._eventsCount ? pp._events = new Zp : delete pp._events[op]
-         }
+     function cD() {
+       return (0, ID.jsxs)(ID.Fragment, {
+         children: [(0, ID.jsx)(qD.b, {}), (0, ID.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, ID.jsx)(fD.c, {}), (0, ID.jsx)(SD.d, {}), (0, ID.jsx)(LD.b, {}), (0, ID.jsx)(nD.b, {})]
+         })]
+       })
+     }
+     var CD = FD(12257),
+       ZD = FD(6573);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L63-L123` → after: `L75-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L75-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L75-L101) · [Before (L63-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L63-L123)

```diff
-         function Dp() {
-           this._events = new Zp, this._eventsCount = 0
-         }
-         Object.create && (Zp.prototype = Object.create(null), (new Zp).__proto__ || (gp = !1)), Dp.prototype.eventNames = function() {
-           var pp, Zp, Tp = [];
-           if (0 === this._eventsCount) return Tp;
-           for (Zp in pp = this._events) op.call(pp, Zp) && Tp.push(gp ? Zp.slice(1) : Zp);
-           return Object.getOwnPropertySymbols ? Tp.concat(Object.getOwnPropertySymbols(pp)) : Tp
-         }, Dp.prototype.listeners = function(pp) {
-           var op = gp ? gp + pp : pp,
-             Zp = this._events[op];
-           if (!Zp) return [];
-           if (Zp.Il) return [Zp.Il];
-           for (var Tp = 0, zp = Zp.length, Op = new Array(zp); Tp < zp; Tp++) Op[Tp] = Zp[Tp].Il;
-           return Op
-         }, Dp.prototype.listenerCount = function(pp) {
- ... (45 more removed lines; see GitHub link above)
+     function VD() {
+       const {
+         t: DD
+       } = (0, kD.I)(), {
+         isTouchScreen: JD,
+         clientEscMenuOptions: FD,
+         gameState: xD
+       } = (0, jD.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dD = (0, hD.n)("ezBridging"), uD = (0, hD.n)("ezTowering"), pD = "inGame" !== xD || !0 === dD, rD = "inGame" !== xD || !0 === uD, [, GD] = (0, sD.useReducer)((DD => DD + 1), 0), LD = (0, BD.e)(), [SD, fD … [truncated]
+       return (0, ID.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [LD && (0, ID.jsxs)("div", {
+           className: "SettingBox SettingBoxWithButton",
+           children: [(0, ID.jsx)("div", {
+             children: DD("controller:settingsControlsNote")
+           }), (0, ID.jsx)(zD.X, {
+             onClick: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L125-L138` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L103-L112) · [Before (L125-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L125-L138)

```diff
-           return !0
-         }, Dp.prototype.on = function(pp, op, gp) {
-           return zp(this, pp, op, gp, !1)
-         }, Dp.prototype.once = function(pp, op, gp) {
-           return zp(this, pp, op, gp, !0)
-         }, Dp.prototype.removeListener = function(pp, op, Zp, Tp) {
-           var zp = gp ? gp + pp : pp;
-           if (!this._events[zp]) return this;
-           if (!op) return Op(this, zp), this;
-           var Dp = this._events[zp];
-           if (Dp.Il) Dp.Il !== op || Tp && !Dp.once || Zp && Dp.context !== Zp || Op(this, zp);
-           else {
-             for (var ap = 0, Bp = [], Ip = Dp.length; ap < Ip; ap++)(Dp[ap].Il !== op || Tp && !Dp[ap].once || Zp && Dp[ap].context !== Zp) && Bp.push(Dp[ap]);
-             Bp.length ? this._events[zp] = 1 === Bp.length ? Bp[0] : Bp : Op(this, zp)
+         }), JD && (0, ID.jsx)(cD, {}), "mouseOnly" !== (0, eD.b)() && (0, ID.jsx)(yD.f, {
+           name: DD("settingsMenu:touchscreenSensitivity"),
+           min: 1,
+           max: 900,
+           step: 1,
+           initValue: FD.touchscreenSensitivity,
+           onChange: DD => {
+             jD.e.setClientEscMenuOptions({
+               touchscreenSensitivity: DD
+             })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L140-L176` → after: `L114-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L114-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L114-L193) · [Before (L140-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L140-L176)

```diff
-           return this
-         }, Dp.prototype.el = function(pp) {
-           var op;
-           return pp ? (op = gp ? gp + pp : pp, this._events[op] && Op(this, op)) : (this._events = new Zp, this._eventsCount = 0), this
-         }, Dp.prototype.off = Dp.prototype.removeListener, Dp.prototype.addListener = Dp.prototype.on, Dp.prefixed = gp, Dp.EventEmitter = Dp, pp.exports = Dp
-       }(Dp)), Dp.exports),
-       lp = zp(Ip);
-     ! function(pp) {
-       pp.assertEqual = pp => pp, pp.assertIs = function(pp) {}, pp.assertNever = function(pp) {
-         throw new Error
-       }, pp.arrayToEnum = pp => {
-         const op = {};
-         for (const gp of pp) op[gp] = gp;
-         return op
-       }, pp.getValidEnumValues = op => {
-         const gp = pp.objectKeys(op).filter((pp => "number" !== typeof op[op[pp]])),
- ... (21 more removed lines; see GitHub link above)
+         }), !(0, tD.isMobile)() && (0, ID.jsx)(yD.f, {
+           name: DD("settingsMenu:mouseSensitivity"),
+           min: 1,
+           max: 200,
+           step: 1,
+           initValue: FD.mouseSensitivity,
+           onChange: DD => {
+             jD.e.setClientEscMenuOptions({
+               mouseSensitivity: DD
+             })
+           }
+         }), (0, ID.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [pD && (0, ID.jsx)(yD.d, {
+             label: DD("settingsMenu:ezBridging"),
+             checked: FD.ezBridging,
+ ... (64 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L178-L223` → after: `L195-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L195-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L195-L212) · [Before (L178-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L178-L223)

```diff
-     }(Bp || (Bp = {}));
-     const bp = ap.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
-       jp = pp => {
-         switch (typeof pp) {
-           case "undefined":
-             return bp.undefined;
-           case "string":
-             return bp.string;
-           case "number":
-             return isNaN(pp) ? bp.nan : bp.number;
-           case "boolean":
-             return bp.boolean;
-           case "function":
-             return bp.function;
-           case "bigint":
-             return bp.bigint;
- ... (30 more removed lines; see GitHub link above)
+     }
+ 
+     function bD(DD) {
+       let {
+         title: JD,
+         defaultOpen: FD,
+         children: kD
+       } = DD;
+       const [UD, xD] = (0, sD.useState)(FD);
+       return (0, ID.jsxs)("div", {
+         className: uD()("ControlsSection", {
+           Collapsed: !UD
+         }),
+         children: [(0, ID.jsxs)("div", {
+           className: "ControlsSectionHeader",
+           "data-pad-focusable": !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L225-L270` → after: `L214-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L214-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L214-L225) · [Before (L225-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L225-L270)

```diff
-           Zp = pp => {
-             for (const Tp of pp.issues)
-               if ("invalid_union" === Tp.code) Tp.unionErrors.map(Zp);
-               else if ("invalid_return_type" === Tp.code) Zp(Tp.returnTypeError);
-             else if ("invalid_arguments" === Tp.code) Zp(Tp.argumentsError);
-             else if (0 === Tp.path.length) gp._errors.push(op(Tp));
-             else {
-               let pp = gp,
-                 Zp = 0;
-               for (; Zp < Tp.path.length;) {
-                 const gp = Tp.path[Zp];
-                 Zp === Tp.path.length - 1 ? (pp[gp] = pp[gp] || {
-                   _errors: []
-                 }, pp[gp]._errors.push(op(Tp))) : pp[gp] = pp[gp] || {
-                   _errors: []
-                 }, pp = pp[gp], Zp++
- ... (30 more removed lines; see GitHub link above)
+           children: [(0, ID.jsx)("div", {
+             className: "ControlsSectionTitle",
+             children: JD
+           }), (0, ID.jsx)("div", {
+             className: "ControlsSectionChevron",
+             children: "\u25be"
+           })]
+         }), UD && (0, ID.jsx)("div", {
+           className: "ControlsSectionRows",
+           children: kD
+         })]
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L272-L329` → after: `L227-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L227-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L227-L408) · [Before (L272-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L272-L329)

```diff
-     Cp.create = pp => new Cp(pp);
-     const ip = (pp, op) => {
-       let gp;
-       switch (pp.code) {
-         case qp.invalid_type:
-           gp = pp.received === bp.undefined ? "Required" : `Expected ${pp.expected}, received ${pp.received}`;
-           break;
-         case qp.invalid_literal:
-           gp = `Invalid literal value, expected ${JSON.stringify(pp.expected,ap.jsonStringifyReplacer)}`;
-           break;
-         case qp.unrecognized_keys:
-           gp = `Unrecognized key(s) in object: ${ap.joinValues(pp.keys,", ")}`;
-           break;
-         case qp.invalid_union:
-           gp = "Invalid input";
-           break;
- ... (42 more removed lines; see GitHub link above)
+ 
+     function TD(DD) {
+       let {
+         noaAction: JD,
+         forceUpdate: FD,
+         clashesWith: dD,
+         showPadGlyph: jD
+       } = DD;
+       const {
+         t: tD
+       } = (0, kD.I)(), eD = (0, GD.c)(JD), [yD, hD] = (0, sD.useState)(!1), [BD, LD] = (0, sD.useState)("controls:clickToEnterNewBinding"), [SD, fD] = (0, sD.useState)(null), [nD, qD] = (0, sD.useState)(null), cD = (0, sD.useRef)(null);
+       (0, sD.useEffect)((() => {
+         yD && cD.current && cD.current.focus()
+       }), [yD]);
+       const CD = UD.t[JD].filter((DD => xD.i[DD]));
+       let ZD = null;
+ ... (166 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L338-L362` → after: `L413-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L413-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L413-L489) · [Before (L338-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L338-L362)

```diff
-         data: op,
-         path: gp,
-         errorMaps: Zp,
-         issueData: Tp
-       } = pp, zp = [...gp, ...Tp.path || []], Op = {
-         ...Tp,
-         path: zp
-       };
-       if (void 0 !== Tp.message) return {
-         ...Tp,
-         path: zp,
-         message: Tp.message
-       };
-       let Dp = "";
-       const ap = Zp.filter((pp => !!pp)).slice().reverse();
-       for (const Bp of ap) Dp = Bp(Op, {
- ... (9 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, UD.I)(), {
+         joystickMode: JD,
+         touchSpeedCurve: FD,
+         autorun: pD,
+         jumpLock: zD,
+         touchEdgeGuard: jD
+       } = (0, sD.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
+       return (0, dD.jsxs)(dD.Fragment, {
+         children: [(0, dD.jsx)(xD.e, {
+           label: DD("settingsMenu:joystick"),
+           options: kD.Bb.map((JD => ({
+             value: JD,
+             label: DD(uD[JD])
+           }))),
+           value: JD,
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L364-L372` → after: `L491-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L491-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L491-L510) · [Before (L364-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L364-L372)

```diff
-     function Vp(pp, op) {
-       const gp = rp(),
-         Zp = dp({
-           issueData: op,
-           data: pp.data,
-           path: pp.path,
-           errorMaps: [pp.common.contextualErrorMap, pp.schemaErrorMap, gp, gp === ip ? void 0 : ip].filter((pp => !!pp))
-         });
-       pp.common.issues.push(Zp)
+     function yD() {
+       const {
+         t: DD
+       } = (0, dD.I)(), JD = (0, UD.o)(), FD = xD.g.filter((DD => void 0 !== JD[DD])).length;
+       return (0, eD.jsx)("div", {
+         className: "ControlsContainer QuickChatPhrasesSection",
+         children: (0, eD.jsxs)(tD.c, {
+           title: DD("quickChat:settingsTitle"),
+           defaultOpen: !1,
+           children: [xD.g.map(((DD, FD) => (0, eD.jsx)(hD, {
+             phraseKey: DD,
+             number: FD + 1,
+             custom: JD[DD]
+           }, DD))), FD > 1 && (0, eD.jsx)(zD.S, {
+             className: "QuickChatPhrasesResetAll",
+             onClick: UD.g,
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L374-L392` → after: `L512-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L512-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L512-L526) · [Before (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L374-L392)

```diff
-     class vp {
-       constructor() {
-         this.value = "valid"
-       }
-       pM() {
-         "valid" === this.value && (this.value = "pM")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(pp, op) {
-         const gp = [];
-         for (const Zp of op) {
-           if ("aborted" === Zp.status) return Sp;
-           "pM" === Zp.status && pp.pM(), gp.push(Zp.value)
-         }
- ... (3 more removed lines; see GitHub link above)
+ 
+     function hD(DD) {
+       let {
+         phraseKey: JD,
+         number: FD,
+         custom: xD
+       } = DD;
+       const {
+         t: tD
+       } = (0, dD.I)(), yD = tD(JD), hD = null !== xD && void 0 !== xD ? xD : yD, rD = (0, sD.useRef)(null);
+       return (0, sD.useEffect)((() => {
+         const DD = rD.current;
+         return () => {
+           var FD;
+           DD && (null !== (FD = (0, UD.c)()[JD]) && void 0 !== FD ? FD : yD) === hD && (0, UD.m)(JD, DD.value, yD)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L394-L402` → after: `L528-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L528-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L528-L560) · [Before (L394-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L394-L402)

```diff
-       }
-       static async mergeObjectAsync(pp, op) {
-         const gp = [];
-         for (const Zp of op) {
-           const pp = await Zp.key,
-             op = await Zp.value;
-           gp.push({
-             key: pp,
-             value: op
+       }), [JD, yD, hD]), (0, eD.jsxs)(pD.e, {
+         level: 3,
+         surface: "panel",
+         className: "ControlRow QuickChatPhraseRow",
+         "data-replay-mask-input": !0,
+         children: [(0, eD.jsx)(jD.b, {
+           domRef: rD,
+           className: "QuickChatPhraseInput",
+           defaultValue: hD,
+           maxLength: kD.fd,
+           ariaLabel: tD("quickChat:phraseNumber", {
+             number: FD
+           }),
+           onEnter: () => {
+             var DD;
+             null === (DD = rD.current) || void 0 === DD || DD.blur()
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L404-L422` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L562-L563) · [Before (L404-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L404-L422)

```diff
-         }
-         return vp.mergeObjectSync(pp, gp)
-       }
-       static mergeObjectSync(pp, op) {
-         const gp = {};
-         for (const Zp of op) {
-           const {
-             key: op,
-             value: Tp
-           } = Zp;
-           if ("aborted" === op.status) return Sp;
-           if ("aborted" === Tp.status) return Sp;
-           "pM" === op.status && pp.pM(), "pM" === Tp.status && pp.pM(), "__proto__" === op.value || "undefined" === typeof Tp.value && !Zp.alwaysSet || (gp[op.value] = Tp.value)
-         }
-         return {
-           status: pp.value,
- ... (3 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L424-L438` → after: `L565-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L565-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L565-L572) · [Before (L424-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L424-L438)

```diff
-     const Sp = Object.freeze({
-         status: "aborted"
-       }),
-       Rp = pp => ({
-         status: "pM",
-         value: pp
-       }),
-       Fp = pp => ({
-         status: "valid",
-         value: pp
-       }),
-       Ap = pp => "aborted" === pp.status,
-       yp = pp => "pM" === pp.status,
-       sp = pp => "valid" === pp.status,
-       Jp = pp => "undefined" !== typeof Promise && pp instanceof Promise;
+   },
+   12248: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1349);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L440-L442` → after: `L574-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L574-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L574-L626) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L440-L442)

```diff
-     function Lp(pp, op, gp, Zp) {
-       if ("function" === typeof op ? pp !== op || !Zp : !op.has(pp)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return op.get(pp)
+     function xD(DD) {
+       let {
+         label: JD,
+         value: FD,
+         swatches: kD,
+         customLabel: xD,
+         onChange: dD
+       } = DD;
+       const uD = !kD.some((DD => DD.colour === FD));
+       return (0, UD.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, UD.jsx)("div", {
+           className: "SliderText",
+           children: JD
+         }), (0, UD.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (37 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L445-L447` → after: `L649-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L649-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L649-L693) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L445-L447)

```diff
-     function kp(pp, op, gp, Zp, Tp) {
-       if ("function" === typeof op ? pp !== op || !Tp : !op.has(pp)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return op.set(pp, gp), gp
+     function hD(DD) {
+       let {
+         label: JD,
+         onClick: FD,
+         checked: kD,
+         circleInfoText: sD,
+         className: dD,
+         disabled: uD,
+         note: zD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         "aria-disabled": uD || void 0,
+         "data-pad-focusable": !0,
+         className: pD()("SettingBox CheckboxContainer", {
+           [dD]: dD,
+           SettingBoxDisabled: uD
+ ... (29 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L449-L462` → after: `L695-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L695-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L695-L768) · [Before (L449-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L449-L462)

```diff
-     var Mp, np, Xp;
-     "function" === typeof SuppressedError && SuppressedError,
-       function(pp) {
-         pp.errToObj = pp => "string" === typeof pp ? {
-           message: pp
-         } : pp || {}, pp.toString = pp => "string" === typeof pp ? pp : null === pp || void 0 === pp ? void 0 : pp.message
-       }(Mp || (Mp = {}));
-     class mp {
-       constructor(pp, op, gp, Zp) {
-         this._cachedPath = [], this.parent = pp, this.data = op, this._path = gp, this._key = Zp
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
+ 
+     function rD(DD) {
+       let {
+         name: JD,
+         onChange: FD,
+         min: sD,
+         max: UD,
+         step: dD,
+         initValue: uD,
+         circleInfoText: zD,
+         format: jD,
+         formatLabel: tD = jD,
+         className: eD,
+         padStep: hD,
+         disabled: rD = !1,
+         selectableMax: GD,
+ ... (58 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L464-L478` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L770) · [Before (L464-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L464-L478)

```diff
-     const Wp = (pp, op) => {
-       if (sp(op)) return {
-         success: !0,
-         data: op.value
-       };
-       if (!pp.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
-           if (this._error) return this._error;
-           const op = new Cp(pp.common.issues);
-           return this._error = op, this._error
-         }
-       }
-     };
+     const GD = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L481-L486` → after: `L773-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L773-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L773-L794) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L481-L486)

```diff
-       if (!pp) return {};
-       const {
-         errorMap: op,
-         invalid_type_error: gp,
-         required_error: Zp,
-         description: Tp
+       var JD;
+       return (null !== (JD = String(DD).split(".")[1]) && void 0 !== JD ? JD : "").length
+     }
+ 
+     function LD(DD) {
+       let {
+         value: JD,
+         min: FD,
+         max: UD,
+         step: xD,
+         onChange: dD,
+         orientation: uD,
+         reverse: pD,
+         setIsChanging: zD,
+         tooltip: jD,
+         labels: hD,
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L488-L507` → after: `L796-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L796-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L796-L811) · [Before (L488-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L488-L507)

```diff
-       if (op && (gp || Zp)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (op) return {
-         errorMap: op,
-         description: Tp
-       };
-       return {
-         errorMap: (op, Tp) => {
-           var zp, Op;
-           const {
-             message: Dp
-           } = pp;
-           return "invalid_enum_value" === op.code ? {
-             message: null !== Dp && void 0 !== Dp ? Dp : Tp.defaultError
-           } : "undefined" === typeof Tp.data ? {
-             message: null !== (zp = null !== Dp && void 0 !== Dp ? Dp : Zp) && void 0 !== zp ? zp : Tp.defaultError
-           } : "invalid_type" !== op.code ? {
- ... (4 more removed lines; see GitHub link above)
+       const ID = (0, kD.useRef)(null),
+         cD = (0, kD.useRef)(null);
+       (0, kD.useLayoutEffect)((() => {
+         var DD, JD, FD;
+         const kD = null !== (DD = null === (JD = ID.current) || void 0 === JD ? void 0 : JD.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
+         null === kD || void 0 === kD || kD.setAttribute("data-pad-slider", ""), null === kD || void 0 === kD || kD.setAttribute("data-pad-focusable", ""), null === kD || void 0 === kD || null === (FD = kD.querySelector(".rangeslider__handle")) || void 0 === FD || FD.setAttribute( … [truncated]
+       }), []), (0, kD.useLayoutEffect)((() => {
+         var DD, JD;
+         qD ? null === (DD = cD.current) || void 0 === DD || DD.setAttribute("aria-disabled", "true") : null === (JD = cD.current) || void 0 === JD || JD.removeAttribute("aria-disabled")
+       }), [qD]);
+       const CD = Math.max(BD(xD), BD(FD)),
+         ZD = DD => {
+           if (DD >= UD) return UD;
+           if (DD <= FD) return FD;
+           const JD = Number((Math.round((DD - FD) / xD) * xD + FD).toFixed(CD));
+           return Math.min(UD, Math.max(FD, JD))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L509-L542` → after: `L813-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L813-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L813-L822) · [Before (L509-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L509-L542)

```diff
-         description: Tp
-       }
-     }
-     class Gp {
-       constructor(pp) {
-         this.spa = this.safeParseAsync, this._def = pp, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
-       }
-       get description() {
-         return this._def.description
-       }
-       _getType(pp) {
-         return jp(pp.data)
-       }
-       _getOrReturnCtx(pp, op) {
-         return op || {
-           common: pp.parent.common,
- ... (18 more removed lines; see GitHub link above)
+         VD = (0, kD.useRef)(fD);
+       VD.current = fD, (0, kD.useEffect)((() => {
+         const DD = ID.current;
+         if (!DD) return;
+         const JD = DD => {
+           var JD;
+           GD.has(DD.key) && (null === (JD = VD.current) || void 0 === JD || JD.call(VD))
+         };
+         return DD.addEventListener("keyup", JD), () => {
+           DD.removeEventListener("keyup", JD)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L544-L571` → after: `L824-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L824-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L824-L834) · [Before (L544-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L544-L571)

```diff
-       }
-       _parseSync(pp) {
-         const op = this._parse(pp);
-         if (Jp(op)) throw new Error("Synchronous parse encountered promise.");
-         return op
-       }
-       _parseAsync(pp) {
-         const op = this._parse(pp);
-         return Promise.resolve(op)
-       }
-       parse(pp, op) {
-         const gp = this.safeParse(pp, op);
-         if (gp.success) return gp.data;
-         throw gp.error
-       }
-       safeParse(pp, op) {
- ... (12 more removed lines; see GitHub link above)
+       }), []);
+       const bD = (0, kD.useRef)(null),
+         TD = (0, kD.useRef)((() => {}));
+       TD.current = () => {
+         null === zD || void 0 === zD || zD(!1), null === fD || void 0 === fD || fD()
+       }, (0, kD.useLayoutEffect)((() => {
+         const DD = bD.current,
+           JD = ID.current;
+         let FD = !1;
+         const kD = () => {
+             DD.state.active && DD.handleEnd()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L573-L596` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L836-L837) · [Before (L573-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L573-L596)

```diff
-           Tp = this._parseSync({
-             data: pp,
-             path: Zp.path,
-             parent: Zp
-           });
-         return Wp(Zp, Tp)
-       }
-       async parseAsync(pp, op) {
-         const gp = await this.safeParseAsync(pp, op);
-         if (gp.success) return gp.data;
-         throw gp.error
-       }
-       async safeParseAsync(pp, op) {
-         const gp = {
-             common: {
-               issues: [],
- ... (8 more removed lines; see GitHub link above)
+           sD = DD => {
+             FD = Array.from(DD.touches).some((DD => DD.target instanceof Node && JD.contains(DD.target))), "touchcancel" !== DD.type || FD || kD()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L598-L663` → after: `L839-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L839-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L839-L894) · [Before (L598-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L598-L663)

```diff
-           Zp = this._parse({
-             data: pp,
-             path: gp.path,
-             parent: gp
-           }),
-           Tp = await (Jp(Zp) ? Zp : Promise.resolve(Zp));
-         return Wp(gp, Tp)
-       }
-       refine(pp, op) {
-         const gp = pp => "string" === typeof op || "undefined" === typeof op ? {
-           message: op
-         } : "function" === typeof op ? op(pp) : op;
-         return this._refinement(((op, Zp) => {
-           const Tp = pp(op),
-             zp = () => Zp.addIssue({
-               code: qp.custom,
- ... (50 more removed lines; see GitHub link above)
+           UD = () => {
+             FD || document.hasFocus() || kD()
+           },
+           xD = DD => {
+             FD || DD.buttons !== 1 << [0, 2, 1][DD.button] || kD()
+           };
+         return JD.addEventListener("touchstart", sD, !0), JD.addEventListener("touchend", sD, !0), JD.addEventListener("touchcancel", sD, !0), window.addEventListener("blur", UD), document.addEventListener("mousedown", xD, !0), () => {
+           JD.removeEventListener("touchstart", sD, !0), JD.removeEventListener("touchend", sD, !0), JD.removeEventListener("touchcancel", sD, !0), window.removeEventListener("blur", UD), document.removeEventListener("mousedown", xD, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const iD = (0, kD.useRef)(!1);
+       return (0, tD.h)(cD, {
+         adjust: DD => {
+           if (qD) return;
+           const kD = null !== nD && void 0 !== nD ? nD : Math.max(xD, Math.round((UD - FD) / 20 / xD) * xD),
+             sD = ZD(JD + DD * kD * (pD ? -1 : 1));
+ ... (40 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L666-L708` → after: `L897-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L897-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L897-L908) · [Before (L666-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L666-L708)

```diff
-       }
-       default (pp) {
-         const op = "function" === typeof pp ? pp : () => pp;
-         return new Ho({
-           ...cp(this._def),
-           innerType: this,
-           defaultValue: op,
-           typeName: fo.ZodDefault
-         })
-       }
-       brand() {
-         return new Qo({
-           typeName: fo.ZodBranded,
-           type: this,
-           ...cp(this._def)
-         })
- ... (27 more removed lines; see GitHub link above)
+       })
+     }
+     async function SD() {
+       const DD = zD.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await DD.getResult() && (0, jD.reloadBloxd)()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L725-L726` → after: `L912-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L912-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L912-L933) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L725-L726)

```diff
-       let op = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
-       return pp.precision ? op = `${op}\\.\\d{${pp.precision}}` : null == pp.precision && (op = `${op}(\\.\\d+)?`), op
+       let {
+         label: JD,
+         options: FD,
+         value: kD,
+         onChange: sD,
+         circleInfoText: UD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, yD.jsxs)("div", {
+           className: "SliderText",
+           children: [JD, UD && (0, yD.jsx)(xD.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: UD
+           })]
+         }), (0, yD.jsx)(dD.c, {
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L729-L732` → after: `L950-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L950-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L950-L966) · [Before (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L729-L732)

```diff
-     function oo(pp) {
-       let op = `${Kp}T${po(pp)}`;
-       const gp = [];
-       return gp.push(pp.local ? "Z?" : "Z"), pp.offset && gp.push("([+-]\\d{2}:?\\d{2})"), op = `${op}(${gp.join("|")})`, new RegExp(`^${op}$`)
+     function tD() {
+       const {
+         t: DD
+       } = (0, UD.I)(), {
+         gameState: JD
+       } = (0, sD.p)(["gameState"]), FD = (0, xD.k)((0, pD.n)("runningSpeed"), (0, pD.n)("walkingSpeed")), tD = !(0, dD.p)((0, uD.d)().hudElements, "sprint");
+       return "inGame" !== JD || FD ? (0, jD.jsx)(zD.d, {
+         label: DD("touchSettings:sprintKey"),
+         checked: tD,
+         onClick: DD => {
+           (0, dD.O)("sprint", !DD), (0, kD.reportAnalyticsClick)({
+             id: "touch_settings.sprint_key",
+             value: DD ? "show" : "hide"
+           })
+         },
+         circleInfoText: DD("touchSettings:sprintKeyInfo")
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L735-L736` → after: `L979-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L979-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L979-L994) · [Before (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L735-L736)

```diff
-     function go(pp, op) {
-       return !("v4" !== op && op || !tp.test(pp)) || !("v6" !== op && op || !ep.test(pp))
+     function uD() {
+       const {
+         t: DD
+       } = (0, UD.I)(), {
+         clientEscMenuOptions: JD
+       } = (0, kD.p)(["clientEscMenuOptions"]);
+       return (0, sD.d)() ? (0, dD.jsx)(xD.d, {
+         label: DD("settingsMenu:vibration"),
+         checked: JD.vibration,
+         onClick: DD => {
+           kD.e.setClientEscMenuOptions({
+             vibration: DD
+           })
+         },
+         circleInfoText: DD("settingsMenu:vibrationInfo")
+       }) : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L738-L1056` → after: `L996-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L996-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L996-L1056) · [Before (L738-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L738-L1056)

```diff
-     class Zo extends Gp {
-       _parse(pp) {
-         this._def.coerce && (pp.data = String(pp.data));
-         if (this._getType(pp) !== bp.string) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.string,
-             received: op.parsedType
-           }), Sp
-         }
-         const op = new vp;
-         let gp;
-         for (const Tp of this._def.checks)
-           if ("min" === Tp.kind) pp.data.length < Tp.value && (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
-             code: qp.too_small,
- ... (303 more removed lines; see GitHub link above)
+   },
+   12172: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => oF,
+       b: () => vF
+     });
+     var kD = FD(66),
+       sD = FD(1902),
+       UD = FD(18),
+       xD = FD(1447),
+       dD = FD(1748),
+       uD = FD(9546),
+       pD = FD(12179),
+       zD = FD(1862),
+       jD = FD(1319),
+       tD = FD.n(jD),
+ ... (45 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1058-L1067` → after: `L1058-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1058-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1058-L1093) · [Before (L1058-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1058-L1067)

```diff
-       }
-       nonempty(pp) {
-         return this.min(1, Mp.errToObj(pp))
-       }
-       trim() {
-         return new Zo({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: "trim"
-           }]
+       })
+     }
+ 
+     function SD(DD) {
+       let {
+         id: JD,
+         elements: FD,
+         actionButtons: kD,
+         keyNames: sD,
+         className: UD,
+         keepPlace: dD,
+         onlyWhenMoved: uD,
+         locked: pD,
+         onReset: jD
+       } = DD;
+       const {
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1069-L1075` → after: `L1095-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1095-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1095-L1127) · [Before (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1069-L1075)

```diff
-       }
-       toLowerCase() {
-         return new Zo({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: "toLowerCase"
-           }]
+       })
+     }
+ 
+     function fD(DD) {
+       let {
+         id: JD,
+         actionButtons: FD,
+         keyNames: kD,
+         className: sD,
+         keepPlace: UD,
+         locked: dD,
+         lockable: uD,
+         onLocked: pD
+       } = DD;
+       const {
+         t: jD
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1077-L1083` → after: `L1129-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1129-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1129-L1159) · [Before (L1077-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1077-L1083)

```diff
-       }
-       toUpperCase() {
-         return new Zo({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: "toUpperCase"
-           }]
+       }) : (0, GD.jsx)(BD, {
+         className: sD,
+         keepPlace: UD
+       })
+     }
+ 
+     function nD(DD) {
+       let {
+         className: JD,
+         open: FD,
+         name: kD,
+         onToggle: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, xD.I)();
+ ... (15 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1085-L1137` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1161) · [Before (L1085-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1085-L1137)

```diff
-       }
-       get isDatetime() {
-         return !!this._def.checks.find((pp => "datetime" === pp.kind))
-       }
-       get isDate() {
-         return !!this._def.checks.find((pp => "date" === pp.kind))
-       }
-       get isTime() {
-         return !!this._def.checks.find((pp => "time" === pp.kind))
-       }
-       get isDuration() {
-         return !!this._def.checks.find((pp => "duration" === pp.kind))
-       }
-       get isEmail() {
-         return !!this._def.checks.find((pp => "email" === pp.kind))
-       }
- ... (37 more removed lines; see GitHub link above)
+       })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1148-L1152` → after: `L1166-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1166-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1166-L1205) · [Before (L1148-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1148-L1152)

```diff
-       return new Zo({
-         checks: [],
-         typeName: fo.ZodString,
-         coerce: null !== (op = null === pp || void 0 === pp ? void 0 : pp.coerce) && void 0 !== op && op,
-         ...cp(pp)
+       DD.contains(document.activeElement) && JD.focus({
+         preventScroll: !0
+       }), null === (FD = (0, eD.g)()) || void 0 === FD || FD.handOverPadFocus(DD, JD)
+     }
+ 
+     function ID(DD) {
+       const JD = DD.closest("[data-hud-row]"),
+         FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".HudElementRowName");
+       return !(!JD || !FD) && (qD(JD, FD), !0)
+     }
+     const cD = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";
+ 
+     function CD(DD, JD) {
+       return "joystick" === DD && !JD
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1325-L1329` → after: `L1208-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1208-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1208-L1223) · [Before (L1325-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1325-L1329)

```diff
-     zo.create = pp => new zo({
-       checks: [],
-       typeName: fo.ZodNumber,
-       coerce: (null === pp || void 0 === pp ? void 0 : pp.coerce) || !1,
-       ...cp(pp)
+     var VD = FD(84),
+       bD = FD(1536),
+       TD = FD(1530),
+       iD = FD(4812),
+       mD = FD(4150),
+       KD = FD(5516),
+       ED = FD(12192),
+       YD = FD(12201),
+       MD = FD(4252),
+       ND = FD(4261),
+       aD = FD(5913),
+       RD = FD(105),
+       HD = FD(424),
+       oD = FD(12208);
+     const gD = DD => ({
+       [hD.f]: DD
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1331-L1432` → after: `L1225-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1225-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1225-L1274) · [Before (L1331-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1331-L1432)

```diff
-     class Oo extends Gp {
-       constructor() {
-         super(...arguments), this.min = this.gte, this.max = this.lte
-       }
-       _parse(pp) {
-         this._def.coerce && (pp.data = BigInt(pp.data));
-         if (this._getType(pp) !== bp.bigint) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.bigint,
-             received: op.parsedType
-           }), Sp
-         }
-         let op;
-         const gp = new vp;
- ... (86 more removed lines; see GitHub link above)
+ 
+     function vD(DD) {
+       let {
+         id: JD,
+         slot: FD,
+         icon: sD,
+         label: UD,
+         hidden: xD,
+         className: dD,
+         face: uD
+       } = DD;
+       const pD = (0, kD.useRef)(null);
+       return (0, kD.useLayoutEffect)((() => {
+         uD && pD.current && (0, oD.k)(pD.current, uD)
+       }), [uD]), (0, GD.jsxs)("div", {
+         className: tD()("TouchKeyHit", `TouchSlot${FD}`, dD, {
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1434-L1439` → after: `L1276-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1276-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1276-L1312) · [Before (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1434-L1439)

```diff
-       }
-       multipleOf(pp, op) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: pp,
-           message: Mp.toString(op)
+       })
+     }
+     const lD = {
+       emotes: "face-smile",
+       perspective: "video",
+       scoreboard: "list",
+       tasks: "bars",
+       cosmetics: "shirt",
+       invite: "user-plus",
+       settings: "gear"
+     };
+ 
+     function OD(DD) {
+       let {
+         id: JD,
+         hidden: FD,
+ ... (21 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1441-L1451` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1314) · [Before (L1441-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1441-L1451)

```diff
-       }
-       get minValue() {
-         let pp = null;
-         for (const op of this._def.checks) "min" === op.kind && (null === pp || op.value > pp) && (pp = op.value);
-         return pp
-       }
-       get maxValue() {
-         let pp = null;
-         for (const op of this._def.checks) "max" === op.kind && (null === pp || op.value < pp) && (pp = op.value);
-         return pp
-       }
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1453-L1459` → after: `L1316-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1316-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1316-L1337) · [Before (L1453-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1453-L1459)

```diff
-     Oo.create = pp => {
-       var op;
-       return new Oo({
-         checks: [],
-         typeName: fo.ZodBigInt,
-         coerce: null !== (op = null === pp || void 0 === pp ? void 0 : pp.coerce) && void 0 !== op && op,
-         ...cp(pp)
+ 
+     function QD(DD) {
+       let {
+         portraitPhone: JD,
+         hidden: FD,
+         moved: kD
+       } = DD;
+       const sD = [...rD.A].reverse(),
+         UD = sD.filter((DD => FD.has(DD) && !kD.has(DD)));
+       return (0, GD.jsx)("div", {
+         className: tD()("TopRightIcons TouchInGame", {
+           Column: JD
+         }),
+         children: sD.map((DD => {
+           const JD = UD.indexOf(DD);
+           return (0, GD.jsx)(OD, {
+ ... (6 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1476-L1529` → after: `L1340-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1340-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1340-L1409) · [Before (L1476-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1476-L1529)

```diff
-     Do.create = pp => new Do({
-       typeName: fo.ZodBoolean,
-       coerce: (null === pp || void 0 === pp ? void 0 : pp.coerce) || !1,
-       ...cp(pp)
-     });
-     class ao extends Gp {
-       _parse(pp) {
-         this._def.coerce && (pp.data = new Date(pp.data));
-         if (this._getType(pp) !== bp.date) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.date,
-             received: op.parsedType
-           }), Sp
-         }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function XD(DD) {
+       let {
+         portraitPhone: JD,
+         row: FD,
+         hidden: sD,
+         moved: UD
+       } = DD;
+       const {
+         rowIcons: xD,
+         pinnedIcons: dD,
+         trayState: uD
+       } = FD, pD = JD ? (0, MD.K)(xD) : [], zD = xD.filter((DD => "settings" === DD)), jD = xD.filter((DD => "settings" !== DD && !pD.includes(DD))).reverse(), eD = pD.length > 0 && "gone" === uD, hD = [...zD, ...eD ? ["tray"] : [], ...jD].filter((DD => "tray" === DD || sD.has(DD … [truncated]
+         const JD = hD.indexOf(DD);
+         return JD < 0 ? void 0 : JD
+       }, BD = (DD, JD) => (0, GD.jsx)(OD, {
+ ... (54 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1531-L1536` → after: `L1411-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1411-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1411-L1458) · [Before (L1531-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1531-L1536)

```diff
-       }
-       max(pp, op) {
-         return this._addCheck({
-           kind: "max",
-           value: pp.getTime(),
-           message: Mp.toString(op)
+       })
+     }
+ 
+     function WD() {
+       return (0, GD.jsx)("div", {
+         className: "SocialBarContainer",
+         children: (0, GD.jsx)("div", {
+           className: "SocialBarOuter",
+           children: (0, GD.jsx)("div", {
+             className: "SocialBar",
+             children: (0, GD.jsx)("div", {
+               className: "CondensedSocialBarInner",
+               children: (0, GD.jsx)("div", {
+                 className: "CondensedSectionsContainer",
+                 children: (0, GD.jsxs)("div", {
+                   className: "CondensedSections",
+ ... (32 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1538-L1548` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1460) · [Before (L1538-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1538-L1548)

```diff
-       }
-       get minDate() {
-         let pp = null;
-         for (const op of this._def.checks) "min" === op.kind && (null === pp || op.value > pp) && (pp = op.value);
-         return null != pp ? new Date(pp) : null
-       }
-       get maxDate() {
-         let pp = null;
-         for (const op of this._def.checks) "max" === op.kind && (null === pp || op.value < pp) && (pp = op.value);
-         return null != pp ? new Date(pp) : null
-       }
+       })
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1550-L1567` → after: `L1462-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1462-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1462-L1525) · [Before (L1550-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1550-L1567)

```diff
-     ao.create = pp => new ao({
-       checks: [],
-       coerce: (null === pp || void 0 === pp ? void 0 : pp.coerce) || !1,
-       typeName: fo.ZodDate,
-       ...cp(pp)
-     });
-     class Bo extends Gp {
-       _parse(pp) {
-         if (this._getType(pp) !== bp.symbol) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.symbol,
-             received: op.parsedType
-           }), Sp
-         }
- ... (2 more removed lines; see GitHub link above)
+     const AD = [{
+       icon: "person-running",
+       labelKey: "hudLayout:previewEffectSpeed",
+       level: 2,
+       leftMs: 45e3
+     }, {
+       icon: "angles-up",
+       labelKey: "hudLayout:previewEffectJump",
+       level: 1,
+       leftMs: 9e4
+     }, {
+       icon: "paw",
+       labelKey: "hudLayout:previewEffectBunnyHop",
+       level: 3,
+       leftMs: null
+     }];
+ ... (48 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1569-L1583` → after: `L1527-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1527-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1527-L1531) · [Before (L1569-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1569-L1583)

```diff
-     Bo.create = pp => new Bo({
-       typeName: fo.ZodSymbol,
-       ...cp(pp)
-     });
-     class Io extends Gp {
-       _parse(pp) {
-         if (this._getType(pp) !== bp.undefined) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.undefined,
-             received: op.parsedType
-           }), Sp
-         }
-         return Fp(pp.data)
+ 
+     function JJ(DD, JD) {
+       return DD && {
+         ...DD,
+         trayState: (0, MD.O)(JD, (0, MD.K)(DD.rowIcons)).state
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1586-L1598` → after: `L1534-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1534-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1534-L1545) · [Before (L1586-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1586-L1598)

```diff
-     Io.create = pp => new Io({
-       typeName: fo.ZodUndefined,
-       ...cp(pp)
-     });
-     class bo extends Gp {
-       _parse(pp) {
-         if (this._getType(pp) !== bp.null) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.null,
-             received: op.parsedType
-           }), Sp
+     const FJ = {
+         J: "JumpKey",
+         C: "CrouchKey"
+       },
+       kJ = {
+         P: {
+           icon: "crosshairs",
+           labelKey: "touchKeys:scope"
+         },
+         X: {
+           icon: "feather-pointed",
+           labelKey: "touchKeys:fly"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1600-L1625` → after: `L1547-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1547-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1547-L1908) · [Before (L1600-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1600-L1625)

```diff
-         return Fp(pp.data)
-       }
-     }
-     bo.create = pp => new bo({
-       typeName: fo.ZodNull,
-       ...cp(pp)
-     });
-     class jo extends Gp {
-       constructor() {
-         super(...arguments), this._any = !0
-       }
-       _parse(pp) {
-         return Fp(pp.data)
-       }
-     }
-     jo.create = pp => new jo({
- ... (10 more removed lines; see GitHub link above)
+       },
+       sJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
+       UJ = {
+         0: "swords",
+         1: "hammer",
+         2: "cube",
+         3: "cubes",
+         5: "cookie"
+       };
+ 
+     function xJ(DD) {
+       let {
+         presence: JD,
+         portraitPhone: FD,
+         hidden: kD,
+         actionButtons: sD,
+ ... (346 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1627-L1639` → after: `L1910-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1910-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1910-L1915) · [Before (L1627-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1627-L1639)

```diff
-     qo.create = pp => new qo({
-       typeName: fo.ZodUnknown,
-       ...cp(pp)
-     });
-     class Co extends Gp {
-       _parse(pp) {
-         const op = this._getOrReturnCtx(pp);
-         return Vp(op, {
-           code: qp.invalid_type,
-           expected: bp.never,
-           received: op.parsedType
-         }), Sp
-       }
+ 
+     function dJ() {
+       const [DD, JD] = (0, kD.useState)({}), FD = (0, kD.useCallback)((DD => {
+         JD((JD => [...new Set([...Object.keys(JD), ...Object.keys(DD)])].every((FD => JD[FD] === DD[FD])) ? JD : DD))
+       }), []);
+       return [DD, FD]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1641-L1656` → after: `L1917-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1917-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L1917-L2006) · [Before (L1641-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1641-L1656)

```diff
-     Co.create = pp => new Co({
-       typeName: fo.ZodNever,
-       ...cp(pp)
-     });
-     class io extends Gp {
-       _parse(pp) {
-         if (this._getType(pp) !== bp.undefined) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.void,
-             received: op.parsedType
-           }), Sp
-         }
-         return Fp(pp.data)
-       }
+     const uJ = .05,
+       pJ = 2 * uJ;
+ 
+     function zJ(DD) {
+       var JD;
+       let {
+         selected: FD,
+         layout: kD,
+         actionButtons: sD,
+         keyNames: UD,
+         overlaps: dD,
+         scaleCaps: uD,
+         joystickFixed: pD,
+         onScale: jD,
+         onHidden: eD,
+         onReset: BD,
+ ... (74 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1658-L1712` → after: `L2008-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2008-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2008-L2035) · [Before (L1658-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1658-L1712)

```diff
-     io.create = pp => new io({
-       typeName: fo.ZodVoid,
-       ...cp(pp)
-     });
-     class Uo extends Gp {
-       _parse(pp) {
-         const {
-           ctx: op,
-           status: gp
-         } = this._processInputParams(pp), Zp = this._def;
-         if (op.parsedType !== bp.array) return Vp(op, {
-           code: qp.invalid_type,
-           expected: bp.array,
-           received: op.parsedType
-         }), Sp;
-         if (null !== Zp.exactLength) {
- ... (39 more removed lines; see GitHub link above)
+     var jJ = FD(1377),
+       tJ = FD(6658),
+       eJ = FD(6667);
+     const yJ = "HudPreviewDoc",
+       hJ = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       rJ = new Set([yJ, ...Object.values(hJ), ...Object.values(eJ.c)]),
+       GJ = new Set(rD.u.map(ND.C)),
+       BJ = new Set(ND.i),
+       LJ = 'style, link[rel="stylesheet"]';
+ 
+     function SJ(DD, JD, FD, kD) {
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1714-L1721` → after: `L2037-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2037-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2037-L2049) · [Before (L1714-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1714-L1721)

```diff
-         })
-       }
-       max(pp, op) {
-         return new Uo({
-           ...this._def,
-           maxLength: {
-             value: pp,
-             message: Mp.toString(op)
+         };
+       let uD = null;
+       const pD = () => {
+           uD !== (0 === UD.size) && (uD = 0 === UD.size, null === kD || void 0 === kD || kD(uD))
+         },
+         zD = DD => {
+           const JD = DD.cloneNode(!0);
+           if ("LINK" === JD.tagName) {
+             UD.add(JD);
+             const DD = () => {
+               UD.delete(JD), pD()
+             };
+             JD.addEventListener("load", DD), JD.addEventListener("error", DD), FD && JD.addEventListener("load", FD)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1723-L1730` → after: `L2051-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2051-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2051-L2064) · [Before (L1723-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1723-L1730)

```diff
-         })
-       }
-       length(pp, op) {
-         return new Uo({
-           ...this._def,
-           exactLength: {
-             value: pp,
-             message: Mp.toString(op)
+           return JD
+         },
+         jD = () => {
+           const kD = function(DD) {
+               const JD = [...DD.body.children].filter((DD => DD.matches(LJ)));
+               return [...DD.head.querySelectorAll(LJ), ...JD]
+             }(DD).filter(dD),
+             xD = new Set(kD);
+           for (const [DD, JD] of sD) xD.has(DD) || (JD.remove(), sD.delete(DD), UD.delete(JD));
+           let uD = null;
+           for (let DD = kD.length - 1; DD >= 0; DD--) {
+             const UD = kD[DD];
+             let xD = sD.get(UD);
+             xD ? "STYLE" === UD.tagName && xD.textContent !== UD.textContent && (xD.textContent = UD.textContent, null === FD || void 0 === FD || FD()) : (xD = zD(UD), sD.set(UD, xD), JD.head.insertBefore(xD, uD)), uD = xD
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1732-L1735` → after: `L2066-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2066-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2066-L2077) · [Before (L1732-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1732-L1735)

```diff
-         })
-       }
-       nonempty(pp) {
-         return this.min(1, pp)
+           pD()
+         };
+       jD();
+       const tD = new MutationObserver(jD);
+       return tD.observe(DD.head, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), tD.observe(DD.body, {
+         childList: !0
+       }), () => {
+         tD.disconnect()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1740-L1754` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2117) · [Before (L1740-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1740-L1754)

```diff
-       if (pp instanceof Vo) {
-         const op = {};
-         for (const gp in pp.shape) {
-           const Zp = pp.shape[gp];
-           op[gp] = wo.create(ro(Zp))
-         }
-         return new Vo({
-           ...pp._def,
-           shape: () => op
-         })
-       }
-       return pp instanceof Uo ? new Uo({
-         ...pp._def,
-         type: ro(pp.element)
-       }) : pp instanceof wo ? wo.create(ro(pp.unwrap())) : pp instanceof Po ? Po.create(ro(pp.unwrap())) : pp instanceof yo ? yo.create(pp.items.map((pp => ro(pp)))) : pp
+       return (0, ND.v)(cJ(), (0, ND.Z)(DD))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1756-L1775` → after: `L2119-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2119-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2119-L2129) · [Before (L1756-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1756-L1775)

```diff
-     Uo.create = (pp, op) => new Uo({
-       type: pp,
-       minLength: null,
-       maxLength: null,
-       exactLength: null,
-       typeName: fo.ZodArray,
-       ...cp(op)
-     });
-     class Vo extends Gp {
-       constructor() {
-         super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
-       }
-       _getCached() {
-         if (null !== this._cached) return this._cached;
-         const pp = this._def.shape(),
-           op = ap.objectKeys(pp);
- ... (4 more removed lines; see GitHub link above)
+ 
+     function ZJ(DD, JD, FD) {
+       const kD = DD.documentElement.style,
+         sD = (0, ND.Q)(JD),
+         UD = kD.getPropertyValue(sD);
+       try {
+         return FD((DD => {
+           kD.setProperty(sD, String(DD))
+         }))
+       } finally {
+         "" === UD ? kD.removeProperty(sD) : kD.setProperty(sD, UD)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1777-L1795` → after: `L2131-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2131-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2131-L2187) · [Before (L1777-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1777-L1795)

```diff
-       _parse(pp) {
-         if (this._getType(pp) !== bp.object) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             code: qp.invalid_type,
-             expected: bp.object,
-             received: op.parsedType
-           }), Sp
-         }
-         const {
-           status: op,
-           ctx: gp
-         } = this._processInputParams(pp), {
-           shape: Zp,
-           keys: Tp
-         } = this._getCached(), zp = [];
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function VJ(DD, JD) {
+       const [FD, kD] = ZJ(DD, "hotbar", (JD => {
+         const FD = FD => {
+           var kD, sD;
+           return JD((0, ND.A)(FD, (0, ND.ab)())), null !== (kD = null === (sD = DD.querySelector(".HotBarGameItemsContainer")) || void 0 === sD ? void 0 : sD.getBoundingClientRect().width) && void 0 !== kD ? kD : 0
+         };
+         return [FD(1), FD(rD.h)]
+       }));
+       return FD <= 0 ? rD.h : Math.min(rD.h, Math.max(1, Math.floor(kD / FD / JD + 1e-6) * JD))
+     }
+     const bJ = 3,
+       TJ = .5,
+       iJ = DD => DD.right - DD.left;
+     const mJ = (DD, JD) => Math.abs((0, ED.c)(DD).x - (0, ED.c)(JD).x) + Math.abs((0, ED.c)(DD).y - (0, ED.c)(JD).y) + Math.abs(iJ(DD) - iJ(JD));
+ ... (41 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1798-L1806` → after: `L2190-L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2190-L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2190-L2192) · [Before (L1798-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1798-L1806)

```diff
-             op = gp.data[Dp];
-           Op.push({
-             key: {
-               status: "valid",
-               value: Dp
-             },
-             value: pp._parse(new mp(gp, op, gp.path, Dp)),
-             alwaysSet: Dp in gp.data
-           })
+             UD = BD[JD],
+             xD = sD && UD ? EJ((0, rD.w)(nD, FD, JD), sD, UD, kD) : null;
+           xD ? DD.set(JD, xD) : fD.delete(JD)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1808-L1838` → after: `L2194-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2194-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2194-L2202) · [Before (L1808-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1808-L1838)

```diff
-         if (this._def.catchall instanceof Co) {
-           const pp = this._def.unknownKeys;
-           if ("passthrough" === pp)
-             for (const op of zp) Op.push({
-               key: {
-                 status: "valid",
-                 value: op
-               },
-               value: {
-                 status: "valid",
-                 value: gp.data[op]
-               }
-             });
-           else if ("strict" === pp) zp.length > 0 && (Vp(gp, {
-             code: qp.unrecognized_keys,
-             keys: zp
- ... (15 more removed lines; see GitHub link above)
+         if (0 === DD.size) break;
+         let sD = nD;
+         for (const [JD, kD] of DD) sD = (0, rD.hb)(sD, FD, JD, kD);
+         const UD = null === (qD = tD(sD)) || void 0 === qD ? void 0 : qD.boxes;
+         if (!UD) return JD;
+         let xD = nD;
+         for (const [JD, kD] of DD) {
+           const DD = UD[JD];
+           DD && mJ(GD[JD], DD) < mJ(GD[JD], BD[JD]) - TJ ? xD = (0, rD.hb)(xD, FD, JD, kD) : fD.delete(JD)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1840-L1963` → after: `L2204-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2204-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2204-L2209) · [Before (L1840-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1840-L1963)

```diff
-         return gp.common.async ? Promise.resolve().then((async () => {
-           const pp = [];
-           for (const op of Op) {
-             const gp = await op.key,
-               Zp = await op.value;
-             pp.push({
-               key: gp,
-               value: Zp,
-               alwaysSet: op.alwaysSet
-             })
-           }
-           return pp
-         })).then((pp => vp.mergeObjectSync(op, pp))) : vp.mergeObjectSync(op, Op)
-       }
-       get shape() {
-         return this._def.shape()
- ... (108 more removed lines; see GitHub link above)
+         if (xD === nD) break;
+         const dD = [...DD.keys()].every((DD => fD.has(DD)));
+         nD = dD ? sD : xD;
+         const uD = dD ? UD : null === (ID = tD(nD)) || void 0 === ID ? void 0 : ID.boxes;
+         if (!uD) return JD;
+         BD = uD
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1966-L1998` → after: `L2213-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2213-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2213-L2268) · [Before (L1966-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L1966-L1998)

```diff
-     Vo.create = (pp, op) => new Vo({
-       shape: () => pp,
-       unknownKeys: "strip",
-       catchall: Co.create(),
-       typeName: fo.ZodObject,
-       ...cp(op)
-     }), Vo.strictCreate = (pp, op) => new Vo({
-       shape: () => pp,
-       unknownKeys: "strict",
-       catchall: Co.create(),
-       typeName: fo.ZodObject,
-       ...cp(op)
-     }), Vo.lazycreate = (pp, op) => new Vo({
-       shape: pp,
-       unknownKeys: "strip",
-       catchall: Co.create(),
- ... (17 more removed lines; see GitHub link above)
+ 
+     function EJ(DD, JD, FD, kD) {
+       let [sD, UD, xD] = DD;
+       const dD = {};
+       iJ(FD) > 0 && Math.abs(iJ(JD) - iJ(FD)) > TJ && (dD.scale = Math.max(rD.i, Math.min(rD.h, xD * iJ(JD) / iJ(FD))));
+       const uD = (0, ED.c)(JD).x - (0, ED.c)(FD).x,
+         pD = (0, ED.c)(JD).y - (0, ED.c)(FD).y;
+       return (Math.abs(uD) > TJ || Math.abs(pD) > TJ) && (dD.dx = sD + uD / kD.width, dD.dy = UD + pD / kD.height), void 0 === dD.scale && void 0 === dD.dx ? null : dD
+     }
+     const YJ = 40,
+       MJ = 5,
+       NJ = 6,
+       aJ = YJ / 2,
+       RJ = 8;
+     let HJ = 0;
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2000-L2005` → after: `L2270-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2270-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2270-L2279) · [Before (L2000-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2000-L2005)

```diff
-             result: await pp._parseAsync({
-               data: op.data,
-               path: op.path,
-               parent: gp
-             }),
-             ctx: gp
+             skew: {
+               x: kD.x - FD.x - sD,
+               y: kD.y - FD.y - UD
+             },
+             box: {
+               left: FD.x - xD / 2,
+               top: FD.y - dD / 2,
+               right: FD.x + xD / 2,
+               bottom: FD.y + dD / 2
+             }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2007-L2026` → after: `L2281-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2281-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2281-L2385) · [Before (L2007-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2007-L2026)

```diff
-         }))).then((function(pp) {
-           for (const op of pp)
-             if ("valid" === op.result.status) return op.result;
-           for (const Zp of pp)
-             if ("pM" === Zp.result.status) return op.common.issues.push(...Zp.ctx.common.issues), Zp.result;
-           const gp = pp.map((pp => new Cp(pp.ctx.common.issues)));
-           return Vp(op, {
-             code: qp.invalid_union,
-             unionErrors: gp
-           }), Sp
-         }));
-         {
-           let pp;
-           const Zp = [];
-           for (const zp of gp) {
-             const gp = {
- ... (4 more removed lines; see GitHub link above)
+         },
+         ID = (DD, FD) => {
+           var kD;
+           const xD = fD.current;
+           if (!xD || xD.pointerId !== DD.pointerId) return;
+           fD.current = null, null === (kD = UD.current) || void 0 === kD || kD.classList.remove("Shown", "Snapped");
+           const dD = sD.current;
+           if (dD && null !== xD.ringStyle && dD.setAttribute("style", xD.ringStyle), FD && xD.moved) {
+             const DD = gJ(xD.to) ? null : uD(xD.id),
+               JD = DD ? (0, ED.D)(DD, (0, ED.B)(zD.width, zD.height, yD)) : {
+                 x: 0,
+                 y: 0
+               },
+               FD = {
+                 dx: xD.to.dx + JD.x / zD.width,
+                 dy: xD.to.dy + JD.y / zD.height
+ ... (89 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2028` → after: `L2387-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2387-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2387-L2408) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2028)

```diff
-                 parent: null
+                 sD = (0, ED.c)(FD.origin);
+               FD.home = {
+                 centre: DD ? (0, ED.c)(DD) : {
+                   x: sD.x - FD.from.dx * zD.width,
+                   y: sD.y - FD.from.dy * zD.height
+                 },
+                 anchor: kD
+               }
+             }
+             const BD = FD.home;
+             let LD = !1;
+             const SD = DD => {
+                 LD = !1;
+                 let sD = (0, ED.m)(DD.box, kD / pD, dD / pD, hD);
+                 const UD = zD.width / 2;
+                 if (xD && Math.abs((0, ED.c)(FD.origin).x + sD.x - UD) <= RJ / pD) {
+ ... (6 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2030-L2039` → after: `L2410-L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2410-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2410-L2438) · [Before (L2030-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2030-L2039)

```diff
-               Tp = zp._parseSync({
-                 data: op.data,
-                 path: op.path,
-                 parent: gp
-               });
-             if ("valid" === Tp.status) return Tp;
-             "pM" !== Tp.status || pp || (pp = {
-               result: Tp,
-               ctx: gp
-             }), gp.common.issues.length && Zp.push(gp.common.issues)
+               nD = (0, ED.m)(BD.anchor.box, kD / pD, dD / pD, hD),
+               ID = UD.current,
+               cD = (0, ED.c)(FD.origin),
+               CD = ((0, rD.H)(FD.id) ? aJ : NJ) / pD;
+             if (Math.abs(cD.x + nD.x - BD.centre.x) <= CD && Math.abs(cD.y + nD.y - BD.centre.y) <= CD) FD.to = {
+               dx: 0,
+               dy: 0
+             }, FD.anchor = BD.anchor, LD = xD && Math.abs(BD.centre.x - zD.width / 2) < 1, JD(FD.id, FD.to);
+             else if (FD.away) SD(FD.away);
+             else {
+               var ZD;
+               SD(BD.anchor), FD.away = null !== (ZD = qD(FD, uD(FD.id))) && void 0 !== ZD ? ZD : BD.anchor, SD(FD.away)
+             }
+             null === ID || void 0 === ID || ID.classList.add("Shown"), null === ID || void 0 === ID || ID.classList.toggle("Snapped", LD), (DD => {
+               const JD = sD.current;
+               if (JD) {
+ ... (13 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2053-L2090` → after: `L2443-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2443-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2443-L2473) · [Before (L2053-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2053-L2090)

```diff
-     vo.create = (pp, op) => new vo({
-       options: pp,
-       typeName: fo.ZodUnion,
-       ...cp(op)
-     });
-     const So = pp => pp instanceof Mo ? So(pp.schema) : pp instanceof Go ? So(pp.innerType()) : pp instanceof no ? [pp.value] : pp instanceof mo ? pp.options : pp instanceof Wo ? ap.objectValues(pp.enum) : pp instanceof Ho ? So(pp._def.innerType) : pp instanceof Io ? [void 0] : p … [truncated]
-     class Ro extends Gp {
-       _parse(pp) {
-         const {
-           ctx: op
-         } = this._processInputParams(pp);
-         if (op.parsedType !== bp.object) return Vp(op, {
-           code: qp.invalid_type,
-           expected: bp.object,
-           received: op.parsedType
-         }), Sp;
- ... (22 more removed lines; see GitHub link above)
+     var OJ = FD(9577),
+       QJ = FD(12212),
+       XJ = FD(12233),
+       wJ = FD(12241);
+     const WJ = "<!DOCTYPE html><html><head></head><body></body></html>";
+ 
+     function AJ(DD, JD) {
+       return Object.keys(DD).filter((DD => DD !== JD)).map((JD => DD[JD]))
+     }
+ 
+     function DF(DD) {
+       return DD.map((DD => {
+         let {
+           id: JD,
+           box: FD
+         } = DD;
+ ... (15 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2092-L2093` → after: `L2475-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2475-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2475-L2490) · [Before (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2092-L2093)

```diff
-       get optionsMap() {
-         return this._def.optionsMap
+       const kD = DD => (0, ED.G)(JD.filter((JD => {
+           let {
+             id: FD
+           } = JD;
+           return DD(FD)
+         })).map((DD => {
+           let {
+             box: JD
+           } = DD;
+           return JD
+         }))),
+         sD = {};
+       for (const dD of new Set(JD.map((DD => DD.id)))) sD[dD] = kD((DD => DD === dD));
+       for (const [dD, uD] of hD.s) {
+         const DD = kD((DD => uD.has(DD)));
+         DD && (sD[dD] = DD)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2095-L2111` → after: `L2492-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2492-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2492-L2497) · [Before (L2095-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2095-L2111)

```diff
-       static create(pp, op, gp) {
-         const Zp = new Map;
-         for (const Tp of op) {
-           const op = So(Tp.shape[pp]);
-           if (!op.length) throw new Error(`A discriminator value for key \`${pp}\` could not be extracted from all schema options`);
-           for (const gp of op) {
-             if (Zp.has(gp)) throw new Error(`Discriminator property ${String(pp)} has duplicate value ${String(gp)}`);
-             Zp.set(gp, Tp)
-           }
-         }
-         return new Ro({
-           typeName: fo.ZodDiscriminatedUnion,
-           discriminator: pp,
-           options: op,
-           optionsMap: Zp,
-           ...cp(gp)
- ... (1 more removed lines; see GitHub link above)
+       const UD = DD.querySelector(".TouchInventoryKeys"),
+         xD = UD ? (0, ED.f)(UD.getBoundingClientRect()) : null;
+       return {
+         boxes: sD,
+         pieces: JD,
+         pairHome: xD
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2116-L2149` → after: `L2544-L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2544-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2544-L2570) · [Before (L2116-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2116-L2149)

```diff
-       const gp = jp(pp),
-         Zp = jp(op);
-       if (pp === op) return {
-         valid: !0,
-         data: pp
-       };
-       if (gp === bp.object && Zp === bp.object) {
-         const gp = ap.objectKeys(op),
-           Zp = ap.objectKeys(pp).filter((pp => -1 !== gp.indexOf(pp))),
-           Tp = {
-             ...pp,
-             ...op
-           };
-         for (const zp of Zp) {
-           const gp = Fo(pp[zp], op[zp]);
-           if (!gp.valid) return {
- ... (18 more removed lines; see GitHub link above)
+       let {
+         layout: FD,
+         orientation: sD,
+         viewport: UD,
+         replicaKey: xD,
+         joystickFixed: dD,
+         busy: uD
+       } = JD;
+       const [pD, zD] = (0, kD.useState)(null), [jD, tD] = (0, kD.useState)({
+         boxes: {},
+         pieces: []
+       }), [eD, yD] = (0, kD.useState)({
+         top: 0,
+         right: 0,
+         bottom: 0,
+         left: 0
+ ... (11 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2151` → after: `L2572-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2572-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2572-L2574) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2151)

```diff
-           gp.push(Tp.data)
+           return DD.addEventListener("load", FD), DD.srcdoc = WJ, () => {
+             DD.removeEventListener("load", FD)
+           }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2153-L2155` → after: `L2576-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2576-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2576-L2612) · [Before (L2153-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2153-L2155)

```diff
-         return {
-           valid: !0,
-           data: gp
+         return JD(FD), () => {}
+       }(DD.current, zD)), [DD]);
+       const ID = (0, kD.useCallback)((() => {
+           pD && ((0, MD.G)(pD), tD(JF(pD)), yD(function(DD, JD) {
+             const FD = CJ(DD),
+               [kD, sD, UD, xD] = JD ? (0, ND.w)(JD, window.innerWidth, window.innerHeight, FD) : FD;
+             return {
+               top: kD,
+               right: sD,
+               bottom: UD,
+               left: xD
+             }
+           }(pD, qD)))
+         }), [pD, qD]),
+         cD = (0, kD.useCallback)((() => {
+           pD && GD(kF(pD))
+ ... (21 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2157-L2162` → after: `L2614-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2614-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2614-L2621) · [Before (L2157-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2157-L2162)

```diff
-       }
-       return gp === bp.date && Zp === bp.date && +pp === +op ? {
-         valid: !0,
-         data: pp
-       } : {
-         valid: !1
+       }), [pD, ID, uD, xD]), {
+         doc: pD,
+         boxes: jD.boxes,
+         pieces: jD.pieces,
+         insets: eD,
+         keysAbove: rD,
+         ready: BD,
+         settled: SD
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2165-L2178` → after: `L2624-L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2624-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2624-L2667) · [Before (L2165-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2165-L2178)

```diff
-     class Ao extends Gp {
-       _parse(pp) {
-         const {
-           status: op,
-           ctx: gp
-         } = this._processInputParams(pp), Zp = (pp, Zp) => {
-           if (Ap(pp) || Ap(Zp)) return Sp;
-           const Tp = Fo(pp.value, Zp.value);
-           return Tp.valid ? ((yp(pp) || yp(Zp)) && op.pM(), {
-             status: op.value,
-             value: Tp.data
-           }) : (Vp(gp, {
-             code: qp.invalid_intersection_types
-           }), Sp)
+     const xF = 250,
+       dF = 18,
+       uF = 7.5,
+       pF = 14,
+       zF = ["Above", "Below", "Left", "Right"];
+ 
+     function jF(DD, JD, FD, kD, sD) {
+       const UD = FD[DD],
+         xD = (UD.left + UD.right) / 2,
+         dD = (UD.top + UD.bottom) / 2,
+         uD = (JD.length * uF + pF) / kD,
+         pD = dF / kD,
+         zD = {
+           Above: {
+             left: xD - uD / 2,
+             top: UD.top - pD,
+ ... (28 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2180-L2247` → after: `L2669-L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2669-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2669-L2671) · [Before (L2180-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2180-L2247)

```diff
-         return gp.common.async ? Promise.all([this._def.left._parseAsync({
-           data: gp.data,
-           path: gp.path,
-           parent: gp
-         }), this._def.right._parseAsync({
-           data: gp.data,
-           path: gp.path,
-           parent: gp
-         })]).then((pp => {
-           let [op, gp] = pp;
-           return Zp(op, gp)
-         })) : Zp(this._def.left._parseSync({
-           data: gp.data,
-           path: gp.path,
-           parent: gp
-         }), this._def.right._parseSync({
- ... (52 more removed lines; see GitHub link above)
+       return zF[(0, ED.s)(zF.map((DD => zD[DD])), jD, {
+         bounds: tD
+       })]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2249-L2300` → after: `L2673-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2673-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2673-L2679) · [Before (L2249-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2249-L2300)

```diff
-     yo.create = (pp, op) => {
-       if (!Array.isArray(pp)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
-       return new yo({
-         items: pp,
-         typeName: fo.ZodTuple,
-         rest: null,
-         ...cp(op)
-       })
-     };
-     class so extends Gp {
-       get keySchema() {
-         return this._def.keyType
-       }
-       get valueSchema() {
-         return this._def.valueType
-       }
- ... (36 more removed lines; see GitHub link above)
+ 
+     function tF() {
+       const [DD, JD] = (0, iD.b)();
+       return (0, kD.useMemo)((() => ({
+         width: DD,
+         height: JD
+       })), [DD, JD])
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2302-L2336` → after: `L2681-L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2681-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2681-L2734) · [Before (L2302-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2302-L2336)

```diff
-     class Jo extends Gp {
-       get keySchema() {
-         return this._def.keyType
-       }
-       get valueSchema() {
-         return this._def.valueType
-       }
-       _parse(pp) {
-         const {
-           status: op,
-           ctx: gp
-         } = this._processInputParams(pp);
-         if (gp.parsedType !== bp.map) return Vp(gp, {
-           code: qp.invalid_type,
-           expected: bp.map,
-           received: gp.parsedType
- ... (19 more removed lines; see GitHub link above)
+ 
+     function eF(DD) {
+       var JD;
+       const {
+         layout: FD,
+         orientation: sD,
+         selected: UD,
+         onSelect: dD,
+         onMove: uD,
+         canMove: pD,
+         actionButtons: zD,
+         joystickFixed: jD,
+         presence: eD,
+         keyNames: BD,
+         maxHeight: LD,
+         fill: SD = !1,
+ ... (38 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2338-L2339` → after: `L2736-L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2736-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2736-L2742) · [Before (L2338-L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2338-L2339)

```diff
-               status: op.value,
-               value: pp
+               ...FD,
+               inventory: {
+                 left: xD.x - uD,
+                 top: xD.y - pD,
+                 right: xD.x + uD,
+                 bottom: xD.y + pD
+               }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2342-L2352` → after: `L2777-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2777-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2777-L2801) · [Before (L2342-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2342-L2352)

```diff
-         } {
-           const pp = new Map;
-           for (const gp of zp) {
-             const Zp = gp.key,
-               Tp = gp.value;
-             if ("aborted" === Zp.status || "aborted" === Tp.status) return Sp;
-             "pM" !== Zp.status && "pM" !== Tp.status || op.pM(), pp.set(Zp.value, Tp.value)
-           }
-           return {
-             status: op.value,
-             value: pp
+         }), [AD, WD, FD, sD, qD, DJ, pJ, UJ]),
+         tJ = lJ({
+           preview: (DD, JD) => {
+             JD ? zJ((0, rD.hb)(FD, sD, DD, JD), DD) : (UJ(), AD(FD, DD))
+           },
+           stageRef: ZD,
+           ringRef: TD,
+           centreLineRef: iD,
+           snapCentre: FD.hudSnapCentre,
+           ready: WD,
+           measure: DD => {
+             const JD = PD && wD ? JF(PD).boxes[DD] : void 0;
+             return JD && (0, ED.i)(JD, qD.width, qD.height) ? JD : null
+           },
+           k: HD,
+           viewport: qD,
+ ... (9 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2355-L2400` → after: `L2814-L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2814-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2814-L2825) · [Before (L2355-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2355-L2400)

```diff
-       }
-     }
-     Jo.create = (pp, op, gp) => new Jo({
-       valueType: op,
-       keyType: pp,
-       typeName: fo.ZodMap,
-       ...cp(gp)
-     });
-     class Lo extends Gp {
-       _parse(pp) {
-         const {
-           status: op,
-           ctx: gp
-         } = this._processInputParams(pp);
-         if (gp.parsedType !== bp.set) return Vp(gp, {
-           code: qp.invalid_type,
- ... (30 more removed lines; see GitHub link above)
+         yJ.current = cD.hudElements
+       }), [cD.hudElements, pD, XD]), (0, kD.useEffect)((() => {
+         if (!wD) return;
+         const DD = (0, ED.B)(qD.width, qD.height, QD);
+         for (const FD of (0, hD.E)(eJ.current.splice(0), lD, DD, pD)) {
+           const kD = lD[FD];
+           if (!kD || tJ.busy() || !(0, ED.i)(kD, qD.width, qD.height)) continue;
+           const sD = (0, ED.D)(kD, DD);
+           if (0 !== sD.x || 0 !== sD.y) {
+             var JD;
+             const [DD, kD] = null !== (JD = cD.hudElements[FD]) && void 0 !== JD ? JD : [0, 0];
+             uD(FD, DD + sD.x / qD.width, kD + sD.y / qD.height)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2403-L2460` → after: `L2828-L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2828-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2828-L2837) · [Before (L2403-L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2403-L2460)

```diff
-         const Op = [...gp.data.values()].map(((pp, op) => Tp._parse(new mp(gp, pp, gp.path, op))));
-         return gp.common.async ? Promise.all(Op).then((pp => zp(pp))) : zp(Op)
-       }
-       min(pp, op) {
-         return new Lo({
-           ...this._def,
-           minSize: {
-             value: pp,
-             message: Mp.toString(op)
-           }
-         })
-       }
-       max(pp, op) {
-         return new Lo({
-           ...this._def,
-           maxSize: {
- ... (42 more removed lines; see GitHub link above)
+       }), [lD, wD]), (0, kD.useImperativeHandle)(fD, (() => ({
+         setScale: (DD, JD) => {
+           zJ((0, rD.hb)(FD, sD, DD, {
+             scale: JD
+           }))
+         },
+         setKeyStyle: DD => {
+           AD({
+             ...FD,
+             ...DD
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2463-L2471` → after: `L2847-L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2847-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2847-L2888) · [Before (L2463-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2463-L2471)

```diff
- 
-         function Zp(pp, gp) {
-           return dp({
-             data: pp,
-             path: op.path,
-             errorMaps: [op.common.contextualErrorMap, op.schemaErrorMap, rp(), ip].filter((pp => !!pp)),
-             issueData: {
-               code: qp.invalid_return_type,
-               returnTypeError: gp
+       })), [AD, zJ, DJ, UJ, pJ, PD, FD, sD, qD, HD]);
+       const hJ = (0, rD.o)(cD.hudElements),
+         rJ = UD ? lD[UD] : void 0,
+         GJ = UD ? (0, hD.y)(UD, zD, nD, BD) : "",
+         BJ = (0, jJ.i)(qD.width, qD.height),
+         LJ = UD ? (0, YD.d)(UD, OD, cD, null !== eD.legacyRow && BJ) : [],
+         SJ = new Set((0, MD.y)(cD.hudElements)),
+         fJ = LJ.join(),
+         nJ = (0, kD.useRef)(DD.onReady);
+       nJ.current = DD.onReady, (0, kD.useEffect)((() => {
+         var DD;
+         null === (DD = nJ.current) || void 0 === DD || DD.call(nJ, WD)
+       }), [WD]);
+       const qJ = (0, kD.useRef)(DD.onMeasured);
+       (0, kD.useLayoutEffect)((() => {
+         qJ.current = DD.onMeasured
+ ... (26 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2473` → after: `L2890-L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2890-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2890-L2893) · [Before (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2473)

```diff
-           })
+           }, !0)
+         };
+         return kD(), JD(), () => {
+           clearTimeout(FD)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2475-L2476` → after: `L2895-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2895-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2895-L2915) · [Before (L2475-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2475-L2476)

```diff
-         const Tp = {
-             errorMap: op.common.contextualErrorMap
+       }), [lD, fJ, PD, qD, QD, ZJ, gD]);
+       const bJ = DD => ({
+         left: DD.left * HD,
+         top: DD.top * HD,
+         width: (DD.right - DD.left) * HD,
+         height: (DD.bottom - DD.top) * HD
+       });
+       return (0, GD.jsx)("div", {
+         ref: CD,
+         className: tD()("HudPreviewBox", {
+           Fill: SD
+         }),
+         style: {
+           height: qD.height * HD
+         },
+         children: (0, GD.jsxs)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2478-L2550` → after: `L2917-L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2917-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2917-L2990) · [Before (L2478-L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2478-L2550)

```diff
-           zp = op.data;
-         if (this._def.returns instanceof co) {
-           const pp = this;
-           return Fp((async function() {
-             for (var op = arguments.length, Op = new Array(op), Dp = 0; Dp < op; Dp++) Op[Dp] = arguments[Dp];
-             const ap = new Cp([]),
-               Bp = await pp._def.args.parseAsync(Op, Tp).catch((pp => {
-                 throw ap.addIssue(gp(Op, pp)), ap
-               })),
-               Ip = await Reflect.apply(zp, this, Bp);
-             return await pp._def.returns._def.type.parseAsync(Ip, Tp).catch((pp => {
-               throw ap.addIssue(Zp(Ip, pp)), ap
-             }))
-           }))
-         } {
-           const pp = this;
- ... (57 more removed lines; see GitHub link above)
+           children: [(0, GD.jsx)("iframe", {
+             ref: bD,
+             className: "HudPreviewFrame",
+             title: nD("hudLayout:preview"),
+             "aria-hidden": !0,
+             tabIndex: -1,
+             style: {
+               width: qD.width,
+               height: qD.height,
+               transform: `scale(${HD})`
+             }
+           }), PD && (0, VD.createPortal)((0, GD.jsx)(xJ, {
+             presence: eD,
+             portraitPhone: BJ,
+             hidden: hJ,
+             actionButtons: zD,
+ ... (58 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2552` → after: `L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2992) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2552)

```diff
-       }
+       })
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2554-L2567` → after: `L2994-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2994-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L2994-L3031) · [Before (L2554-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2554-L2567)

```diff
-     Mo.create = (pp, op) => new Mo({
-       getter: pp,
-       typeName: fo.ZodLazy,
-       ...cp(op)
-     });
-     class no extends Gp {
-       _parse(pp) {
-         if (pp.data !== this._def.value) {
-           const op = this._getOrReturnCtx(pp);
-           return Vp(op, {
-             received: op.data,
-             code: qp.invalid_literal,
-             expected: this._def.value
-           }), Sp
+     var yF = FD(5522);
+     const hF = 6;
+     const rF = "hudFullScreen";
+ 
+     function GF(DD) {
+       let {
+         onScale: JD,
+         onHidden: FD,
+         onReset: sD,
+         locked: UD,
+         lockable: dD,
+         onLocked: uD,
+         onClose: pD,
+         ...jD
+       } = DD;
+       const {
+ ... (22 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2569-L2571` → after: `L3033-L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3033-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3033-L3034) · [Before (L2569-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2569-L2571)

```diff
-         return {
-           status: "valid",
-           value: pp.data
+         return window.addEventListener("keydown", DD, !0), () => {
+           window.removeEventListener("keydown", DD, !0)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2573-L2576` → after: `L3036-L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3036-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3036-L3117) · [Before (L2573-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2573-L2576)

```diff
-       }
-       get value() {
-         return this._def.value
-       }
+       }), [pD]);
+       const {
+         selected: yD
+       } = jD, hD = (0, kD.useRef)(null), rD = (0, kD.useRef)(null), [BD, LD] = (0, kD.useState)(!1);
+       (0, yF.c)(rD, !BD);
+       const [SD, fD] = (0, kD.useState)(null), [nD, qD] = (0, kD.useState)([]), [ID, cD] = dJ(), CD = (0, kD.useRef)(jD.selected);
+       CD.current = jD.selected;
+       const ZD = (0, kD.useRef)({}),
+         iD = (0, kD.useCallback)((() => {
+           const DD = hD.current;
+           DD && fD(function(DD, JD, FD) {
+             var kD;
+             const {
+               innerWidth: sD,
+               innerHeight: UD
+             } = window, xD = DD.offsetWidth, dD = DD.offsetHeight, uD = Math.max(cJ()[0], hF), pD = [];
+ ... (66 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2579-L2612` → after: `L3147-L3174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3147-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3147-L3174) · [Before (L2579-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2579-L2612)

```diff
-     function Xo(pp, op) {
-       return new mo({
-         values: pp,
-         typeName: fo.ZodEnum,
-         ...cp(op)
-       })
-     }
-     no.create = (pp, op) => new no({
-       value: pp,
-       typeName: fo.ZodLiteral,
-       ...cp(op)
-     });
-     class mo extends Gp {
-       constructor() {
-         super(...arguments), np.set(this, void 0)
-       }
- ... (18 more removed lines; see GitHub link above)
+     function fF(DD) {
+       let {
+         colour: JD,
+         previewApi: FD
+       } = DD;
+       const {
+         t: UD
+       } = (0, xD.I)(), [dD, uD] = (0, kD.useState)(null), pD = (0, kD.useRef)(null), zD = (0, kD.useRef)(), jD = (0, kD.useRef)(!1), tD = (0, kD.useCallback)((() => {
+         clearTimeout(zD.current), null !== pD.current && ((0, rD.Q)(pD.current), pD.current = null)
+       }), []);
+       return (0, kD.useEffect)((() => tD), [tD]), (0, GD.jsx)(BF.d, {
+         label: UD("hudLayout:keyColour"),
+         value: null !== dD && void 0 !== dD ? dD : JD,
+         swatches: LF.map((DD => ({
+           colour: DD.colour,
+           label: UD(`hudLayout:keyColour_${DD.name}`)
+ ... (12 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2614-L2647` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3176) · [Before (L2614-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2614-L2647)

```diff
-         return Fp(pp.data)
-       }
-       get options() {
-         return this._def.values
-       }
-       get enum() {
-         const pp = {};
-         for (const op of this._def.values) pp[op] = op;
-         return pp
-       }
-       get Values() {
-         const pp = {};
-         for (const op of this._def.values) pp[op] = op;
-         return pp
-       }
-       get Enum() {
- ... (18 more removed lines; see GitHub link above)
+       })
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2649-L2671` → after: `L3178-L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3178-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3178-L3206) · [Before (L2649-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2649-L2671)

```diff
-     np = new WeakMap, mo.create = Xo;
-     class Wo extends Gp {
-       constructor() {
-         super(...arguments), Xp.set(this, void 0)
-       }
-       _parse(pp) {
-         const op = ap.getValidEnumValues(this._def.values),
-           gp = this._getOrReturnCtx(pp);
-         if (gp.parsedType !== bp.string && gp.parsedType !== bp.number) {
-           const pp = ap.objectValues(op);
-           return Vp(gp, {
-             expected: ap.joinValues(pp),
-             received: gp.parsedType,
-             code: qp.invalid_type
-           }), Sp
-         }
- ... (7 more removed lines; see GitHub link above)
+     const nF = FD(1331).b ? ".SettingsMenu" : ".SettingsMenuRight",
+       qF = 150,
+       IF = 1500;
+     const cF = DD => `${Math.round(100*DD)}%`;
+ 
+     function CF(DD) {
+       let {
+         info: JD,
+         tuple: FD,
+         props: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)();
+       return (0, GD.jsx)(uD.f, {
+         name: sD("hudLayout:size"),
+ ... (13 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2673-L2702` → after: `L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3208) · [Before (L2673-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2673-L2702)

```diff
-         return Fp(pp.data)
-       }
-       get enum() {
-         return this._def.values
-       }
-     }
-     Xp = new WeakMap, Wo.create = (pp, op) => new Wo({
-       values: pp,
-       typeName: fo.ZodNativeEnum,
-       ...cp(op)
-     });
-     class co extends Gp {
-       unwrap() {
-         return this._def.type
-       }
-       _parse(pp) {
- ... (14 more removed lines; see GitHub link above)
+       })
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2704-L2722` → after: `L3210-L3240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3210-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3210-L3240) · [Before (L2704-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2704-L2722)

```diff
-     co.create = (pp, op) => new co({
-       type: pp,
-       typeName: fo.ZodPromise,
-       ...cp(op)
-     });
-     class Go extends Gp {
-       innerType() {
-         return this._def.schema
-       }
-       sourceType() {
-         return this._def.schema._def.typeName === fo.ZodEffects ? this._def.schema.sourceType() : this._def.schema
-       }
-       _parse(pp) {
-         const {
-           status: op,
-           ctx: gp
- ... (3 more removed lines; see GitHub link above)
+ 
+     function ZF(DD) {
+       const {
+         t: JD
+       } = (0, xD.I)(), {
+         present: FD,
+         elements: sD,
+         selected: UD,
+         onSelect: dD,
+         onHidden: uD,
+         onReset: pD,
+         note: zD,
+         actionButtons: jD,
+         keyNames: eD,
+         sizeBesidePreview: yD,
+         locked: BD,
+ ... (15 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2724-L2857` → after: `L3242-L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3242-L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3242-L3350) · [Before (L2724-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2724-L2857)

```diff
-           get path() {
-             return gp.path
-           }
-         };
-         if (Tp.addIssue = Tp.addIssue.bind(Tp), "preprocess" === Zp.type) {
-           const pp = Zp.transform(gp.data, Tp);
-           if (gp.common.async) return Promise.resolve(pp).then((async pp => {
-             if ("aborted" === op.value) return Sp;
-             const Zp = await this._def.schema._parseAsync({
-               data: pp,
-               path: gp.path,
-               parent: gp
-             });
-             return "aborted" === Zp.status ? Sp : "pM" === Zp.status || "pM" === op.value ? Rp(Zp.value) : Zp
-           }));
-           {
- ... (118 more removed lines; see GitHub link above)
+           dD = () => {
+             oJ() || xD()
+           },
+           uD = setInterval((() => {
+             const DD = performance.now();
+             DD - kD > IF ? xD() : oJ() ? sD = null : null === sD ? sD = DD : DD - sD >= qF && (xD(), function(DD) {
+               var JD;
+               const FD = DD.closest(nF),
+                 kD = null === (JD = DD.closest(".HudLayoutSettings")) || void 0 === JD ? void 0 : JD.querySelector(".HudLayoutPreviewBox");
+               if (!FD || !kD) return;
+               const sD = kD.getBoundingClientRect().bottom + 8,
+                 UD = FD.getBoundingClientRect().bottom - 8,
+                 xD = DD.getBoundingClientRect();
+               xD.top < sD ? FD.scrollBy({
+                 top: xD.top - sD,
+                 behavior: "smooth"
+ ... (93 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2859-L2879` → after: `L3352-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3352-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3352-L3376) · [Before (L2859-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2859-L2879)

```diff
-     Ho.create = (pp, op) => new Ho({
-       innerType: pp,
-       typeName: fo.ZodDefault,
-       defaultValue: "function" === typeof op.default ? op.default : () => op.default,
-       ...cp(op)
-     });
-     class uo extends Gp {
-       _parse(pp) {
-         const {
-           ctx: op
-         } = this._processInputParams(pp), gp = {
-           ...op,
-           common: {
-             ...op.common,
-             issues: []
-           }
- ... (5 more removed lines; see GitHub link above)
+     const VF = 130,
+       bF = 190,
+       TF = 12;
+ 
+     function iF(DD) {
+       let {
+         preview: JD,
+         quick: FD,
+         onFullScreen: sD,
+         resting: UD,
+         onSidePanel: dD
+       } = DD;
+       const {
+         t: uD
+       } = (0, xD.I)(), pD = tF(), jD = (0, kD.useRef)(null), {
+         width: tD
+ ... (9 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2882-L2894` → after: `L3394-L3401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3394-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3394-L3401) · [Before (L2882-L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2882-L2894)

```diff
-         return Jp(Zp) ? Zp.then((pp => ({
-           status: "valid",
-           value: "valid" === pp.status ? pp.value : this._def.catchValue({
-             get error() {
-               return new Cp(gp.common.issues)
-             },
-             input: gp.data
-           })
-         }))) : {
-           status: "valid",
-           value: "valid" === Zp.status ? Zp.value : this._def.catchValue({
-             get error() {
-               return new Cp(gp.common.issues)
+       return (0, GD.jsxs)("div", {
+         ref: jD,
+         className: "SettingBox HudLayoutPreviewBox",
+         children: [tD > 0 && rD && (0, GD.jsxs)("div", {
+           className: "HudLayoutPreviewRow",
+           children: [(0, GD.jsx)("div", {
+             style: {
+               width: eD
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2896-L2962` → after: `L3403-L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L3403-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/191.js#L3403-L3410) · [Before (L2896-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/191.js#L2896-L2962)

```diff
-             input: gp.data
-           })
-         }
-       }
-       removeCatch() {
-         return this._def.innerType
-       }
-     }
-     uo.create = (pp, op) => new uo({
-       innerType: pp,
-       typeName: fo.ZodCatch,
-       catchValue: "function" === typeof op.catch ? op.catch : () => op.catch,
-       ...cp(op)
-     });
-     class Yo extends Gp {
-       _parse(pp) {
- ... (51 more removed lines; see GitHub link above)
+             children: SD
+           }), (0, GD.jsx)("div", {
+             className: "HudLayoutSidePanel",
+             children: (0, GD.jsx)(zJ, {
+               selected: JD.selected,
+               ...FD,
+               joystickFixed: JD.joystickFixed,
+               extra: fD(!JD.selected || hD >= bF + 88)
```
