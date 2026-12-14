# Changed — Bundle Modifications Report (Part 039 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `39 / 106` (**255** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 65. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L969-L978` → after: `L1185-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1185-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1185-L1191) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L969-L978)

```diff
-     function Hw(TT, wT, NT) {
-       TT = (0, rT.J)(TT), async function(TT, wT, NT, dT) {
-         if (dT && dT.global) return TT("set", {
-           user_id: NT
-         }), Promise.resolve();
-         TT("config", await wT, {
-           update: !0,
-           user_id: NT
-         })
-       }(aw, Pw[TT.app.options.appId], wT, NT).catch((TT => Sw.error(TT)))
+     function no(pp) {
+       var op = -1,
+         gp = pp ? pp.length : 0;
+       for (this.clear(); ++op < gp;) {
+         var Zp = pp[op];
+         this.set(Zp[0], Zp[1])
+       }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L981-L992` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1194-L1195) · [Before (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L981-L992)

```diff
-     function TN(TT, wT, NT) {
-       TT = (0, rT.J)(TT), async function(TT, wT, NT, dT) {
-         if (dT && dT.global) {
-           const wT = {};
-           for (const TT of Object.keys(NT)) wT[`user_properties.${TT}`] = NT[TT];
-           return TT("set", wT), Promise.resolve()
-         }
-         TT("config", await wT, {
-           update: !0,
-           user_properties: NT
-         })
-       }(aw, Pw[TT.app.options.appId], wT, NT).catch((TT => Sw.error(TT)))
+     function Xo(pp) {
+       this.__data__ = new Mo(pp)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L996-L999` → after: `L1199-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1199-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1199-L1212) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L996-L999)

```diff
-       TT = (0, rT.J)(TT), async function(TT, wT) {
-         const NT = await TT;
-         window[`ga-disable-${NT}`] = !wT
-       }(Pw[TT.app.options.appId], wT).catch((TT => Sw.error(TT)))
+       var gp = fo(pp) || function(pp) {
+           return function(pp) {
+             return function(pp) {
+               return !!pp && "object" == typeof pp
+             }(pp) && Ko(pp)
+           }(pp) && go.call(pp, "callee") && (!Io.call(pp, "callee") || Zo.call(pp) == zp)
+         }(pp) ? function(pp, op) {
+           for (var gp = -1, Zp = Array(pp); ++gp < pp;) Zp[gp] = op(gp);
+           return Zp
+         }(pp.length, String) : [],
+         Zp = gp.length,
+         Tp = !!Zp;
+       for (var Op in pp) !op && !go.call(pp, Op) || Tp && ("length" == Op || Eo(Op, Zp)) || gp.push(Op);
+       return gp
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1002-L1003` → after: `L1215-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1215-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1215-L1217) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L1002-L1003)

```diff
-     function NN(TT) {
-       aw ? aw("set", TT) : iw(TT)
+     function Wo(pp, op, gp) {
+       var Zp = pp[op];
+       go.call(pp, op) && eo(Zp, gp) && (void 0 !== gp || op in pp) || (pp[op] = gp)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1006-L1015` → after: `L1220-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1220-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1220-L1444) · [Before (L1006-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L1006-L1015)

```diff
-     function dN(TT, wT, NT, dT) {
-       TT = (0, rT.J)(TT), async function(TT, wT, NT, dT, yT) {
-         if (yT && yT.global) TT("event", NT, dT);
-         else {
-           const yT = await wT;
-           TT("event", NT, Object.assign(Object.assign({}, dT), {
-             send_to: yT
-           }))
-         }
-       }(aw, Pw[TT.app.options.appId], wT, NT, dT).catch((TT => Sw.error(TT)))
+     function co(pp, op) {
+       for (var gp = pp.length; gp--;)
+         if (eo(pp[gp][0], op)) return gp;
+       return -1
+     }
+ 
+     function Go(pp, op, gp, Zp, Tp, jp, rp) {
+       var Mp;
+       if (Zp && (Mp = jp ? Zp(pp, Tp, jp, rp) : Zp(pp)), void 0 !== Mp) return Mp;
+       if (!og(pp)) return pp;
+       var np = fo(pp);
+       if (np) {
+         if (Mp = function(pp) {
+             var op = pp.length,
+               gp = pp.constructor(op);
+             op && "string" == typeof pp[0] && go.call(pp, "index") && (gp.index = pp.index, gp.input = pp.input);
+ ... (209 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1019-L1036` → after: `L1448-L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1448-L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1448-L3281) · [Before (L1019-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L1019-L1036)

```diff
-       aw ? aw("consent", "update", TT) : Ew(TT)
-     }
-     const rN = "@firebase/analytics",
-       xN = "0.10.0";
-     (0, dT.y)(new xT.i(Fw, ((TT, wT) => {
-       let {
-         options: NT
-       } = wT;
-       return Ow(TT.getProvider("app").getImmediate(), TT.getProvider("installations-internal").getImmediate(), NT)
-     }), "PUBLIC")), (0, dT.y)(new xT.i("analytics-internal", (function(TT) {
-       try {
-         const wT = TT.getProvider(Fw).getImmediate();
-         return {
-           logEvent: (TT, NT, dT) => dN(wT, TT, NT, dT)
-         }
-       } catch (wT) {
- ... (2 more removed lines; see GitHub link above)
+       if (null != pp) {
+         try {
+           return oo.call(pp)
+         } catch (op) {}
+         try {
+           return pp + ""
+         } catch (op) {}
+       }
+       return ""
+     }
+ 
+     function eo(pp, op) {
+       return pp === op || pp !== pp && op !== op
+     }(io && Qo(new io(new ArrayBuffer(1))) != Vp || Uo && Qo(new Uo) != Ip || ro && Qo(ro.resolve()) != jp || Vo && Qo(new Vo) != Cp || vo && Qo(new vo) != rp) && (Qo = function(pp) {
+       var op = Zo.call(pp),
+         gp = op == bp ? pp.constructor : void 0,
+ ... (1818 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1039` → after: `L4735-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4735-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L4735-L4814) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L1039)

```diff
-     }), "PRIVATE")), (0, dT.O)(rN, xN), (0, dT.O)(rN, xN, "esm2017")
+       clone() {
+         const pp = this.rK();
+         if (!pp) return this;
+         const op = this.getSize(),
+           gp = new Bp(this.name, op, pp, this._generateMipMaps);
+         return gp.hasAlpha = this.hasAlpha, gp.level = this.level, gp.wrapU = this.wrapU, gp.wrapV = this.wrapV, gp
+       }
+       serialize() {
+         const pp = this.rK();
+         pp && !pp.isReady() && Zp.c.Warn("The scene must be ready before serializing the dynamic texture");
+         const op = super.serialize();
+         return Bp._IsCanvasElement(this._canvas) && (op.base64String = this._canvas.toDataURL()), op.invertY = this._invertY, op.samplingMode = this.samplingMode, op
+       }
+       static _IsCanvasElement(pp) {
+         return void 0 !== pp.toDataURL
+       }
+ ... (64 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (249 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L5-L100` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L56) · [Before (L5-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L5-L100)

```diff
-     41813: (TT, wT, NT) => {
-         NT.r(wT), NT.d(wT, {
-           ActionCodeOperation: () => mT,
-           ActionCodeURL: () => Qw,
-           AuthCredential: () => zw,
-           AuthErrorCodes: () => ST,
-           EmailAuthCredential: () => Ow,
-           EmailAuthProvider: () => TN,
-           FacebookAuthProvider: () => yN,
-           FactorId: () => GT,
-           GithubAuthProvider: () => xN,
-           GoogleAuthProvider: () => rN,
-           OAuthCredential: () => Zw,
-           OAuthProvider: () => dN,
-           OperationType: () => hT,
-           PhoneAuthCredential: () => tw,
- ... (80 more removed lines; see GitHub link above)
+   42482: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Dp,
+       e: () => Cp,
+       g: () => Bp,
+       i: () => ap
+     });
+     var Zp = gp(42242),
+       Tp = gp(42162),
+       zp = gp(42417),
+       Op = gp(42289);
+     class Dp {
+       get Kx() {
+         return this._isDisposed
+       }
+       constructor(pp, op, gp) {
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L102-L140` → after: `L58-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L58-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L58-L181) · [Before (L102-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L102-L140)

```diff
-         Object.create;
-         Object.create;
-         "function" === typeof SuppressedError && SuppressedError;
-         var xT = NT(41800),
-           YT = NT(41785);
-         const GT = {
-             PHONE: "phone",
-             TOTP: "totp"
-           },
-           oT = {
-             FACEBOOK: "facebook.com",
-             GITHUB: "github.com",
-             GOOGLE: "google.com",
-             PASSWORD: "password",
-             PHONE: "phone",
-             TWITTER: "twitter.com"
- ... (23 more removed lines; see GitHub link above)
+       }
+       update(pp) {
+         this.create(pp)
+       }
+       updateDirectly(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, pp, Zp ? op : op * Float32Array.BYTES_PER_ELEMENT, gp ? gp * this.byteStride : void 0), this._data = 0 === op && void 0 === gp ? pp : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       }
+     }
+     class ap {
+ ... (108 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L142-L145` → after: `L183-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L183-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L183-L248) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L142-L145)

```diff
-         function WT() {
-           return {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }
+     function Bp(pp) {
+       switch (pp) {
+         case ap.UVKind:
+         case ap.UV2Kind:
+         case ap.UV3Kind:
+         case ap.UV4Kind:
+         case ap.UV5Kind:
+         case ap.UV6Kind:
+           return 2;
+         case ap.NormalKind:
+         case ap.PositionKind:
+           return 3;
+         case ap.ColorKind:
+         case ap.ColorInstanceKind:
+         case ap.MatricesIndicesKind:
+         case ap.MatricesIndicesExtraKind:
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L147-L390` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L250-L252) · [Before (L147-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L147-L390)

```diff
-         const BT = function() {
-             return {
-               "admin-restricted-operation": "This operation is restricted to administrators only.",
-               "argument-error": "",
-               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
-               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
-               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
-               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
-               "cordova-not-ready": "Cordova framework is not ready.",
-               "cors-unsupported": "This browser is not supported.",
-               "credential-already-in-use": "This credential is already associated with a different user account.",
-               "custom-token-mismatch": "The custom token corresponds to a different audience.",
-               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
-               "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
-               "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
-               "email-change-needs-verification": "Multi-factor users must always have a verified email.",
- ... (228 more removed lines; see GitHub link above)
+         case 5121: {
+           let op = pp.getUint8(gp);
+           return Zp && (op /= 255), op
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L392-L394` → after: `L254-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L254-L256) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L392-L394)

```diff
- 
-         function kT(TT, wT, NT) {
-           if (!(wT instanceof NT)) throw NT.name !== wT.constructor.name && MT(TT, "argument-error"), fT(TT, "argument-error", `Type of ${wT.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
+         case 5122: {
+           let op = pp.getInt16(gp, !0);
+           return Zp && (op = Math.max(op / 32767, -1)), op
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L396-L404` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L258-L260) · [Before (L396-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L396-L404)

```diff
- 
-         function XT(TT) {
-           for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
-           if ("string" !== typeof TT) {
-             const wT = NT[0],
-               dT = [...NT.slice(1)];
-             return dT[0] && (dT[0].appName = TT.name), TT._errorFactory.create(wT, ...dT)
-           }
-           return RT.create(TT, ...NT)
+         case 5123: {
+           let op = pp.getUint16(gp, !0);
+           return Zp && (op /= 65535), op
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L407-L412` → after: `L275-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L275-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L275-L304) · [Before (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L407-L412)

```diff
-         function UT(TT, wT) {
-           if (!TT) {
-             for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
-             throw XT(wT, ...dT)
-           }
-         }
+     function Op(pp, op, gp, Zp, zp) {
+       switch (op) {
+         case 5120:
+           Zp && (zp = Math.round(127 * zp)), pp.setInt8(gp, zp);
+           break;
+         case 5121:
+           Zp && (zp = Math.round(255 * zp)), pp.setUint8(gp, zp);
+           break;
+         case 5122:
+           Zp && (zp = Math.round(32767 * zp)), pp.setInt16(gp, zp, !0);
+           break;
+         case 5123:
+           Zp && (zp = Math.round(65535 * zp)), pp.setUint16(gp, zp, !0);
+           break;
+         case 5131:
+           pp.setUint16(gp, (0, Tp.m)(zp), !0);
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L414-L417` → after: `L306-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L306-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L306-L322) · [Before (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L414-L417)

```diff
-         function lT(TT) {
-           const wT = "INTERNAL ASSERTION FAILED: " + TT;
-           throw DT(wT), new Error(wT)
-         }
+     function Dp(pp) {
+       switch (pp) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${pp}'`)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L419-L420` → after: `L324-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L324-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L324-L334) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L419-L420)

```diff
-         function bT(TT, wT) {
-           TT || lT(wT)
+     function ap(pp, op, gp, Zp, Tp, ap, Bp, Ip) {
+       const lp = new Array(Zp),
+         bp = new Array(Zp);
+       if (pp instanceof Array) {
+         let Tp = op / 4;
+         const zp = gp / 4;
+         for (let op = 0; op < ap; op += Zp) {
+           for (let op = 0; op < Zp; op++) lp[op] = bp[op] = pp[Tp + op];
+           Ip(bp, op);
+           for (let op = 0; op < Zp; op++) lp[op] !== bp[op] && (pp[Tp + op] = bp[op]);
+           Tp += zp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L423-L425` → after: `L348-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L348-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L348-L360) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L423-L425)

```diff
-         function gT() {
-           var TT;
-           return "undefined" !== typeof self && (null === (TT = self.location) || void 0 === TT ? void 0 : TT.href) || ""
+     function Bp(pp, op, gp, Tp, zp, Op, Bp, Ip) {
+       const lp = op * Dp(gp),
+         bp = Bp * op;
+       if (5126 !== gp || zp !== lp) {
+         const Zp = new Float32Array(bp);
+         return ap(pp, Tp, zp, op, gp, bp, Op, ((pp, gp) => {
+           for (let Tp = 0; Tp < op; Tp++) Zp[gp + Tp] = pp[Tp]
+         })), Zp
+       }
+       if (!(pp instanceof Array || pp instanceof Float32Array) || 0 !== Tp || pp.length !== bp) {
+         if (pp instanceof Array) {
+           const op = Tp / 4;
+           return pp.slice(op, op + bp)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L428-L429` → after: `L371-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L371-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L371-L405) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L428-L429)

```diff
-         function eT() {
-           return "http:" === LT() || "https:" === LT()
+     function Ip(pp, op, gp, Tp, zp, Op, Bp) {
+       const Ip = Dp(gp),
+         lp = function(pp) {
+           switch (pp) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L432-L434` → after: `L425-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L425-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L425-L513) · [Before (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L432-L434)

```diff
-         function LT() {
-           var TT;
-           return "undefined" !== typeof self && (null === (TT = self.location) || void 0 === TT ? void 0 : TT.protocol) || null
+     function lp(pp, op, gp, Tp, zp, Op, Bp, Ip) {
+       const lp = op * Dp(gp),
+         bp = Bp * op;
+       if (Ip.length !== bp) throw new Error("Output length is not valid");
+       if (5126 === gp && zp === lp)
+         if (pp instanceof Array) {
+           const op = Tp / 4;
+           Ip.set(pp, op)
+         } else if (ArrayBuffer.isView(pp)) {
+         const op = pp.byteOffset + Tp;
+         if (0 !== (3 & op)) return Zp.c.Warn("Float array must be aligned to 4-bytes border"), void Ip.set(new Float32Array(pp.buffer.slice(op, op + bp * Float32Array.BYTES_PER_ELEMENT)));
+         const gp = new Float32Array(pp.buffer, op, bp);
+         Ip.set(gp)
+       } else {
+         const op = new Float32Array(pp, Tp, bp);
+         Ip.set(op)
+ ... (73 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L436-L442` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L515-L516) · [Before (L436-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L436-L442)

```diff
-         class ET {
-           constructor(TT, wT) {
-             this.shortDelay = TT, this.longDelay = wT, bT(wT > TT, "Short delay should be less than long delay!"), this.isMobile = (0, dT.Z)() || (0, dT._)()
-           }
-           get() {
-             return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (eT() || (0, dT.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.s … [truncated]
-           }
+         set position(pp) {
+           this._position = pp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L444-L450` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L518-L519) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L444-L450)

```diff
- 
-         function iT(TT, wT) {
-           bT(TT.emulator, "Emulator should always be set here");
-           const {
-             url: NT
-           } = TT.emulator;
-           return wT ? `${NT}${wT.startsWith("/")?wT.slice(1):wT}` : NT
+         set upVector(pp) {
+           this._upVector = pp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L452-L464` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L521-L522) · [Before (L452-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L452-L464)

```diff
-         class cT {
-           static initialize(TT, wT, NT) {
-             this.fetchImpl = TT, wT && (this.headersImpl = wT), NT && (this.responseImpl = NT)
-           }
-           static fetch() {
-             return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void lT("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
-           }
-           static headers() {
-             return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void lT("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
-           }
-           static response() {
-             return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void lT("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
-           }
+         get upVector() {
+           return this._upVector
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L466-L537` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L524-L532) · [Before (L466-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L466-L537)

```diff
-         const KT = {
-             CREDENTIAL_MISMATCH: "custom-token-mismatch",
-             MISSING_CUSTOM_TOKEN: "internal-error",
-             INVALID_IDENTIFIER: "invalid-email",
-             MISSING_CONTINUE_URI: "internal-error",
-             INVALID_PASSWORD: "wrong-password",
-             MISSING_PASSWORD: "missing-password",
-             EMAIL_EXISTS: "email-already-in-use",
-             PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
-             INVALID_IDP_RESPONSE: "invalid-credential",
-             INVALID_PENDING_TOKEN: "invalid-credential",
-             FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
-             MISSING_REQ_TYPE: "internal-error",
-             EMAIL_NOT_FOUND: "user-not-found",
-             RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
-             EXPIRED_OOB_CODE: "expired-action-code",
- ... (56 more removed lines; see GitHub link above)
+         get screenArea() {
+           let op, gp;
+           if (this.mode === pp.PERSPECTIVE_CAMERA) this.fovMode === pp.FOVMODE_VERTICAL_FIXED ? (gp = 2 * this.minZ * Math.tan(this.fov / 2), op = this.kU().getAspectRatio(this) * gp) : (op = 2 * this.minZ * Math.tan(this.fov / 2), gp = op / this.kU().getAspectRatio(this));
+           else {
+             const pp = this.kU().getRenderWidth() / 2,
+               Zp = this.kU().getRenderHeight() / 2;
+             op = (this.orthoRight ?? pp) - (this.orthoLeft ?? -pp), gp = (this.orthoTop ?? Zp) - (this.orthoBottom ?? -Zp)
+           }
+           return op * gp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L539-L564` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L534-L536) · [Before (L539-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L539-L564)

```diff
-         async function zT(TT, wT, NT) {
-           TT._canInitEmulator = !1;
-           const yT = Object.assign(Object.assign({}, KT), wT);
-           try {
-             const wT = new pT(TT),
-               dT = await Promise.race([NT(), wT.promise]);
-             wT.clearNetworkTimeout();
-             const rT = await dT.json();
-             if ("needConfirmation" in rT) throw nT(TT, "account-exists-with-different-credential", rT);
-             if (dT.ok && !("errorMessage" in rT)) return rT;
-             {
-               const wT = dT.ok ? rT.errorMessage : rT.error.message,
-                 [NT, xT] = wT.split(" : ");
-               if ("FEDERATED_USER_ID_ALREADY_LINKED" === NT) throw nT(TT, "credential-already-in-use", rT);
-               if ("EMAIL_EXISTS" === NT) throw nT(TT, "email-already-in-use", rT);
-               if ("USER_DISABLED" === NT) throw nT(TT, "user-disabled", rT);
- ... (10 more removed lines; see GitHub link above)
+         set orthoLeft(pp) {
+           this._orthoLeft = pp;
+           for (const op of this._rigCameras) op.orthoLeft = pp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L566-L571` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L538-L539) · [Before (L566-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L566-L571)

```diff
-         async function sT(TT, wT, NT, dT) {
-           let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-           const rT = await qT(TT, wT, NT, dT, yT);
-           return "mfaPendingCredential" in rT && MT(TT, "multi-factor-auth-required", {
-             _serverResponse: rT
-           }), rT
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L573-L576` → after: `L541-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L541-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L541-L543) · [Before (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L573-L576)

```diff
- 
-         function aT(TT, wT, NT, dT) {
-           const yT = `${wT}${NT}?${dT}`;
-           return TT.config.emulator ? iT(TT.config, yT) : `${TT.config.apiScheme}://${yT}`
+         set orthoRight(pp) {
+           this._orthoRight = pp;
+           for (const op of this._rigCameras) op.orthoRight = pp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L578-L586` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L545-L546) · [Before (L578-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L578-L586)

```diff
-         class pT {
-           constructor(TT) {
-             this.auth = TT, this.timer = null, this.promise = new Promise(((TT, wT) => {
-               this.timer = setTimeout((() => wT(uT(this.auth, "network-request-failed"))), jT.get())
-             }))
-           }
-           clearNetworkTimeout() {
-             clearTimeout(this.timer)
-           }
+         get orthoRight() {
+           return this._orthoRight
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L588-L595` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L548-L550) · [Before (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L588-L595)

```diff
- 
-         function nT(TT, wT, NT) {
-           const dT = {
-             appName: TT.name
-           };
-           NT.email && (dT.email = NT.email), NT.phoneNumber && (dT.phoneNumber = NT.phoneNumber);
-           const yT = uT(TT, wT, dT);
-           return yT.customData._tokenResponse = NT, yT
+         set orthoBottom(pp) {
+           this._orthoBottom = pp;
+           for (const op of this._rigCameras) op.orthoBottom = pp
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L597-L602` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L552-L553) · [Before (L597-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L597-L602)

```diff
- 
-         function vT(TT) {
-           if (TT) try {
-             const wT = new Date(Number(TT));
-             if (!isNaN(wT.getTime())) return wT.toUTCString()
-           } catch (wT) {}
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L604-L607` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L555-L557) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L604-L607)

```diff
- 
-         function JT(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return (0, dT.J)(TT).getIdToken(wT)
+         set orthoTop(pp) {
+           this._orthoTop = pp;
+           for (const op of this._rigCameras) op.orthoTop = pp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L609-L625` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L559-L560) · [Before (L609-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L609-L625)

```diff
-         async function OT(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const NT = (0, dT.J)(TT),
-             yT = await NT.getIdToken(wT),
-             rT = ZT(yT);
-           UT(rT && rT.exp && rT.auth_time && rT.iat, NT.auth, "internal-error");
-           const xT = "object" === typeof rT.firebase ? rT.firebase : void 0,
-             YT = null === xT || void 0 === xT ? void 0 : xT.sign_in_provider;
-           return {
-             claims: rT,
-             token: yT,
-             authTime: vT(CT(rT.auth_time)),
-             issuedAtTime: vT(CT(rT.iat)),
-             expirationTime: vT(CT(rT.exp)),
-             signInProvider: YT || null,
-             signInSecondFactor: (null === xT || void 0 === xT ? void 0 : xT.sign_in_second_factor) || null
- ... (1 more removed lines; see GitHub link above)
+         get orthoTop() {
+           return this._orthoTop
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L627-L629` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L562-L564) · [Before (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L627-L629)

```diff
- 
-         function CT(TT) {
-           return 1e3 * Number(TT)
+         setFocalLength(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(op / (2 * pp))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L631-L640` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L566-L567) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L631-L640)

```diff
- 
-         function ZT(TT) {
-           const [wT, NT, yT] = TT.split(".");
-           if (void 0 === wT || void 0 === NT || void 0 === yT) return DT("JWT malformed, contained fewer than 3 sections"), null;
-           try {
-             const TT = (0, dT.q)(NT);
-             return TT ? JSON.parse(TT) : (DT("Failed to decode base64 JWT payload"), null)
-           } catch (rT) {
-             return DT("Caught error parsing JWT payload as JSON", null === rT || void 0 === rT ? void 0 : rT.toString()), null
-           }
+         get inertia() {
+           return this._baseInertia
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L642-L653` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L569-L570) · [Before (L642-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L642-L653)

```diff
-         async function IT(TT, wT) {
-           if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return wT;
-           try {
-             return await wT
-           } catch (NT) {
-             throw NT instanceof dT.i && function(TT) {
-               let {
-                 code: wT
-               } = TT;
-               return "auth/user-disabled" === wT || "auth/user-token-expired" === wT
-             }(NT) && TT.auth.currentUser === TT && await TT.auth.signOut(), NT
-           }
+         set inertia(pp) {
+           this._baseInertia = pp
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L655-L691` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L572-L574) · [Before (L655-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L655-L691)

```diff
-         class tT {
-           constructor(TT) {
-             this.user = TT, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
-           }
-           _start() {
-             this.isRunning || (this.isRunning = !0, this.schedule())
-           }
-           _stop() {
-             this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
-           }
-           getInterval(TT) {
-             var wT;
-             if (TT) {
-               const TT = this.errorBackoff;
-               return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), TT
-             } {
- ... (21 more removed lines; see GitHub link above)
+         set mode(pp) {
+           this._mode = pp;
+           for (const op of this._rigCameras) op.mode = pp
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L693-L708` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L576-L577) · [Before (L693-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L693-L708)

```diff
-         class QT {
-           constructor(TT, wT) {
-             this.createdAt = TT, this.lastLoginAt = wT, this._initializeTime()
-           }
-           _initializeTime() {
-             this.lastSignInTime = vT(this.lastLoginAt), this.creationTime = vT(this.createdAt)
-           }
-           _copy(TT) {
-             this.createdAt = TT.createdAt, this.lastLoginAt = TT.lastLoginAt, this._initializeTime()
-           }
-           toJSON() {
-             return {
-               createdAt: this.createdAt,
-               lastLoginAt: this.lastLoginAt
-             }
-           }
+         get mode() {
+           return this._mode
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L710-L752` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L579-L580) · [Before (L710-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L710-L752)

```diff
-         async function HT(TT) {
-           var wT;
-           const NT = TT.auth,
-             dT = await TT.getIdToken(),
-             yT = await IT(TT, async function(TT, wT) {
-               return qT(TT, "POST", "/v1/accounts:lookup", wT)
-             }(NT, {
-               idToken: dT
-             }));
-           UT(null === yT || void 0 === yT ? void 0 : yT.users.length, NT, "internal-error");
-           const xT = yT.users[0];
-           TT._notifyReloadListener(xT);
-           const YT = (null === (wT = xT.providerUserInfo) || void 0 === wT ? void 0 : wT.length) ? xT.providerUserInfo.map((TT => {
-             var {
-               providerId: wT
-             } = TT, NT = rT(TT, ["providerId"]);
- ... (27 more removed lines; see GitHub link above)
+         get hasMoved() {
+           return this._hasMoved
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L754-L756` → after: `L582-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L582-L584) · [Before (L754-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L754-L756)

```diff
-         async function Tw(TT) {
-           const wT = (0, dT.J)(TT);
-           await HT(wT), await wT.auth._persistUserIfCurrent(wT), wT.auth._notifyListenersIfCurrent(wT)
+         constructor(op, gp, Tp) {
+           let ap = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, jp.b)(), super(op, Tp, !1), this.inputs = (0, Zp.n)(this, np), this._position = (0, Zp.n)(this, Xp, Dp.r.Zero()), this._upVector = ((0, Zp.n)(this, mp), (0, Zp.n)(this, Wp, Dp.r.Up())), this.oblique = ((0, Zp.n)(this, cp), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L758-L843` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L586-L587) · [Before (L758-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L758-L843)

```diff
-         class ww {
-           constructor() {
-             this.refreshToken = null, this.accessToken = null, this.expirationTime = null
-           }
-           get isExpired() {
-             return !this.expirationTime || Date.now() > this.expirationTime - 3e4
-           }
-           updateFromServerResponse(TT) {
-             UT(TT.idToken, "internal-error"), UT("undefined" !== typeof TT.idToken, "internal-error"), UT("undefined" !== typeof TT.refreshToken, "internal-error");
-             const wT = "expiresIn" in TT && "undefined" !== typeof TT.expiresIn ? Number(TT.expiresIn) : function(TT) {
-               const wT = ZT(TT);
-               return UT(wT, "internal-error"), UT("undefined" !== typeof wT.exp, "internal-error"), UT("undefined" !== typeof wT.iat, "internal-error"), Number(wT.exp) - Number(wT.iat)
-             }(TT.idToken);
-             this.updateTokensAndExpiration(TT.idToken, TT.refreshToken, wT)
-           }
-           async getToken(TT) {
- ... (70 more removed lines; see GitHub link above)
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L845-L849` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L589-L590) · [Before (L845-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L845-L849)

```diff
- 
-         function Nw(TT, wT) {
-           UT("string" === typeof TT || "undefined" === typeof TT, "internal-error", {
-             appName: wT
-           })
+         hasStateStored() {
+           return !!this._stateStored
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L851-L973` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L592-L593) · [Before (L851-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L851-L973)

```diff
-         class dw {
-           constructor(TT) {
-             var {
-               uid: wT,
-               auth: NT,
-               stsTokenManager: dT
-             } = TT, yT = rT(TT, ["uid", "auth", "stsTokenManager"]);
-             this.providerId = "firebase", this.proactiveRefresh = new tT(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = wT, this.auth = NT, this.stsTokenManager = dT, this.accessToken = dT.accessToken, this.displayName = yT.displayName || null, this.ema … [truncated]
-           }
-           async getIdToken(TT) {
-             const wT = await IT(this, this.stsTokenManager.getToken(this.auth, TT));
-             return UT(wT, this.auth, "internal-error"), this.accessToken !== wT && (this.accessToken = wT, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), wT
-           }
-           getIdTokenResult(TT) {
-             return OT(this, TT)
-           }
- ... (107 more removed lines; see GitHub link above)
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L975-L980` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L595-L596) · [Before (L975-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L975-L980)

```diff
-         const yw = new Map;
- 
-         function rw(TT) {
-           bT(TT instanceof Function, "Expected a class definition");
-           let wT = yw.get(TT);
-           return wT ? (bT(wT instanceof TT, "Instance stored in cache mismatched with class"), wT) : (wT = new TT, yw.set(TT, wT), wT)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L982-L1000` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L598-L599) · [Before (L982-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L982-L1000)

```diff
-         class xw {
-           constructor() {
-             this.type = "NONE", this.storage = {}
-           }
-           async _isAvailable() {
-             return !0
-           }
-           async _set(TT, wT) {
-             this.storage[TT] = wT
-           }
-           async _get(TT) {
-             const wT = this.storage[TT];
-             return void 0 === wT ? null : wT
-           }
-           async _remove(TT) {
-             delete this.storage[TT]
- ... (3 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Xb"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1002-L1006` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L601-L605) · [Before (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1002-L1006)

```diff
-         xw.type = "NONE";
-         const Yw = xw;
- 
-         function Gw(TT, wT, NT) {
-           return `firebase:${TT}:${wT}:${NT}`
+         toString(pp) {
+           let op = "Name: " + this.name;
+           if (op += ", type: " + this.getClassName(), this.animations)
+             for (let gp = 0; gp < this.animations.length; gp++) op += ", animation[0]: " + this.animations[gp].toString(pp);
+           return op
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1008-L1082` → after: `L607-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L607-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L607-L609) · [Before (L1008-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1008-L1082)

```diff
-         class ow {
-           constructor(TT, wT, NT) {
-             this.persistence = TT, this.auth = wT, this.userKey = NT;
-             const {
-               config: dT,
-               name: yT
-             } = this.auth;
-             this.fullUserKey = Gw(this.userKey, dT.apiKey, yT), this.fullPersistenceKey = Gw("persistence", dT.apiKey, yT), this.boundEventHandler = wT._onStorageEvent.bind(wT), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
-           }
-           setCurrentUser(TT) {
-             return this.persistence._set(this.fullUserKey, TT.toJSON())
-           }
-           async getCurrentUser() {
-             const TT = await this.persistence._get(this.fullUserKey);
-             return TT ? dw._fromJSON(this.auth, TT) : null
-           }
- ... (59 more removed lines; see GitHub link above)
+         applyVerticalCorrection() {
+           const pp = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -pp.x : pp.x
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1084-L1087` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L611-L612) · [Before (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1084-L1087)

```diff
- 
-         function hw() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return /firefox\//i.test(TT)
+         get globalPosition() {
+           return this._globalPosition
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1089-L1092` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L614-L615) · [Before (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1089-L1092)

```diff
- 
-         function mw() {
-           const TT = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)()).toLowerCase();
-           return TT.includes("safari/") && !TT.includes("chrome/") && !TT.includes("crios/") && !TT.includes("android")
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1094-L1097` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L617-L618) · [Before (L1094-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1094-L1097)

```diff
- 
-         function Ww() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return /crios\//i.test(TT)
+         isActiveMesh(pp) {
+           return -1 !== this._activeMeshes.indexOf(pp)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1099-L1102` → after: `L620-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L620-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L620-L625) · [Before (L1099-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1099-L1102)

```diff
- 
-         function Bw() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return /iemobile/i.test(TT)
+         isReady() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (pp)
+             for (const op of this._postProcesses)
+               if (op && !op.isReady()) return !1;
+           return super.isReady(pp)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1104-L1107` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L627-L628) · [Before (L1104-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1104-L1107)

```diff
- 
-         function Fw() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return /android/i.test(TT)
+         _initCache() {
+           super._initCache(), this._cache.position = new Dp.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Dp.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1109-L1112` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L630-L631) · [Before (L1109-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1109-L1112)

```diff
- 
-         function Rw() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return /blackberry/i.test(TT)
+         _updateCache(pp) {
+           pp || super._updateCache(), this._cache.position.Ix(this.position), this._cache.upVector.Ix(this.upVector)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1114-L1117` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L633-L634) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1114-L1117)

```diff
- 
-         function Sw() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return /webos/i.test(TT)
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1119-L1122` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L636-L637) · [Before (L1119-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1119-L1122)

```diff
- 
-         function Aw() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return /iphone|ipad|ipod/i.test(TT) || /macintosh/i.test(TT) && /mobile/i.test(TT)
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1124-L1127` → after: `L639-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L639-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L639-L644) · [Before (L1124-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1124-L1127)

```diff
- 
-         function Dw() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.N)();
-           return Aw(TT) || Fw(TT) || Sw(TT) || Rw(TT) || /windows phone/i.test(TT) || Bw(TT)
+         _isSynchronizedProjectionMatrix() {
+           const op = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let gp = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === op;
+           if (!gp) return !1;
+           const Zp = this.kU();
+           return this.mode === pp.PERSPECTIVE_CAMERA ? gp = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === Zp.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (gp = this._cache.orthoLeft == … [truncated]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1129-L1140` → after: `L646-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L646-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L646-L673) · [Before (L1129-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1129-L1140)

```diff
- 
-         function Mw(TT) {
-           let wT, NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-           switch (TT) {
-             case "Browser":
-               wT = Vw((0, dT.N)());
-               break;
-             case "Worker":
-               wT = `${Vw((0,dT.N)())}-${TT}`;
-               break;
-             default:
-               wT = TT
+         attachControl(pp, op) {}
+         detachControl(pp) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== pp.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         }
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
+         }
+         get rigCameras() {
+           return this._rigCameras
+         }
+         get rigPostProcess() {
+           return this._rigPostProcess
+         }
+         _getFirstPostProcess() {
+           for (let pp = 0; pp < this._postProcesses.length; pp++)
+ ... (12 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1145-L1146` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L676-L678) · [Before (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1145-L1146)

```diff
-         async function uw(TT, wT) {
-           return qT(TT, "GET", "/v2/recaptchaConfig", PT(TT, wT))
+         attachPostProcess(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !pp.isReusable() && this._postProcesses.indexOf(pp) > -1 ? (Bp.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == op || op < 0 ? this._postProcesses.push(pp) : null === this._postProcesses[op] ? this._postProcesses[op] = pp : … [truncated]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1148-L1150` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L680-L681) · [Before (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1148-L1150)

```diff
- 
-         function fw(TT) {
-           return void 0 !== TT && void 0 !== TT.getResponse
+         detachPostProcess(pp) {
+           const op = this._postProcesses.indexOf(pp); - 1 !== op && (this._postProcesses[op] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.LZp(), this._cascadePostProcessesToRigCams()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1152-L1154` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L683-L684) · [Before (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1152-L1154)

```diff
- 
-         function kw(TT) {
-           return void 0 !== TT && void 0 !== TT.enterprise
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1156-L1174` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L686-L687) · [Before (L1156-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1156-L1174)

```diff
-         class Xw {
-           constructor(TT) {
-             if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === TT.recaptchaKey) throw new Error("recaptchaKey undefined");
-             this.siteKey = TT.recaptchaKey.split("/")[3], this.emailPasswordEnabled = TT.recaptchaEnforcementState.some((TT => "EMAIL_PASSWORD_PROVIDER" === TT.provider && "OFF" !== TT.enforcementState))
-           }
-         }
- 
-         function Uw(TT) {
-           return new Promise(((wT, NT) => {
-             const dT = document.createElement("script");
-             dT.setAttribute("src", TT), dT.onload = wT, dT.onerror = TT => {
-                 const wT = uT("internal-error");
-                 wT.customData = TT, NT(wT)
-               }, dT.type = "text/javascript", dT.charset = "UTF-8",
-               function() {
-                 var TT, wT;
- ... (3 more removed lines; see GitHub link above)
+         _getViewMatrix() {
+           return Dp.c.Identity()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1176-L1178` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L689-L690) · [Before (L1176-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1176-L1178)

```diff
- 
-         function lw(TT) {
-           return `__${TT}${Math.floor(1e6*Math.random())}`
+         getViewMatrix(pp) {
+           return !pp && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.rK().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1180-L1233` → after: `L692-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L692-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L692-L711) · [Before (L1180-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1180-L1233)

```diff
-         class bw {
-           constructor(TT) {
-             this.type = "recaptcha-enterprise", this.auth = Ew(TT)
-           }
-           async verify() {
-             let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
-               wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- 
-             function NT(wT, NT, dT) {
-               const yT = window.grecaptcha;
-               kw(yT) ? yT.enterprise.ready((() => {
-                 yT.enterprise.execute(wT, {
-                   action: TT
-                 }).then((TT => {
-                   NT(TT)
-                 })).catch((() => {
- ... (38 more removed lines; see GitHub link above)
+         freezeProjectionMatrix(pp) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== pp && (this._projectionMatrix = pp)
+         }
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
+         }
+         getProjectionMatrix(op) {
+           if (this._doNotComputeProjectionMatrix || !op && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const gp = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = gp, this._refreshFrustumPlanes = !0;
+           const Zp = this.kU(),
+             Tp = this.rK(),
+             zp = Zp.Bx;
+           if (this.mode === pp.PERSPECTIVE_CAMERA) {
+             let op;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Zp.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), op = Tp.useRightHandedSystem ? Dp.c.PerspectiveFovRHToRef … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1236-L1258` → after: `L715-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L715-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L715-L729) · [Before (L1236-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1236-L1258)

```diff
-         async function gw(TT, wT, NT) {
-           let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-           const yT = new bw(TT);
-           let rT;
-           try {
-             rT = await yT.verify(NT)
-           } catch (YT) {
-             rT = await yT.verify(NT, !0)
-           }
-           const xT = Object.assign({}, wT);
-           return dT ? Object.assign(xT, {
-             captchaResp: rT
-           }) : Object.assign(xT, {
-             captchaResponse: rT
-           }), Object.assign(xT, {
-             clientType: "CLIENT_TYPE_WEB"
- ... (7 more removed lines; see GitHub link above)
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+         }
+         _computeObliqueDistance(pp) {
+           return (this.radius || (this.target ? Dp.r.Distance(this.position, this.target) : this.position.length())) + pp
+         }
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? bp.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = bp.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+         }
+         isInFrustum(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), op && this.rigCameras.length > 0) {
+             let op = !1;
+             for (const gp of this.rigCameras) gp._updateFrustumPlanes(), op = op || pp.isInFrustum(gp._frustumPlanes);
+             return op
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1260-L1271` → after: `L731-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L731-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L731-L758) · [Before (L1260-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1260-L1271)

```diff
-           pushCallback(TT, wT) {
-             const NT = wT => new Promise(((NT, dT) => {
-               try {
-                 NT(TT(wT))
-               } catch (yT) {
-                 dT(yT)
-               }
-             }));
-             NT.onAbort = wT, this.queue.push(NT);
-             const dT = this.queue.length - 1;
-             return () => {
-               this.queue[dT] = () => Promise.resolve()
+           return pp.isInFrustum(this._frustumPlanes)
+         }
+         isCompletelyInFrustum(pp) {
+           return this._updateFrustumPlanes(), pp.isCompletelyInFrustum(this._frustumPlanes)
+         }
+         getForwardRay() {
+           throw (0, Ip.h)("Ray")
+         }
+         getForwardRayToRef(pp) {
+           throw (0, Ip.h)("Ray")
+         }
+         dispose(op) {
+           let gp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.rK().stopAnimation(this), this.rK().removeCamera … [truncated]
+             const pp = this._rigCameras.pop();
+             pp && pp.dispose()
+ ... (12 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1274-L1286` → after: `L761-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L761-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L761-L787) · [Before (L1274-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1274-L1286)

```diff
-           async runMiddleware(TT) {
-             if (this.auth.currentUser === TT) return;
-             const wT = [];
-             try {
-               for (const NT of this.queue) await NT(TT), NT.onAbort && wT.push(NT.onAbort)
-             } catch (NT) {
-               wT.reverse();
-               for (const TT of wT) try {
-                 TT()
-               } catch (dT) {}
-               throw this.auth._errorFactory.create("login-blocked", {
-                 originalMessage: null === NT || void 0 === NT ? void 0 : NT.message
-               })
+           let Zp = this.customRenderTargets.length;
+           for (; --Zp >= 0;) this.customRenderTargets[Zp].dispose();
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.rK().kU().releaseRenderPassId(this.renderPassId), super.dispose(op, gp)
+         }
+         get isLeftCamera() {
+           return this._isLeftCamera
+         }
+         get isRightCamera() {
+           return this._isRightCamera
+         }
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
+         }
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1290-L1331` → after: `L798-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L798-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L798-L919) · [Before (L1290-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1290-L1331)

```diff
-         class Lw {
-           constructor(TT, wT, NT, dT) {
-             this.app = TT, this.heartbeatServiceProvider = wT, this.appCheckServiceProvider = NT, this.config = dT, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new iw(this), this.idTokenSubscription = new  … [truncated]
-               appVerificationDisabledForTesting: !1
-             }, this.frameworks = [], this.name = TT.name, this.clientVersion = dT.sdkClientVersion
-           }
-           _initializeWithPersistence(TT, wT) {
-             return wT && (this._popupRedirectResolver = rw(wT)), this._initializationPromise = this.queue((async () => {
-               var NT, dT;
-               if (!this._deleted && (this.persistenceManager = await ow.create(this, TT), !this._deleted)) {
-                 if (null === (NT = this._popupRedirectResolver) || void 0 === NT ? void 0 : NT._shouldInitProactively) try {
-                   await this._popupRedirectResolver._initialize(this)
-                 } catch (yT) {}
-                 await this.initializeCurrentUser(wT), this.lastNotifiedUid = (null === (dT = this.currentUser) || void 0 === dT ? void 0 : dT.uid) || null, this._deleted || (this._isInitialized = !0)
-               }
-             })), this._initializationPromise
- ... (26 more removed lines; see GitHub link above)
+         _setRigMode(pp) {}
+         _getVRProjectionMatrix() {
+           return Dp.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.kU().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+         }
+         setCameraRigParameter(pp, op) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[pp] = op, "interaxialDistance" === pp && (this._cameraRigParams.stereoHalfAngle = op / .0637 * (Math.PI / 180))
+         }
+         createRigCamera(pp, op) {
+           return null
+         }
+         _updateRigCameras() {
+           for (let pp = 0; pp < this._rigCameras.length; pp++) this._rigCameras[pp].minZ = this.minZ, this._rigCameras[pp].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[pp].fov = this.fov, this._rigCameras[pp].upVector.Ix(this.upVector);
+           this.cameraRigMode === pp.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
+         }
+         _setupInputs() {}
+         serialize() {
+ ... (106 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1333-L1340` → after: `L921-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L921-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L921-L932) · [Before (L1333-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1333-L1340)

```diff
-             return UT(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === dT._redirectEventId ? this.directlySetCurrentUser(dT) : this.reloadAndSetCurrentUserOrClear(dT … [truncated]
-           }
-           async tryRedirectSignIn(TT) {
-             let wT = null;
-             try {
-               wT = await this._popupRedirectResolver._completeRedirectFn(this, TT, !0)
-             } catch (NT) {
-               await this._setRedirectUser(null)
+           },
+           metadata: zp
+         }, Xp, mp), (0, Zp.j)(null, null, gp, {
+           kind: "field",
+           name: "_upVector",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "_upVector" in pp,
+             get: pp => pp._upVector,
+             set: (pp, op) => {
+               pp._upVector = op
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1342-L1348` → after: `L934-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L934-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L934-L945) · [Before (L1342-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1342-L1348)

```diff
-             return wT
-           }
-           async reloadAndSetCurrentUserOrClear(TT) {
-             try {
-               await HT(TT)
-             } catch (wT) {
-               if ("auth/network-request-failed" !== (null === wT || void 0 === wT ? void 0 : wT.code)) return this.directlySetCurrentUser(null)
+           },
+           metadata: zp
+         }, Wp, cp), (0, Zp.j)(null, null, dp, {
+           kind: "field",
+           name: "fov",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "fov" in pp,
+             get: pp => pp.fov,
+             set: (pp, op) => {
+               pp.fov = op
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1350-L1387` → after: `L947-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L947-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L947-L958) · [Before (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1350-L1387)

```diff
-             return this.directlySetCurrentUser(TT)
-           }
-           useDeviceLanguage() {
-             this.languageCode = function() {
-               if ("undefined" === typeof navigator) return null;
-               const TT = navigator;
-               return TT.languages && TT.languages[0] || TT.language || null
-             }()
-           }
-           async _delete() {
-             this._deleted = !0
-           }
-           async updateCurrentUser(TT) {
-             const wT = TT ? (0, dT.J)(TT) : null;
-             return wT && UT(wT.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(wT && wT._clone(this))
-           }
- ... (22 more removed lines; see GitHub link above)
+           },
+           metadata: zp
+         }, Gp, wp), (0, Zp.j)(null, null, Vp, {
+           kind: "field",
+           name: "projectionPlaneTilt",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "projectionPlaneTilt" in pp,
+             get: pp => pp.projectionPlaneTilt,
+             set: (pp, op) => {
+               pp.projectionPlaneTilt = op
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1389-L1414` → after: `L960-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L960-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L960-L971) · [Before (L1389-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1389-L1414)

```diff
-           }
-           _getRecaptchaConfig() {
-             return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
-           }
-           _getPersistence() {
-             return this.assertedPersistence.persistence.type
-           }
-           _updateErrorMap(TT) {
-             this._errorFactory = new dT.h("auth", "Firebase", TT())
-           }
-           onAuthStateChanged(TT, wT, NT) {
-             return this.registerStateListener(this.authStateSubscription, TT, wT, NT)
-           }
-           beforeAuthStateChanged(TT, wT) {
-             return this.beforeStateQueue.pushCallback(TT, wT)
-           }
- ... (10 more removed lines; see GitHub link above)
+           },
+           metadata: zp
+         }, Pp, Hp), (0, Zp.j)(null, null, vp, {
+           kind: "field",
+           name: "minZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "minZ" in pp,
+             get: pp => pp.minZ,
+             set: (pp, op) => {
+               pp.minZ = op
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1416-L1424` → after: `L973-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L973-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L973-L984) · [Before (L1416-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1416-L1424)

```diff
-           }
-           async _setRedirectUser(TT, wT) {
-             const NT = await this.getOrInitRedirectPersistenceManager(wT);
-             return null === TT ? NT.removeCurrentUser() : NT.setCurrentUser(TT)
-           }
-           async getOrInitRedirectPersistenceManager(TT) {
-             if (!this.redirectPersistenceManager) {
-               const wT = TT && rw(TT) || this._popupRedirectResolver;
-               UT(wT, this, "argument-error"), this.redirectPersistenceManager = await ow.create(this, [rw(wT._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
+           },
+           metadata: zp
+         }, Yp, xp), (0, Zp.j)(null, null, Sp, {
+           kind: "field",
+           name: "maxZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "maxZ" in pp,
+             get: pp => pp.maxZ,
+             set: (pp, op) => {
+               pp.maxZ = op
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1426-L1502` → after: `L986-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L986-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L986-L1097) · [Before (L1426-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1426-L1502)

```diff
-             return this.redirectPersistenceManager
-           }
-           async _redirectUserForId(TT) {
-             var wT, NT;
-             return this._isInitialized && await this.queue((async () => {})), (null === (wT = this._currentUser) || void 0 === wT ? void 0 : wT._redirectEventId) === TT ? this._currentUser : (null === (NT = this.redirectUser) || void 0 === NT ? void 0 : NT._redirectEventId) === T … [truncated]
-           }
-           async _persistUserIfCurrent(TT) {
-             if (TT === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(TT)))
-           }
-           _notifyListenersIfCurrent(TT) {
-             TT === this.currentUser && this.notifyAuthListeners()
-           }
-           _key() {
-             return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
-           }
-           _startProactiveRefresh() {
- ... (61 more removed lines; see GitHub link above)
+           },
+           metadata: zp
+         }, Qp, Ep), (0, Zp.j)(null, null, Ap, {
+           kind: "field",
+           name: "layerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "layerMask" in pp,
+             get: pp => pp.layerMask,
+             set: (pp, op) => {
+               pp.layerMask = op
+             }
+           },
+           metadata: zp
+         }, hp, tp), (0, Zp.j)(null, null, yp, {
+ ... (96 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1504-L1506` → after: `L1099-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1099-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1099-L1103) · [Before (L1504-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1504-L1506)

```diff
- 
-         function Ew(TT) {
-           return (0, dT.J)(TT)
+       }
+       removeByType(pp) {
+         for (const op in this.attached) {
+           const gp = this.attached[op];
+           gp.getClassName() === pp && (gp.detachControl(), gp.camera = null, delete this.attached[op], this.rebuildInputCheck())
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1508-L1510` → after: `L1105-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1105-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1105-L1156) · [Before (L1508-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1508-L1510)

```diff
-         class iw {
-           constructor(TT) {
-             this.auth = TT, this.observer = null, this.addObserver = (0, dT.x)((TT => this.observer = TT))
+       }
+       _addCheckInputs(pp) {
+         const op = this.checkInputs;
+         return () => {
+           op(), pp()
+         }
+       }
+       attachInput(pp) {
+         this.attachedToElement && pp.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           pp = !zp.c.ForceAttachControlToAlwaysPreventDefault && pp, this.attachedToElement = !0, this.noPreventDefault = pp;
+           for (const op in this.attached) this.attached[op].attachControl(pp)
+         }
+ ... (36 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1512-L1513` → after: `L1158-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1158-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1158-L1164) · [Before (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1512-L1513)

```diff
-           get next() {
-             return UT(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
+         } else
+           for (const gp in this.attached) {
+             const op = Op[this.attached[gp].getClassName()];
+             if (op) {
+               const Zp = Tp.d.Parse((() => new op), pp, null);
+               this.remove(this.attached[gp]), this.add(Zp)
+             }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1516-L1527` → after: `L1247-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1247-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1247-L1253) · [Before (L1516-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1516-L1527)

```diff
- 
-         function Kw(TT, wT) {
-           const NT = (0, yT.w)(TT, "auth");
-           if (NT.isInitialized()) {
-             const TT = NT.getImmediate(),
-               yT = NT.getOptions();
-             if ((0, dT.z)(yT, null !== wT && void 0 !== wT ? wT : {})) return TT;
-             MT(TT, "already-initialized")
-           }
-           return NT.initialize({
-             options: wT
-           })
+       }
+       getEntries(pp, op, gp) {
+         const Zp = [],
+           Tp = this.inputMap;
+         for (let zp = 0; zp < Tp.length; zp++) {
+           const Op = Tp[zp];
+           Op.source === pp && Op.interaction === op && this._entryConditionsMatch(Op, gp) && Zp.push(Op)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1529-L1575` → after: `L1255-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1255-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1255-L1321) · [Before (L1529-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1529-L1575)

```diff
- 
-         function jw(TT, wT, NT) {
-           const dT = Ew(TT);
-           UT(dT._canInitEmulator, dT, "emulator-config-failed"), UT(/^https?:\/\//.test(wT), dT, "invalid-emulator-scheme");
-           const yT = !!(null === NT || void 0 === NT ? void 0 : NT.disableWarnings),
-             rT = Pw(wT),
-             {
-               host: xT,
-               port: YT
-             } = function(TT) {
-               const wT = Pw(TT),
-                 NT = /(\/\/)?([^?#/]+)/.exec(TT.substr(wT.length));
-               if (!NT) return {
-                 host: "",
-                 port: null
-               };
- ... (31 more removed lines; see GitHub link above)
+         return Zp
+       }
+       addEntry(pp) {
+         const op = this._entrySpecificity(pp);
+         let gp = this.inputMap.length;
+         for (let Zp = 0; Zp < this.inputMap.length; Zp++)
+           if (this._entrySpecificity(this.inputMap[Zp]) < op) {
+             gp = Zp;
+             break
+           } this.inputMap.splice(gp, 0, pp)
+       }
+       setInteraction(pp, op, gp) {
+         const Zp = this.resolveInteraction(pp, op);
+         return Zp && this._entryCoversAllConditionsOf(Zp, op) ? (Zp.interaction = gp, !0) : (this.addEntry({
+           source: pp,
+           ...op ?? {},
+ ... (51 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1577-L1579` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1323) · [Before (L1577-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1577-L1579)

```diff
-             "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
-             "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", TT) : TT())
-           }()
+             return !("modifiers" in op) || this._entryModifiersMatch(pp.modifiers, op.modifiers)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1581-L1584` → after: `L1325-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1325-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1325-L1396) · [Before (L1581-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1581-L1584)

```diff
- 
-         function Pw(TT) {
-           const wT = TT.indexOf(":");
-           return wT < 0 ? "" : TT.substr(0, wT + 1)
+       }
+       _entrySpecificity(pp) {
+         let op = 0;
+         return "button" in pp && void 0 !== pp.button && op++, "key" in pp && void 0 !== pp.key && op++, "touchCount" in pp && void 0 !== pp.touchCount && op++, "modifiers" in pp && pp.modifiers && op++, op
+       }
+       _matchModifiers(pp, op) {
+         return !pp || (void 0 === pp.ctrl || pp.ctrl === (op?.ctrl ?? !1)) && ((void 0 === pp.shift || pp.shift === (op?.shift ?? !1)) && (void 0 === pp.alt || pp.alt === (op?.alt ?? !1)))
+       }
+       _entryModifiersMatch(pp, op) {
+         if (!op) return !pp;
+         return void 0 !== op.ctrl || void 0 !== op.shift || void 0 !== op.alt ? (void 0 === op.ctrl || pp?.ctrl === op.ctrl) && ((void 0 === op.shift || pp?.shift === op.shift) && (void 0 === op.alt || pp?.alt === op.alt)) : !pp || void 0 === pp.ctrl && void 0 === pp.shift && voi … [truncated]
+       }
+     }
+   },
+   42569: (pp, op, gp) => {
+     gp.d(op, {
+ ... (56 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1586-L1590` → after: `L1398-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1398-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1398-L1399) · [Before (L1586-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1586-L1590)

```diff
- 
-         function qw(TT) {
-           if (!TT) return null;
-           const wT = Number(TT);
-           return isNaN(wT) ? null : wT
+         set inertia(pp) {
+           this._targetInertia = pp, this.movement && (this.movement.panInertia = pp, this.movement.rotationInertia = pp)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1592-L1606` → after: `L1401-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1401-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1401-L1414) · [Before (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1592-L1606)

```diff
-         class zw {
-           constructor(TT, wT) {
-             this.providerId = TT, this.signInMethod = wT
-           }
-           toJSON() {
-             return lT("not implemented")
-           }
-           _getIdTokenResponse(TT) {
-             return lT("not implemented")
-           }
-           _linkToIdToken(TT, wT) {
-             return lT("not implemented")
-           }
-           _getReauthenticationResolver(TT) {
-             return lT("not implemented")
+         constructor(pp, op, gp) {
+           super(pp, op, gp, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Op.r(0, 0, 0), this.cameraRotation = new Op.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Zp.n)(this, Cp, !1), this.rotation = (( … [truncated]
+         }
+         getFrontPosition(pp) {
+           this.getWorldMatrix();
+           const op = Op.l.Gy[0],
+             gp = Op.l.Gy[1];
+           return gp.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(gp, op), op.scaleInPlace(pp), this.globalPosition.add(op)
+         }
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const pp = this.lockedTarget;
+             pp.computeWorldMatrix().getTranslationToRef(pp.absolutePosition)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1609-L1610` → after: `L1427-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1427-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1427-L1430) · [Before (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1609-L1610)

```diff
-         async function sw(TT, wT) {
-           return qT(TT, "POST", "/v1/accounts:resetPassword", PT(TT, wT))
+         _updateCache(pp) {
+           pp || super._updateCache();
+           const op = this._getLockedTargetPosition();
+           op ? this._cache.lockedTarget ? this._cache.lockedTarget.Ix(op) : this._cache.lockedTarget = op.clone() : this._cache.lockedTarget = null, this._cache.rotation.Ix(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.Ix(this.rotationQuaternion)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1612-L1613` → after: `L1432-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1432-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1432-L1435) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1612-L1613)

```diff
-         async function aw(TT, wT) {
-           return qT(TT, "POST", "/v1/accounts:update", wT)
+         _isSynchronizedViewMatrix() {
+           if (!super._isSynchronizedViewMatrix()) return !1;
+           const pp = this._getLockedTargetPosition();
+           return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(pp) : !pp) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1615-L1616` → after: `L1437-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1437-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1437-L1439) · [Before (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1615-L1616)

```diff
-         async function pw(TT, wT) {
-           return sT(TT, "POST", "/v1/accounts:signInWithPassword", PT(TT, wT))
+         _computeLocalCameraSpeed() {
+           const pp = this.kU();
+           return this.speed * Math.sqrt(pp.getDeltaTime() / (100 * pp.getFps()))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1618-L1619` → after: `L1441-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1441-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1441-L1444) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1618-L1619)

```diff
-         async function nw(TT, wT) {
-           return qT(TT, "POST", "/v1/accounts:sendOobCode", PT(TT, wT))
+         setTarget(pp) {
+           this.upVector.normalize(), this._initialFocalDistance = pp.subtract(this.position).length(), this.position.z === pp.z && (this.position.z += Dp.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.rK().useRightHandedSystem ? Op.c.LookAtRHT … [truncated]
+           const op = this.rotationQuaternion || jp;
+           Op.d.FromRotationMatrixToRef(bp, op), op.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1621-L1622` → after: `L1446-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1446-L1447) · [Before (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1621-L1622)

```diff
-         async function vw(TT, wT) {
-           return nw(TT, wT)
+         get target() {
+           return this.getTarget()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1624-L1625` → after: `L1449-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1449-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1449-L1450) · [Before (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1624-L1625)

```diff
-         async function Jw(TT, wT) {
-           return nw(TT, wT)
+         set target(pp) {
+           this.setTarget(pp)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1627-L1630` → after: `L1452-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1452-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1452-L1478) · [Before (L1627-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1627-L1630)

```diff
-         class Ow extends zw {
-           constructor(TT, wT, NT) {
-             let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-             super("password", NT), this._email = TT, this._password = wT, this._tenantId = dT
+         getTarget() {
+           return this._currentTarget
+         }
+         _decideIfNeedsToMove() {
+           return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
+         }
+         _updatePosition() {
+           if (this.parent) return this.parent.getWorldMatrix().invertToRef(Op.l.Matrix[0]), Op.r.TransformNormalToRef(this.cameraDirection, Op.l.Matrix[0], Op.l.Gy[0]), this._deferredPositionUpdate.addInPlace(Op.l.Gy[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
+           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.Ix(this._deferredPositionUpdate)
+         }
+         _checkInputs() {
+           const pp = this.movement,
+             op = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
+           pp.panAccumulatedPixels.addInPlace(this.cameraDirection), pp.rotationAccumulatedPixels.x += this.cameraRotation.x, pp.rotationAccumulatedPixels.y += this.cameraRotation.y, pp.computeCurrentFrameDeltas(), this.cameraDirection.Ix(pp.panDeltaCurrentFrame), this.cameraRotat … [truncated]
+           const gp = this.speed * this._panningEpsilon;
+           !op && Math.abs(this.cameraDirection.x) < gp && Math.abs(this.cameraDirection.y) < gp && Math.abs(this.cameraDirection.z) < gp && (this.cameraDirection.FQ(0), pp.resetPanVelocity());
+ ... (11 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1632-L1633` → after: `L1480-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1480-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1480-L1494) · [Before (L1632-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1632-L1633)

```diff
-           static _fromEmailAndPassword(TT, wT) {
-             return new Ow(TT, wT, "password")
+           this.cameraDirection.FQ(0), this.cameraRotation.set(0, 0), super._checkInputs()
+         }
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Op.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+         }
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return Op.r.TransformNormalToRef(Op.r.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+         }
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
+         }
+         _computeViewMatrix(pp, op, gp) {
+           if (this.rK().useRightHandedSystem ? Op.c.LookAtRHToRef(pp, op, gp, this._viewMatrix) : Op.c.LookAtLHToRef(pp, op, gp, this._viewMatrix), this.parent) {
+             const pp = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(pp, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1635-L1636` → after: `L1496-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1496-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1496-L1500) · [Before (L1635-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1635-L1636)

```diff
-           static _fromEmailAndCode(TT, wT) {
-             return new Ow(TT, wT, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+         }
+         createRigCamera(op, gp) {
+           if (this.cameraRigMode !== zp.c.RIG_MODE_NONE) {
+             const gp = new pp(op, this.position.clone(), this.rK());
+             return gp.isRigCamera = !0, gp.rigParent = this, this.cameraRigMode === zp.c.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Op.d), gp._cameraRigParams = {}, gp.rotationQuaternion = new Op.d), gp.mode = this.mode, gp.orthoLeft = this.orthoLef … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1638-L1643` → after: `L1502-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1502-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1502-L1516) · [Before (L1638-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1638-L1643)

```diff
-           toJSON() {
-             return {
-               email: this._email,
-               password: this._password,
-               signInMethod: this.signInMethod,
-               tenantId: this._tenantId
+           return null
+         }
+         _updateRigCameras() {
+           const pp = this._rigCameras[0],
+             op = this._rigCameras[1];
+           switch (this.computeWorldMatrix(), this.cameraRigMode) {
+             case zp.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case zp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case zp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case zp.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case zp.c.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const gp = this.cameraRigMode === zp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 Zp = this.cameraRigMode === zp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * gp, pp), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Zp, op);
+               break
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1646-L1650` → after: `L1521-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1521-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1521-L1542) · [Before (L1646-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1646-L1650)

```diff
-           static fromJSON(TT) {
-             const wT = "string" === typeof TT ? JSON.parse(TT) : TT;
-             if ((null === wT || void 0 === wT ? void 0 : wT.email) && (null === wT || void 0 === wT ? void 0 : wT.password)) {
-               if ("password" === wT.signInMethod) return this._fromEmailAndPassword(wT.email, wT.password);
-               if ("emailLink" === wT.signInMethod) return this._fromEmailAndCode(wT.email, wT.password, wT.tenantId)
+           super._updateRigCameras()
+         }
+         _getRigCamPositionAndTarget(op, gp) {
+           this.getTarget().subtractToRef(this.position, pp._TargetFocalPoint), pp._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
+           const Zp = pp._TargetFocalPoint.addInPlace(this.position);
+           Op.c.TranslationToRef(-Zp.x, -Zp.y, -Zp.z, pp._TargetTransformMatrix), pp._TargetTransformMatrix.multiplyToRef(Op.c.RotationAxis(gp.upVector, op), pp._RigCamTransformMatrix), Op.c.TranslationToRef(Zp.x, Zp.y, Zp.z, pp._TargetTransformMatrix), pp._RigCamTransformMatrix.m … [truncated]
+         }
+         getClassName() {
+           return "TargetCamera"
+         }
+       }, (() => {
+         const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(qp[Symbol.metadata] ?? null) : void 0;
+         op = [(0, Tp.J)()], gp = [(0, Tp.I)()], Bp = [(0, Tp.J)()], Ip = [(0, Tp.A)("lockedTargetId")], (0, Zp.j)(null, null, op, {
+           kind: "field",
+           name: "updateUpVectorFromRotation",
+           static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1652-L1684` → after: `L1544-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1544-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1544-L1555) · [Before (L1652-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1652-L1684)

```diff
-             return null
-           }
-           async _getIdTokenResponse(TT) {
-             var wT;
-             switch (this.signInMethod) {
-               case "password":
-                 const NT = {
-                   returnSecureToken: !0,
-                   email: this._email,
-                   password: this._password,
-                   clientType: "CLIENT_TYPE_WEB"
-                 };
-                 if (null === (wT = TT._getRecaptchaConfig()) || void 0 === wT ? void 0 : wT.emailPasswordEnabled) {
-                   const wT = await gw(TT, NT, "signInWithPassword");
-                   return pw(TT, wT)
-                 }
- ... (17 more removed lines; see GitHub link above)
+           },
+           metadata: zp
+         }, Cp, ip), (0, Zp.j)(null, null, gp, {
+           kind: "field",
+           name: "rotation",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "rotation" in pp,
+             get: pp => pp.rotation,
+             set: (pp, op) => {
+               pp.rotation = op
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1686-L1705` → after: `L1557-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1557-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1557-L1644) · [Before (L1686-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1686-L1705)

```diff
-           }
-           async _linkToIdToken(TT, wT) {
-             switch (this.signInMethod) {
-               case "password":
-                 return aw(TT, {
-                   idToken: wT,
-                   returnSecureToken: !0,
-                   email: this._email,
-                   password: this._password
-                 });
-               case "emailLink":
-                 return async function(TT, wT) {
-                   return sT(TT, "POST", "/v1/accounts:signInWithEmailLink", PT(TT, wT))
-                 }(TT, {
-                   idToken: wT,
-                   email: this._email,
- ... (4 more removed lines; see GitHub link above)
+           },
+           metadata: zp
+         }, Up, rp), (0, Zp.j)(null, null, Bp, {
+           kind: "field",
+           name: "speed",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "speed" in pp,
+             get: pp => pp.speed,
+             set: (pp, op) => {
+               pp.speed = op
+             }
+           },
+           metadata: zp
+         }, dp, Vp), (0, Zp.j)(null, null, Ip, {
+ ... (72 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1708-L1710` → after: `L1647-L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1647-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1647-L1652) · [Before (L1708-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1708-L1710)

```diff
-           _getReauthenticationResolver(TT) {
-             return this._getIdTokenResponse(TT)
-           }
+           let gp = pp.getWorldMatrix();
+           pp.nonUniformScaling && (Zp.l.Matrix[0].Ix(gp), gp = Zp.l.Matrix[0], gp.setTranslationFromFloats(0, 0, 0), gp.invert(), gp.transposeToRef(Zp.l.Matrix[1]), gp = Zp.l.Matrix[1]), Zp.r.TransformNormalToRef(op, gp, op)
+         };
+         if (pp && Bp(this.pickedMesh, gp), this.ray) {
+           const op = Zp.l.Gy[0].Ix(gp);
+           pp || Bp(this.pickedMesh, op), Zp.r.Dot(op, this.ray.direction) > 0 && gp.negateInPlace()
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1712-L1713` → after: `L1654-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1654-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1654-L1727) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1712-L1713)

```diff
-         async function Cw(TT, wT) {
-           return sT(TT, "POST", "/v1/accounts:signInWithIdp", PT(TT, wT))
+         return gp.normalize(), gp
+       }
+       getTextureCoordinates() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp.i.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(pp)) return null;
+         const op = this.pickedMesh.mZp();
+         if (!op) return null;
+         const gp = this.pickedMesh.getVerticesData(pp);
+         if (!gp) return null;
+         let zp = Zp.n.FromArray(gp, 2 * op[3 * this.faceId]),
+           Op = Zp.n.FromArray(gp, 2 * op[3 * this.faceId + 1]),
+           Dp = Zp.n.FromArray(gp, 2 * op[3 * this.faceId + 2]);
+         return zp = zp.scale(this.bu), Op = Op.scale(this.bv), Dp = Dp.scale(1 - this.bu - this.bv), new Zp.n(zp.x + Op.x + Dp.x, zp.y + Op.y + Dp.y)
+       }
+     }
+   },
+ ... (58 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1715-L1717` → after: `L1729-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1729-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1729-L1982) · [Before (L1715-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1715-L1717)

```diff
-         class Zw extends zw {
-           constructor() {
-             super(...arguments), this.pendingToken = null
+         Tp.r.FromArrayToRef(pp.m, 0, Zp[0]), Tp.r.FromArrayToRef(pp.m, 4, Zp[1]), Tp.r.FromArrayToRef(pp.m, 8, Zp[2]), this._worldMatrix = pp
+       }
+       isInFrustum(pp) {
+         return Op.IsInFrustum(this.vectorsWorld, pp)
+       }
+       isCompletelyInFrustum(pp) {
+         return Op.IsCompletelyInFrustum(this.vectorsWorld, pp)
+       }
+       intersectsPoint(pp) {
+         const op = this.minimumWorld,
+           gp = this.maximumWorld,
+           Zp = op.x,
+           Tp = op.y,
+           Op = op.z,
+           Dp = gp.x,
+           ap = gp.y,
+ ... (238 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1719-L1721` → after: `L1984-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1984-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L1984-L2003) · [Before (L1719-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1719-L1721)

```diff
-           static _fromParams(TT) {
-             const wT = new Zw(TT.providerId, TT.signInMethod);
-             return TT.idToken || TT.accessToken ? (TT.idToken && (wT.idToken = TT.idToken), TT.accessToken && (wT.accessToken = TT.accessToken), TT.nonce && !TT.pendingToken && (wT.nonce = TT.nonce), TT.pendingToken && (wT.pendingToken = TT.pendingToken)) : TT.oauthToken && TT.oa … [truncated]
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(pp)
+       })
+     }
+   },
+   42281: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp
+     });
+     var Zp = gp(42148);
+     let Tp = !1;
+ 
+     function zp() {
+       Tp || (Tp = !0, Zp.ThinEngine.prototype.setAlphaMode = function(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1723-L1756` → after: `L2005-L2175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2005-L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2005-L2175) · [Before (L1723-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1723-L1756)

```diff
-           toJSON() {
-             return {
-               idToken: this.idToken,
-               accessToken: this.accessToken,
-               secret: this.secret,
-               nonce: this.nonce,
-               pendingToken: this.pendingToken,
-               providerId: this.providerId,
-               signInMethod: this.signInMethod
-             }
-           }
-           static fromJSON(TT) {
-             const wT = "string" === typeof TT ? JSON.parse(TT) : TT,
-               {
-                 providerId: NT,
-                 signInMethod: dT
- ... (18 more removed lines; see GitHub link above)
+           return
+         }
+         const Zp = 0 === pp;
+         this._alphaState.setAlphaBlend(!Zp, gp), this._alphaState.setAlphaMode(pp, gp), op || (this.depthCullingState.depthMask = Zp), this._alphaMode[gp] = pp
+       })
+     }
+   },
+   42289: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp
+     });
+     var Zp = gp(42148);
+     let Tp = !1;
+ 
+     function zp() {
+       Tp || (Tp = !0, Zp.ThinEngine.prototype.updateDynamicIndexBuffer = function(pp, op) {
+ ... (155 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1758-L1764` → after: `L2177-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2177-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2177-L2201) · [Before (L1758-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1758-L1764)

```diff
-               requestUri: "http://localhost",
-               returnSecureToken: !0
-             };
-             if (this.pendingToken) TT.pendingToken = this.pendingToken;
-             else {
-               const wT = {};
-               this.idToken && (wT.id_token = this.idToken), this.accessToken && (wT.access_token = this.accessToken), this.secret && (wT.oauth_token_secret = this.secret), wT.providerId = this.providerId, this.nonce && !this.pendingToken && (wT.nonce = this.nonce), TT.postBody =  … [truncated]
+                 samplingModes: Op,
+                 generateMipMaps: op[0].generateMipMaps,
+                 generateDepthBuffer: this._generateDepthBuffer,
+                 generateStencilBuffer: this._generateStencilBuffer,
+                 generateDepthTexture: gp,
+                 depthTextureFormat: Tp,
+                 types: Dp,
+                 formats: ap,
+                 WZp: Zp,
+                 targetTypes: Bp,
+                 faceIndex: Ip,
+                 layerIndex: lp,
+                 layerCounts: bp,
+                 label: this.label
+               },
+               Cp = {
+ ... (9 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1782-L1824` → after: `L2204-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2204-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2204-L2207) · [Before (L1782-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1782-L1824)

```diff
-           static _fromTokenResponse(TT, wT) {
-             return new tw({
-               phoneNumber: TT,
-               temporaryProof: wT
-             })
-           }
-           _getIdTokenResponse(TT) {
-             return async function(TT, wT) {
-               return sT(TT, "POST", "/v1/accounts:signInWithPhoneNumber", PT(TT, wT))
-             }(TT, this._makeVerificationRequest())
-           }
-           _linkToIdToken(TT, wT) {
-             return async function(TT, wT) {
-               const NT = await sT(TT, "POST", "/v1/accounts:signInWithPhoneNumber", PT(TT, wT));
-               if (NT.temporaryProof) throw nT(TT, "account-exists-with-different-credential", NT);
-               return NT
- ... (27 more removed lines; see GitHub link above)
+         } else {
+           const op = {};
+           if (op.generateDepthBuffer = this._generateDepthBuffer, op.generateMipMaps = this.texture?.generateMipMaps ?? !1, op.generateStencilBuffer = this._generateStencilBuffer, op.samplingMode = this.texture?.samplingMode, op.type = this.texture?.type, op.format = this.texture … [truncated]
+           else {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1826` → after: `L2209-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2209-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2209-L2211) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1826)

```diff
-               providerId: this.providerId
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1828-L1843` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2213) · [Before (L1828-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1828-L1843)

```diff
-             return this.params.phoneNumber && (TT.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (TT.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (TT.verificationCode = this.params.verificationCode), this.params.verification … [truncated]
-           }
-           static fromJSON(TT) {
-             "string" === typeof TT && (TT = JSON.parse(TT));
-             const {
-               verificationId: wT,
-               verificationCode: NT,
-               phoneNumber: dT,
-               temporaryProof: yT
-             } = TT;
-             return NT || wT || dT || yT ? new tw({
-               verificationId: wT,
-               verificationCode: NT,
-               phoneNumber: dT,
-               temporaryProof: yT
-             }) : null
+             pp = this._engine.createRenderTargetTexture(gp, op)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1846-L1884` → after: `L2217-L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2217-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2217-L2233) · [Before (L1846-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1846-L1884)

```diff
-         class Qw {
-           constructor(TT) {
-             var wT, NT, yT, rT, xT, YT;
-             const GT = (0, dT.ab)((0, dT.D)(TT)),
-               oT = null !== (wT = GT.apiKey) && void 0 !== wT ? wT : null,
-               VT = null !== (NT = GT.oobCode) && void 0 !== NT ? NT : null,
-               hT = function(TT) {
-                 switch (TT) {
-                   case "recoverEmail":
-                     return "RECOVER_EMAIL";
-                   case "resetPassword":
-                     return "PASSWORD_RESET";
-                   case "signIn":
-                     return "EMAIL_SIGNIN";
-                   case "verifyEmail":
-                     return "VERIFY_EMAIL";
- ... (23 more removed lines; see GitHub link above)
+         return pp
+       }
+       _swapRenderTargetWrapper(pp) {
+         if (this._textures && pp._textures)
+           for (let op = 0; op < this._textures.length; ++op) this._textures[op]._swapAndDie(pp._textures[op], !1), pp._textures[op].isReady = !0;
+         this._depthStencilTexture && pp._depthStencilTexture && (this._depthStencilTexture._swapAndDie(pp._depthStencilTexture), pp._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       }
+       _rebuild() {
+         const pp = this._cloneRenderTargetWrapper();
+         if (pp) {
+           if (this._depthStencilTexture) {
+             const op = this._depthStencilTexture.samplingMode,
+               gp = this._depthStencilTexture.format,
+               Zp = 2 === op || 3 === op || 11 === op;
+             pp.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Zp, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, gp, this._depthStencilTextureLabel)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1886-L1888` → after: `L2235-L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2235-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2235-L2254) · [Before (L1886-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1886-L1888)

```diff
- 
-         function Hw(TT) {
-           return Qw.parseLink(TT)
+       }
+       releaseTextures() {
+         if (this._textures)
+           for (let pp = 0; pp < this._textures.length; ++pp) this._textures[pp].dispose();
+         this._textures = null
+       }
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       }
+     }
+     class ap extends Dp {
+       setDepthStencilTexture(pp) {
+         let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(pp, op), !pp) return;
+         const gp = this._engine,
+           Zp = this._context,
+ ... (4 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1890-L1900` → after: `L2256-L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2256-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2256-L2278) · [Before (L1890-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1890-L1900)

```diff
-         class TN {
-           constructor() {
-             this.providerId = TN.PROVIDER_ID
-           }
-           static credential(TT, wT) {
-             return Ow._fromEmailAndPassword(TT, wT)
-           }
-           static credentialWithLink(TT, wT) {
-             const NT = Qw.parseLink(wT);
-             return UT(NT, "argument-error"), Ow._fromEmailAndCode(TT, NT.code, NT.tenantId)
-           }
+       }
+       constructor(pp, op, gp, Zp, Tp) {
+         super(pp, op, gp, Zp), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Tp
+       }
+       _cloneRenderTargetWrapper() {
+         let pp;
+         return this._colorTextureArray && this._depthStencilTextureArray ? (pp = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), pp.texture.isReady = !0) : pp = super._cloneRenderTargetWrapper(), pp
+       }
+       _swapRenderTargetWrapper(pp) {
+         super._swapRenderTargetWrapper(pp), pp._framebuffer = this._framebuffer, pp._depthStencilBuffer = this._depthStencilBuffer, pp._MSAAFramebuffer = this._MSAAFramebuffer, pp._colorTextureArray = this._colorTextureArray, pp._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       }
+       createDepthStencilTexture() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+ ... (7 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1902-L1915` → after: `L2280-L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2280-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2280-L2309) · [Before (L1902-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1902-L1915)

```diff
-         TN.PROVIDER_ID = "password", TN.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", TN.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
-         class wN {
-           constructor(TT) {
-             this.providerId = TT, this.defaultLanguageCode = null, this.customParameters = {}
-           }
-           setDefaultLanguage(TT) {
-             this.defaultLanguageCode = TT
-           }
-           setCustomParameters(TT) {
-             return this.customParameters = TT, this
-           }
-           getCustomParameters() {
-             return this.customParameters
-           }
+         return super.createDepthStencilTexture(pp, op, gp, Zp, Tp, zp)
+       }
+       shareDepth(pp) {
+         super.shareDepth(pp);
+         const op = this._context,
+           gp = this._depthStencilBuffer,
+           Zp = pp._MSAAFramebuffer || pp._framebuffer,
+           Tp = this._engine;
+         pp._depthStencilBuffer && pp._depthStencilBuffer !== gp && op.deleteRenderbuffer(pp._depthStencilBuffer), pp._depthStencilBuffer = gp;
+         const zp = pp._generateStencilBuffer ? op.DEPTH_STENCIL_ATTACHMENT : op.DEPTH_ATTACHMENT;
+         Tp._bindUnboundFramebuffer(Zp), op.framebufferRenderbuffer(op.FRAMEBUFFER, zp, op.RENDERBUFFER, gp), Tp._bindUnboundFramebuffer(null)
+       }
+       _bindTextureRenderTarget(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           gp = arguments.length > 2 ? arguments[2] : void 0,
+           Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+ ... (14 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1917-L1926` → after: `L2311-L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2311-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2311-L2313) · [Before (L1917-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1917-L1926)

```diff
-         class NN extends wN {
-           constructor() {
-             super(...arguments), this.scopes = []
-           }
-           addScope(TT) {
-             return this.scopes.includes(TT) || this.scopes.push(TT), this
-           }
-           getScopes() {
-             return [...this.scopes]
-           }
+         if (pp._autoMSAAManagement && this._MSAAFramebuffer) {
+           const pp = this._context;
+           Op._bindUnboundFramebuffer(this._MSAAFramebuffer), pp.framebufferRenderbuffer(pp.FRAMEBUFFER, ap, pp.RENDERBUFFER, Tp.getMSAARenderBuffer())
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1928-L1973` → after: `L2315-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2315-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2315-L2456) · [Before (L1928-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1928-L1973)

```diff
-         class dN extends NN {
-           static credentialFromJSON(TT) {
-             const wT = "string" === typeof TT ? JSON.parse(TT) : TT;
-             return UT("providerId" in wT && "signInMethod" in wT, "argument-error"), Zw._fromParams(wT)
-           }
-           credential(TT) {
-             return this._credential(Object.assign(Object.assign({}, TT), {
-               nonce: TT.rawNonce
-             }))
-           }
-           _credential(TT) {
-             return UT(TT.idToken || TT.accessToken, "argument-error"), Zw._fromParams(Object.assign(Object.assign({}, TT), {
-               providerId: this.providerId,
-               signInMethod: this.providerId
-             }))
-           }
- ... (30 more removed lines; see GitHub link above)
+         Op._bindUnboundFramebuffer(Dp)
+       }
+       setTexture(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super.setTexture(pp, op, gp), this._bindTextureRenderTarget(pp, op)
+       }
+       setLayerAndFaceIndices(pp, op) {
+         if (super.setLayerAndFaceIndices(pp, op), !this.textures || !this.layerIndices || !this.faceIndices) return;
+         const gp = this._attachments?.length ?? this.textures.length;
+         for (let Zp = 0; Zp < gp; Zp++) {
+           const pp = this.textures[Zp];
+           pp && (pp.is2DArray || pp.is3D ? this._bindTextureRenderTarget(pp, Zp, this.layerIndices[Zp]) : pp.isCube ? this._bindTextureRenderTarget(pp, Zp, this.faceIndices[Zp]) : this._bindTextureRenderTarget(pp, Zp))
+         }
+       }
+       setLayerAndFaceIndex() {
+ ... (126 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1977-L2003` → after: `L2462-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2462-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2462-L2497) · [Before (L1977-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L1977-L2003)

```diff
-         class yN extends NN {
-           constructor() {
-             super("facebook.com")
-           }
-           static credential(TT) {
-             return Zw._fromParams({
-               providerId: yN.PROVIDER_ID,
-               signInMethod: yN.FACEBOOK_SIGN_IN_METHOD,
-               accessToken: TT
-             })
-           }
-           static credentialFromResult(TT) {
-             return yN.credentialFromTaggedObject(TT)
-           }
-           static credentialFromError(TT) {
-             return yN.credentialFromTaggedObject(TT.customData || {})
- ... (11 more removed lines; see GitHub link above)
+         for (const Tp of this.children) Zp += Tp.process(pp, op, gp);
+         return this.additionalDefineKey && (pp[this.additionalDefineKey] = this.additionalDefineValue || "true", gp[this.additionalDefineKey] = pp[this.additionalDefineKey]), Zp
+       }
+     }
+     class Tp {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(pp) {
+         this._lines.length = 0;
+ ... (20 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2007-L2018` → after: `L2501-L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2501-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2501-L2764) · [Before (L2007-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2007-L2018)

```diff
-         yN.FACEBOOK_SIGN_IN_METHOD = "facebook.com", yN.PROVIDER_ID = "facebook.com";
-         class rN extends NN {
-           constructor() {
-             super("google.com"), this.addScope("profile")
-           }
-           static credential(TT, wT) {
-             return Zw._fromParams({
-               providerId: rN.PROVIDER_ID,
-               signInMethod: rN.GOOGLE_SIGN_IN_METHOD,
-               idToken: TT,
-               accessToken: wT
-             })
+       }
+     }
+     class zp extends Zp {
+       process(pp, op, gp) {
+         for (let Zp = 0; Zp < this.children.length; Zp++) {
+           const Tp = this.children[Zp];
+           if (Tp.isValid(pp)) return Tp.process(pp, op, gp)
+         }
+         return ""
+       }
+     }
+     class Op extends Zp {
+       isValid(pp) {
+         return this.testExpression.isTrue(pp)
+       }
+     }
+ ... (248 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2020-L2021` → after: `L2766-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2766-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2766-L2812) · [Before (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2020-L2021)

```diff
-           static credentialFromResult(TT) {
-             return rN.credentialFromTaggedObject(TT)
+         }
+         const Op = new Zp;
+         if (Op.line = Tp, op.children.push(Op), "#" === Tp[0] && "d" === Tp[1]) {
+           const pp = Tp.replace(";", "").split(" ");
+           Op.additionalDefineKey = pp[1], 3 === pp.length && (Op.additionalDefineValue = pp[2])
+         }
+       }
+       return !1
+     }
+ 
+     function Lp(pp, op, gp, zp) {
+       const Op = new Zp,
+         Dp = new Tp;
+       return Dp.lineIndex = -1, Dp.lines = pp.split("\n"), Jp(Dp, Op, zp), Op.process(op, gp, zp)
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2023-L2024` → after: `L2814-L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2814-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L2814-L3352) · [Before (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2023-L2024)

```diff
-           static credentialFromError(TT) {
-             return rN.credentialFromTaggedObject(TT.customData || {})
+           if (Dp[4]) {
+             const pp = Dp[5];
+             if (-1 !== pp.indexOf("..")) {
+               const Zp = pp.split(".."),
+                 Tp = parseInt(Zp[0]);
+               let zp = parseInt(Zp[1]),
+                 Op = gp.slice(0);
+               gp = "", isNaN(zp) && (zp = op.indexParameters[Zp[1]]);
+               for (let pp = Tp; pp < zp; pp++) op.supportsUniformBuffers || (Op = Op.replace(rp, ((pp, op) => op + "{X}"))), gp += Op.replace(dp, pp.toString()) + "\n"
+             } else op.supportsUniformBuffers || (gp = gp.replace(rp, ((pp, op) => op + "{X}"))), gp = gp.replace(dp, pp)
+           }
+           const Zp = [];
+           for (const pp of Tp) {
+             const op = pp.split(Dp[0]);
+             for (let pp = 0; pp < op.length - 1; pp++) Zp.push(op[pp]), Zp.push(gp);
+             Zp.push(op[op.length - 1])
+ ... (523 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2026-L2030` → after: `L3354-L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L3354-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L3354-L3356) · [Before (L2026-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2026-L2030)

```diff
-           static credentialFromTaggedObject(TT) {
-             let {
-               _tokenResponse: wT
-             } = TT;
-             if (!wT) return null;
+         } else if (0 !== this._frameHandler) {
+           const pp = this._frameHandler;
+           if (this._frameHandler = 0, (0, Cp.l)()) {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2032-L2035` → after: `L3358-L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R3358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L3358-L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L3358-L5181) · [Before (L2032-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2032-L2035)

```diff
-               oauthIdToken: NT,
-               oauthAccessToken: dT
-             } = wT;
-             if (!NT && !dT) return null;
+               cancelAnimationFrame: op
+             } = this.getHostWindow() || window;
+             if ("function" === typeof op) return op(pp)
+           } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(pp);
+           return clearTimeout(pp)
+         }
+       }
+       LJ() {
+         this.onBeginFrameObservable.notifyObservers(this)
+       }
+       Fl() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+ ... (1808 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2037` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L5183) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2037)

```diff
-               return rN.credential(NT, dT)
+               this._gl = zp.getContext("webgl", gp) || zp.getContext("experimental-webgl", gp)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2039` → after: `L5185-L24062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R5185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L5185-L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L5185-L24062) · [Before (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2039)

```diff
-               return null
+               throw new Error("WebGL not supported", {
+                 cause: Ip
+               })
+             }
+           }
+           if (!this._gl) throw new Error("WebGL not supported")
+         } else {
+           this._gl = pp, zp = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
+           const op = this._gl.getContextAttributes();
+           op && (gp.stencil = op.stencil)
+         }
+         this._sharedInit(zp), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== gp.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = gp.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let Tp = 0; Tp < this._caps.maxVertexAttribs; Tp++) this._currentBufferPointers[Tp] = new Vp;
+         this._shaderProcessor = this.qJ > 1 ? new lp : new Bp;
+         const Op = `Babylon.js v${vp.Version}`;
+         Dp.c.Log(Op + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Op);
+ ... (18862 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2043-L2070` → after: `L24067-L24088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24067-L24088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24067-L24088) · [Before (L2043-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2043-L2070)

```diff
-         rN.GOOGLE_SIGN_IN_METHOD = "google.com", rN.PROVIDER_ID = "google.com";
-         class xN extends NN {
-           constructor() {
-             super("github.com")
-           }
-           static credential(TT) {
-             return Zw._fromParams({
-               providerId: xN.PROVIDER_ID,
-               signInMethod: xN.GITHUB_SIGN_IN_METHOD,
-               accessToken: TT
-             })
-           }
-           static credentialFromResult(TT) {
-             return xN.credentialFromTaggedObject(TT)
-           }
-           static credentialFromError(TT) {
- ... (12 more removed lines; see GitHub link above)
+         _afterComputeWorldMatrix() {}
+         registerAfterWorldMatrixUpdate(pp) {
+           return this.onAfterWorldMatrixUpdateObservable.add(pp), this
+         }
+         unregisterAfterWorldMatrixUpdate(pp) {
+           return this.onAfterWorldMatrixUpdateObservable.removeCallback(pp), this
+         }
+         getPositionInCameraSpace() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return pp || (pp = this.rK().activeCamera), lp.r.TransformCoordinates(this.getAbsolutePosition(), pp.getViewMatrix())
+         }
+         getDistanceToCamera() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return pp || (pp = this.rK().activeCamera), this.getAbsolutePosition().subtract(pp.globalPosition).length()
+         }
+         clone(op, gp, Zp) {
+ ... (6 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2074-L2084` → after: `L24093-L24105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24093-L24105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24093-L24105) · [Before (L2074-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2074-L2084)

```diff
-         xN.GITHUB_SIGN_IN_METHOD = "github.com", xN.PROVIDER_ID = "github.com";
-         class YN extends zw {
-           constructor(TT, wT) {
-             super(TT, TT), this.pendingToken = wT
-           }
-           _getIdTokenResponse(TT) {
-             return Cw(TT, this.buildRequest())
-           }
-           _linkToIdToken(TT, wT) {
-             const NT = this.buildRequest();
-             return NT.idToken = wT, Cw(TT, NT)
+         serialize(pp) {
+           const op = Bp.d.Serialize(this, pp);
+           return op.type = this.getClassName(), op.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(op), op.localMatrix = this.getPivotMatrix().Dgp(), op.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (op.wZp = !0), Bp.d.AppendSerializedAnimatio … [truncated]
+         }
+         getChildTransformNodes(op, gp) {
+           const Zp = [];
+           return this._getDescendants(Zp, op, (op => (!gp || gp(op)) && op instanceof pp)), Zp
+         }
+         dispose(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this.rK().stopAnimation(this), this.rK().removeTransformNode(this), this._parentContainer) {
+             const pp = this._parentContainer.transformNodes.indexOf(this);
+             pp > -1 && this._parentContainer.transformNodes.splice(pp, 1), this._parentContainer = null
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2086-L2088` → after: `L24107-L24109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24107-L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24107-L24109) · [Before (L2086-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2086-L2088)

```diff
-           _getReauthenticationResolver(TT) {
-             const wT = this.buildRequest();
-             return wT.autoCreate = !1, Cw(TT, wT)
+           if (this.onAfterWorldMatrixUpdateObservable.clear(), pp) {
+             const pp = this.getChildTransformNodes(!0);
+             for (const op of pp) op.parent = null, op.computeWorldMatrix(!0)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2090-L2094` → after: `L24111-L24462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24111-L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24111-L24462) · [Before (L2090-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2090-L2094)

```diff
-           toJSON() {
-             return {
-               signInMethod: this.signInMethod,
-               providerId: this.providerId,
-               pendingToken: this.pendingToken
+           super.dispose(pp, op)
+         }
+         normalizeToUnitCube() {
+           let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+             op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             gp = arguments.length > 2 ? arguments[2] : void 0,
+             Zp = null,
+             Tp = null;
+           op && (this.rotationQuaternion ? (Tp = this.rotationQuaternion.clone(), this.rotationQuaternion.lgp(0, 0, 0, 1)) : this.rotation && (Zp = this.rotation.clone(), this.rotation.lgp(0, 0, 0)));
+           const zp = this.getHierarchyBoundingVectors(pp, gp),
+             Op = zp.max.subtract(zp.min),
+             Dp = Math.max(Op.x, Op.y, Op.z);
+           if (0 === Dp) return this;
+           const ap = 1 / Dp;
+           return this.Al.scaleInPlace(ap), op && (this.rotationQuaternion && Tp ? this.rotationQuaternion.Ix(Tp) : this.rotation && Zp && this.rotation.Ix(Zp)), this
+         }
+ ... (336 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2097-L2104` → after: `L24465-L24587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24465-L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24465-L24587) · [Before (L2097-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2097-L2104)

```diff
-           static fromJSON(TT) {
-             const wT = "string" === typeof TT ? JSON.parse(TT) : TT,
-               {
-                 providerId: NT,
-                 signInMethod: dT,
-                 pendingToken: yT
-               } = wT;
-             return NT && dT && yT && NT === dT ? new YN(NT, yT) : null
+         }
+       }(pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     }
+ 
+     function Op(pp) {
+       return Tp(0, pp)
+     }
+ 
+     function Dp(pp) {
+       return Tp(1, pp)
+     }
+ 
+     function ap(pp) {
+       return Tp(2, pp)
+     }
+ 
+ ... (107 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2106-L2107` → after: `L24589-L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24589-L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24589-L24620) · [Before (L2106-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2106-L2107)

```diff
-           static _create(TT, wT) {
-             return new YN(TT, wT)
+         }
+       }
+       static Serialize(pp, op) {
+         op || (op = {}), Tp.d && (op.tags = Tp.d.GetTags(pp));
+         const gp = (0, Dp.h)(pp);
+         for (const Zp in gp) {
+           const Tp = gp[Zp],
+             zp = Tp.sourceName || Zp,
+             Op = Tp.type,
+             Dp = pp[Zp];
+           if (void 0 !== Dp && null !== Dp && ("uniqueId" !== Zp || Bp.AllowLoadingUniqueId)) switch (Op) {
+             case 0:
+               Array.isArray(Dp) ? op[zp] = Dp.slice() : op[zp] = Dp;
+               break;
+             case 1:
+             case 3:
+ ... (16 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2109-L2113` → after: `L24622-L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24622-L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24622-L24675) · [Before (L2109-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2109-L2113)

```diff
-           buildRequest() {
-             return {
-               requestUri: "http://localhost",
-               returnSecureToken: !0,
-               pendingToken: this.pendingToken
+         }
+         return op
+       }
+       static ParseProperties(pp, op, gp, Zp) {
+         Zp || (Zp = "");
+         const Tp = (0, Dp.h)(op);
+         for (const Dp in Tp) {
+           const ap = Tp[Dp],
+             Ip = pp[ap.sourceName || Dp],
+             lp = ap.type;
+           if (void 0 !== Ip && null !== Ip && ("uniqueId" !== Dp || Bp.AllowLoadingUniqueId)) {
+             const pp = op;
+             switch (lp) {
+               case 0:
+                 pp[Dp] = Ip;
+                 break;
+ ... (38 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2117-L2122` → after: `L24679-L24739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24679-L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24679-L24739) · [Before (L2117-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2117-L2122)

```diff
-         class GN extends wN {
-           constructor(TT) {
-             UT(TT.startsWith("saml."), "argument-error"), super(TT)
-           }
-           static credentialFromResult(TT) {
-             return GN.samlCredentialFromTaggedObject(TT)
+       }
+       static Parse(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const zp = pp();
+         return Tp.d && Tp.d.AddTagsTo(zp, op.tags), Bp.ParseProperties(op, zp, gp, Zp), zp
+       }
+       static Clone(pp, op) {
+         return ap(pp, op, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
+       }
+       static Instanciate(pp, op) {
+         return ap(pp, op, !0)
+       }
+     }
+     Bp.AllowLoadingUniqueId = !1, Bp._ImageProcessingConfigurationParser = pp => {
+       throw (0, Zp.h)("ImageProcessingConfiguration")
+     }, Bp._FresnelParametersParser = pp => {
+ ... (45 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2124-L2125` → after: `L24741-L24920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24741-L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24741-L24920) · [Before (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2124-L2125)

```diff
-           static credentialFromError(TT) {
-             return GN.samlCredentialFromTaggedObject(TT.customData || {})
+         }
+       }
+     }
+   },
+   42190: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Bp,
+       d: () => Ip,
+       f: () => ap,
+       h: () => Tp
+     });
+     const Zp = {};
+ 
+     function Tp(pp) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Zp[pp]) return Zp[pp] = !0, `${pp} needs to be imported before as it contains a side-effect required by your code.`
+     }
+ ... (164 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2127-L2129` → after: `L24922-L24942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24922-L24942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24922-L24942) · [Before (L2127-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2127-L2129)

```diff
-           static credentialFromJSON(TT) {
-             const wT = YN.fromJSON(TT);
-             return UT(wT, "argument-error"), wT
+           return lp.createImageBitmap(Zp, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...Ip
+           }).then(op).catch((op => {
+             gp && gp("Error while trying to load image: " + pp, op)
+           })), null
+         }
+         let bp = !1;
+         if (pp instanceof ArrayBuffer || ArrayBuffer.isView(pp))
+           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
+             let op;
+             op = pp instanceof ArrayBuffer ? pp : (0, qp.j)(pp), zp = URL.createObjectURL(new Blob([op], {
+               type: Dp
+             })), bp = !0
+           } else zp = `data:${Dp};base64,` + (0, ap.h)(pp);
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2131-L2144` → after: `L24944-L25027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R24944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L24944-L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L24944-L25027) · [Before (L2131-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2131-L2144)

```diff
-           static samlCredentialFromTaggedObject(TT) {
-             let {
-               _tokenResponse: wT
-             } = TT;
-             if (!wT) return null;
-             const {
-               pendingToken: NT,
-               providerId: dT
-             } = wT;
-             if (!NT || !dT) return null;
-             try {
-               return YN._create(dT, NT)
-             } catch (yT) {
-               return null
+         };
+         if (lp?._features.forceBitmapOverHTMLImageElement) return Fp(zp, (Zp => {
+           lp.createImageBitmap(new Blob([Zp], {
+             type: Dp
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...Ip
+           }).then((pp => {
+             op(pp), bp && URL.revokeObjectURL(zp)
+           })).catch((op => {
+             gp && gp("Error while trying to load image: " + pp, op)
+           }))
+         }), void 0, Tp || void 0, !0, ((pp, op) => {
+           jp(op)
+         })), null;
+ ... (68 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2148-L2161` → after: `L25032-L25070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R25032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L25032-L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L25032-L25070) · [Before (L2148-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2148-L2161)

```diff
-         class oN extends NN {
-           constructor() {
-             super("twitter.com")
-           }
-           static credential(TT, wT) {
-             return Zw._fromParams({
-               providerId: oN.PROVIDER_ID,
-               signInMethod: oN.TWITTER_SIGN_IN_METHOD,
-               oauthToken: TT,
-               oauthTokenSecret: wT
-             })
-           }
-           static credentialFromResult(TT) {
-             return oN.credentialFromTaggedObject(TT)
+         return Cp
+       },
+       Rp = (pp, op, gp, Zp, Tp) => {
+         const Op = new FileReader,
+           Dp = {
+             onCompleteObservable: new zp.d,
+             abort: () => Op.abort()
+           };
+         return Op.onloadend = () => Dp.onCompleteObservable.notifyObservers(Dp), Tp && (Op.onerror = () => {
+           Tp(new rp(`Unable to read ${pp.name}`, pp))
+         }), Op.onload = pp => {
+           op(pp.target.result)
+         }, gp && (Op.onprogress = gp), Zp ? Op.readAsArrayBuffer(pp) : Op.readAsText(pp), Dp
+       },
+       Fp = (pp, op, gp, Zp, Tp, ap, Bp) => {
+         if (pp.name) return Rp(pp, op, gp, Tp, ap ? pp => {
+ ... (23 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2163-L2164` → after: `L25072-L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R25072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L25072-L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L25072-L25686) · [Before (L2163-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2163-L2164)

```diff
-           static credentialFromError(TT) {
-             return oN.credentialFromTaggedObject(TT.customData || {})
+           return jp.d.SetImmediate((() => {
+             pp.onCompleteObservable.notifyObservers(pp)
+           })), pp
+         }
+         return Ap(Ip, ((pp, gp) => {
+           op(pp, gp?.responseURL, gp?.getResponseHeader("content-type"))
+         }), gp, Zp, Tp, ap ? pp => {
+           ap(pp.request, new ip(pp.message, pp.request))
+         } : void 0, Bp)
+       },
+       Ap = (pp, op, gp, Op, Dp, ap, Ip) => {
+         null !== Op && (Op ?? (Op = Bp.c.LastCreatedScene?.offlineProvider)), pp = dp.CleanUrl(pp), pp = dp.PreprocessUrl(pp);
+         const lp = dp.BaseUrl + pp;
+         let jp = !1;
+         const qp = {
+             onCompleteObservable: new zp.d,
+ ... (599 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2166-L2175` → after: `L25688-L26066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R25688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L25688-L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L25688-L26066) · [Before (L2166-L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2166-L2175)

```diff
-           static credentialFromTaggedObject(TT) {
-             let {
-               _tokenResponse: wT
-             } = TT;
-             if (!wT) return null;
-             const {
-               oauthAccessToken: NT,
-               oauthTokenSecret: dT
-             } = wT;
-             if (!NT || !dT) return null;
+         }
+       }
+     }
+   },
+   42413: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp,
+       g: () => Tp,
+       h: () => Zp
+     });
+     const Zp = pp => {
+         const op = ArrayBuffer.isView(pp) ? new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength) : new Uint8Array(pp);
+         return "function" === typeof op.toBase64 ? op.toBase64() : function(pp) {
+           const op = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
+           let gp, Zp, Tp, zp, Op, Dp, ap, Bp = "",
+             Ip = 0;
+ ... (363 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2177` → after: `L26068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26068) · [Before (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2177)

```diff
-               return oN.credential(NT, dT)
+               Function(pp).apply(null), op && op()
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2179` → after: `L26070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26070) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2179)

```diff
-               return null
+               gp && gp("LoadScript Error", Zp)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2183-L2184` → after: `L26087-L26142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26087-L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26087-L26142) · [Before (L2183-L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2183-L2184)

```diff
-         async function VN(TT, wT) {
-           return sT(TT, "POST", "/v1/accounts:signUp", PT(TT, wT))
+         if (!(0, zp.l)()) return void gp?.(`Cannot load script '${pp}' outside of a window or a worker`);
+         const Op = document.getElementsByTagName("head")[0],
+           Dp = document.createElement("script");
+         Tp ? (Dp.setAttribute("type", "module"), Dp.innerText = pp) : (Dp.setAttribute("type", "text/javascript"), Dp.setAttribute("src", pp)), Zp && (Dp.id = Zp), Dp.onload = () => {
+           op && op()
+         }, Dp.onerror = op => {
+           gp && gp(`Unable to load script '${pp}'`, op)
+         }, Op.appendChild(Dp)
+       }
+       static async LoadScriptAsync(pp, op) {
+         return await new Promise(((gp, Zp) => {
+           this.LoadScript(pp, (() => {
+             gp()
+           }), ((pp, op) => {
+             Zp(op || new Error(pp))
+           }), op)
+ ... (40 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2186-L2210` → after: `L26144-L26445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26144-L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26144-L26445) · [Before (L2186-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2186-L2210)

```diff
-         oN.TWITTER_SIGN_IN_METHOD = "twitter.com", oN.PROVIDER_ID = "twitter.com";
-         class hN {
-           constructor(TT) {
-             this.user = TT.user, this.providerId = TT.providerId, this._tokenResponse = TT._tokenResponse, this.operationType = TT.operationType
-           }
-           static async _fromIdTokenResponse(TT, wT, NT) {
-             let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-             const yT = await dw._fromIdTokenResponse(TT, NT, dT),
-               rT = mN(NT);
-             return new hN({
-               user: yT,
-               providerId: rT,
-               _tokenResponse: NT,
-               operationType: wT
-             })
-           }
- ... (9 more removed lines; see GitHub link above)
+       }
+       static UnregisterTopRootEvents(pp, op) {
+         for (let Zp = 0; Zp < op.length; Zp++) {
+           const Tp = op[Zp];
+           pp.removeEventListener(Tp.name, Tp.handler);
+           try {
+             pp.parent && pp.parent.removeEventListener(Tp.name, Tp.handler)
+           } catch (gp) {}
+         }
+       }
+       static async DumpFramebuffer(pp, op, gp, Zp) {
+         throw (0, Bp.h)("DumpTools")
+       }
+       static DumpData(pp, op, gp, Zp) {
+         throw (0, Bp.h)("DumpTools")
+       }
+ ... (286 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2214-L2215` → after: `L26648-L26683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26648-L26683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26648-L26683) · [Before (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2214-L2215)

```diff
-         function mN(TT) {
-           return TT.providerId ? TT.providerId : "phoneNumber" in TT ? "phone" : null
+     function ap(pp, op) {
+       for (; pp.length < op;) pp.push(void 0)
+     }
+     class Bp {
+       set opaqueSortCompareFn(pp) {
+         this._opaqueSortCompareFn = pp || Bp.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
+       }
+       set alphaTestSortCompareFn(pp) {
+         this._alphaTestSortCompareFn = pp || Bp.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
+       }
+       set transparentSortCompareFn(pp) {
+         this._transparentSortCompareFn = pp || Bp.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
+       }
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+ ... (20 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2217-L2229` → after: `L26685-L26687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26685-L26687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26685-L26687) · [Before (L2217-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2217-L2229)

```diff
-         async function WN(TT) {
-           var wT;
-           const NT = Ew(TT);
-           if (await NT._initializationPromise, null === (wT = NT.currentUser) || void 0 === wT ? void 0 : wT.isAnonymous) return new hN({
-             user: NT.currentUser,
-             providerId: null,
-             operationType: "signIn"
-           });
-           const dT = await VN(NT, {
-               returnSecureToken: !0
-             }),
-             yT = await hN._fromIdTokenResponse(NT, "signIn", dT, !0);
-           return await NT._updateCurrentUser(yT.user), yT
+         if (Bp.setStencilBuffer(!1), zp && this._edgesRenderers.length) {
+           for (let pp = 0; pp < this._edgesRenderers.length; pp++) this._edgesRenderers.data[pp].render();
+           Bp.setAlphaMode(0)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2231-L2238` → after: `L26689-L26769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26689-L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26689-L26769) · [Before (L2231-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2231-L2238)

```diff
-         class BN extends dT.i {
-           constructor(TT, wT, NT, dT) {
-             var yT;
-             super(wT.code, wT.message), this.operationType = NT, this.user = dT, Object.setPrototypeOf(this, BN.prototype), this.customData = {
-               appName: TT.name,
-               tenantId: null !== (yT = TT.tenantId) && void 0 !== yT ? yT : void 0,
-               _serverResponse: wT.customData._serverResponse,
-               operationType: NT
+         Bp.setStencilBuffer(Ip)
+       }
+       _renderOpaqueSorted(pp) {
+         Bp._RenderSorted(pp, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderAlphaTestSorted(pp) {
+         Bp._RenderSorted(pp, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderTransparentSorted(pp) {
+         Bp._RenderSorted(pp, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
+       }
+       static _RenderSorted(pp, op, gp, Zp, zp) {
+         let Ip, lp = 0;
+         const bp = gp ? gp.globalPosition : Bp._ZeroVector;
+         if (Zp && op !== Bp.PainterSortCompare)
+           for (; lp < pp.length; lp++) Ip = pp.data[lp], Ip._alphaIndex = Ip.getMesh().alphaIndex, Ip._distanceToCamera = Tp.r.Distance(Ip.sK().zZp.centerWorld, bp);
+ ... (65 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2240-L2242` → after: `L26771-L26774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26771-L26774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26771-L26774) · [Before (L2240-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2240-L2242)

```diff
-           }
-           static _fromErrorAndOperation(TT, wT, NT, dT) {
-             return new BN(TT, wT, NT, dT)
+             if (Zp !== pp)
+               for (let gp = 0; gp < op; gp++) pp[gp] = Zp[gp]
+           } finally {
+             zp.fill(void 0, 0, op)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2245-L2250` → after: `L26777-L26818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26777-L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26777-L26818) · [Before (L2245-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2245-L2250)

```diff
- 
-         function FN(TT, wT, NT, dT) {
-           return ("reauthenticate" === wT ? NT._getReauthenticationResolver(TT) : NT._getIdTokenResponse(TT)).catch((NT => {
-             if ("auth/multi-factor-auth-required" === NT.code) throw BN._fromErrorAndOperation(TT, NT, wT, dT);
-             throw NT
-           }))
+       }
+       static defaultTransparentSortCompare(pp, op) {
+         return pp._alphaIndex > op._alphaIndex ? 1 : pp._alphaIndex < op._alphaIndex ? -1 : Bp.backToFrontSortCompare(pp, op)
+       }
+       static backToFrontSortCompare(pp, op) {
+         return pp._distanceToCamera < op._distanceToCamera ? 1 : pp._distanceToCamera > op._distanceToCamera ? -1 : 0
+       }
+       static frontToBackSortCompare(pp, op) {
+         return pp._distanceToCamera < op._distanceToCamera ? -1 : pp._distanceToCamera > op._distanceToCamera ? 1 : 0
+       }
+       static PainterSortCompare(pp, op) {
+         const gp = pp.getMesh(),
+           Zp = op.getMesh();
+         return gp.material && Zp.material ? gp.material.uniqueId - Zp.material.uniqueId : gp.uniqueId - Zp.uniqueId
+       }
+       prepare() {
+ ... (26 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2252-L2259` → after: `L26820-L26828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26820-L26828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26820-L26828) · [Before (L2252-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2252-L2259)

```diff
- 
-         function RN(TT) {
-           return new Set(TT.map((TT => {
-             let {
-               providerId: wT
-             } = TT;
-             return wT
-           })).filter((TT => !!TT)))
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       }
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const pp = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let op = 0; op < this._spriteManagers.length; op++) {
+           const gp = this._spriteManagers.data[op];
+           0 !== (pp && pp.layerMask & gp.layerMask) && gp.render()
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2261-L2300` → after: `L26830-L26868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26830-L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26830-L26868) · [Before (L2261-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2261-L2300)

```diff
-         async function SN(TT, wT) {
-           const NT = (0, dT.J)(TT);
-           await DN(!0, NT, wT);
-           const {
-             providerUserInfo: yT
-           } = await async function(TT, wT) {
-             return qT(TT, "POST", "/v1/accounts:update", wT)
-           }(NT.auth, {
-             idToken: await NT.getIdToken(),
-             deleteProvider: [wT]
-           }), rT = RN(yT || []);
-           return NT.providerData = NT.providerData.filter((TT => rT.has(TT.providerId))), rT.has("phone") || (NT.phoneNumber = null), await NT.auth._persistUserIfCurrent(NT), NT
-         }
-         async function AN(TT, wT) {
-           let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const dT = await IT(TT, wT._linkToIdToken(TT.auth, await TT.getIdToken()), NT);
- ... (24 more removed lines; see GitHub link above)
+         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       }
+     }
+     Bp._ZeroVector = Tp.r.Zero()
+   },
+   42505: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp
+     });
+     var Zp = gp(42509);
+     class Tp {}
+     class zp {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(pp) {
+ ... (23 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2302-L2307` → after: `L26870-L26914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26870-L26914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26870-L26914) · [Before (L2302-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2302-L2307)

```diff
-         async function uN(TT, wT) {
-           let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const dT = "signIn",
-             yT = await FN(TT, dT, wT),
-             rT = await hN._fromIdTokenResponse(TT, dT, yT);
-           return NT || await TT._updateCurrentUser(rT.user), rT
+       }
+       get renderingGroups() {
+         return this._renderingGroups
+       }
+       getRenderingGroup(pp) {
+         const op = pp || 0;
+         return this._prepareRenderingGroup(op), this._renderingGroups[op]
+       }
+       _clearDepthStencilBuffer() {
+         let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._depthStencilBufferAlreadyCleaned || (this._scene.kU().clear(null, !1, pp, op), this._depthStencilBufferAlreadyCleaned = !0)
+       }
+       render(pp, op, gp, Zp) {
+         let Tp = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           Op = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+ ... (29 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2309-L2310` → after: `L26916-L26937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26916-L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26916-L26937) · [Before (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2309-L2310)

```diff
-         async function fN(TT, wT) {
-           return uN(Ew(TT), wT)
+       }
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let pp = zp.MIN_RENDERINGGROUPS; pp < zp.MAX_RENDERINGGROUPS; pp++) {
+             const op = this._renderingGroups[pp];
+             op && op.prepare()
+           }
+       }
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let pp = zp.MIN_RENDERINGGROUPS; pp < zp.MAX_RENDERINGGROUPS; pp++) {
+             const op = this._renderingGroups[pp];
+             op && op.prepareSprites()
+           }
+       }
+       dispose() {
+ ... (6 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2312-L2314` → after: `L26939-L26958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26939-L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26939-L26958) · [Before (L2312-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2312-L2314)

```diff
-         async function kN(TT, wT) {
-           const NT = (0, dT.J)(TT);
-           return await DN(!1, NT, wT.providerId), AN(NT, wT)
+       }
+       _prepareRenderingGroup(pp) {
+         void 0 === this._renderingGroups[pp] && (this._renderingGroups[pp] = new Zp.e(pp, this._scene, this._customOpaqueSortCompareFn[pp], this._customAlphaTestSortCompareFn[pp], this._customTransparentSortCompareFn[pp]), this._renderingGroups[pp].disableDepthPrePass = this._dis … [truncated]
+       }
+       dispatchSprites(pp) {
+         this.maintainStateBetweenFrames && pp._wasDispatched || (pp._wasDispatched = !0, this.getRenderingGroup(pp.renderingGroupId).dispatchSprites(pp))
+       }
+       dispatchParticles(pp) {
+         this.maintainStateBetweenFrames && pp._wasDispatched || (pp._wasDispatched = !0, this.getRenderingGroup(pp.renderingGroupId).dispatchParticles(pp))
+       }
+       dispatch(pp, op, gp) {
+         void 0 === op && (op = pp.getMesh()), this.maintainStateBetweenFrames && pp._wasDispatched || (pp._wasDispatched = !0, this.getRenderingGroup(op.renderingGroupId).dispatch(pp, op, gp))
+       }
+       setRenderingOrder(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2316-L2317` → after: `L26960-L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26960-L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26960-L26967) · [Before (L2316-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2316-L2317)

```diff
-         async function XN(TT, wT) {
-           return MN((0, dT.J)(TT), wT)
+       }
+       setRenderingAutoClearDepthStencil(pp, op) {
+         let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Zp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._autoClearDepthStencil[pp] = {
+           autoClear: op,
+           depth: gp,
+           stencil: Zp
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2319-L2327` → after: `L26969-L27020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R26969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L26969-L27020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L26969-L27020) · [Before (L2319-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2319-L2327)

```diff
-         async function UN(TT, wT) {
-           const NT = Ew(TT),
-             dT = await async function(TT, wT) {
-               return sT(TT, "POST", "/v1/accounts:signInWithCustomToken", PT(TT, wT))
-             }(NT, {
-               token: wT,
-               returnSecureToken: !0
-             }), yT = await hN._fromIdTokenResponse(NT, "signIn", dT);
-           return await NT._updateCurrentUser(yT.user), yT
+       }
+       getAutoClearDepthStencilSetup(pp) {
+         return this._autoClearDepthStencil[pp]
+       }
+     }
+     zp.MAX_RENDERINGGROUPS = 4, zp.MIN_RENDERINGGROUPS = 0, zp.AUTOCLEAR = !0
+   },
+   42222: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp
+     });
+     class Zp {
+       constructor(pp) {
+         this._supportBlendParametersPerTarget = pp, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
+       }
+       get isDirty() {
+ ... (36 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2329-L2334` → after: `L27022-L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27022-L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27022-L27026) · [Before (L2329-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2329-L2334)

```diff
-         class lN {
-           constructor(TT, wT) {
-             this.factorId = TT, this.uid = wT.mfaEnrollmentId, this.enrollmentTime = new Date(wT.enrolledAt).toUTCString(), this.displayName = wT.displayName
-           }
-           static _fromServerResponse(TT, wT) {
-             return "phoneInfo" in wT ? bN._fromServerResponse(TT, wT) : "totpInfo" in wT ? gN._fromServerResponse(TT, wT) : MT(TT, "internal-error")
+         const Zp = pp;
+         if (this._isAlphaBlendDirty) {
+           for (let Tp = 0; Tp < op; Tp++) {
+             const op = Tp < this._numTargetEnabled ? Tp : 0;
+             this._alphaBlend[op] && 0 === (gp & 1 << Tp) ? Zp.enableIndexed(pp.BLEND, Tp) : Zp.disableIndexed(pp.BLEND, Tp)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2337-L2342` → after: `L27030-L27033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27030-L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27030-L27033) · [Before (L2337-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2337-L2342)

```diff
-         class bN extends lN {
-           constructor(TT) {
-             super("phone", TT), this.phoneNumber = TT.phoneInfo
-           }
-           static _fromServerResponse(TT, wT) {
-             return new bN(wT)
+         if (this._isBlendFunctionParametersDirty) {
+           for (let pp = 0; pp < op; pp++) {
+             const op = pp < this._numTargetEnabled ? 4 * pp : 0;
+             Zp.blendFuncSeparateIndexed(pp, this._blendFunctionParameters[op + 0], this._blendFunctionParameters[op + 1], this._blendFunctionParameters[op + 2], this._blendFunctionParameters[op + 3])
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2345-L2350` → after: `L27037-L27040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27037-L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27037-L27040) · [Before (L2345-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2345-L2350)

```diff
-         class gN extends lN {
-           constructor(TT) {
-             super("totp", TT)
-           }
-           static _fromServerResponse(TT, wT) {
-             return new gN(wT)
+         if (this._isBlendEquationParametersDirty) {
+           for (let pp = 0; pp < op; pp++) {
+             const op = pp < this._numTargetEnabled ? 2 * pp : 0;
+             Zp.blendEquationSeparateIndexed(pp, this._blendEquationParameters[op + 0], this._blendEquationParameters[op + 1])
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2353-L2356` → after: `L27044-L27109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27044-L27109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27044-L27109) · [Before (L2353-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2353-L2356)

```diff
- 
-         function eN(TT, wT, NT) {
-           var dT;
-           UT((null === (dT = NT.url) || void 0 === dT ? void 0 : dT.length) > 0, TT, "invalid-continue-uri"), UT("undefined" === typeof NT.dynamicLinkDomain || NT.dynamicLinkDomain.length > 0, TT, "invalid-dynamic-link-domain"), wT.continueUrl = NT.url, wT.dynamicLinkDomain = NT. … [truncated]
+       }
+       setAlphaMode(pp, op) {
+         let gp = 32774;
+         switch (pp) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, op);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, op);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, op);
+             break;
+ ... (50 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2358-L2376` → after: `L27111-L27152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27111-L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27111-L27152) · [Before (L2358-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2358-L2376)

```diff
-         async function LN(TT, wT, NT) {
-           var dT;
-           const yT = Ew(TT),
-             rT = {
-               requestType: "PASSWORD_RESET",
-               email: wT,
-               clientType: "CLIENT_TYPE_WEB"
-             };
-           if (null === (dT = yT._getRecaptchaConfig()) || void 0 === dT ? void 0 : dT.emailPasswordEnabled) {
-             const TT = await gw(yT, rT, "getOobCode", !0);
-             NT && eN(yT, TT, NT), await vw(yT, TT)
-           } else NT && eN(yT, rT, NT), await vw(yT, rT).catch((async TT => {
-             if ("auth/missing-recaptcha-token" !== TT.code) return Promise.reject(TT);
-             {
-               console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
-               const TT = await gw(yT, rT, "getOobCode", !0);
- ... (3 more removed lines; see GitHub link above)
+         this.setAlphaEquationParameters(gp, gp, op)
+       }
+     }
+   },
+   42533: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp
+     });
+     class Zp {}
+     Zp._IsPickingAvailable = !1
+   },
+   42581: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => lp
+     });
+     var Zp = gp(42356),
+ ... (26 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2378-L2382` → after: `L27154-L27156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27154-L27156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27154-L27156) · [Before (L2378-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2378-L2382)

```diff
-         async function EN(TT, wT, NT) {
-           await sw((0, dT.J)(TT), {
-             oobCode: wT,
-             newPassword: NT
-           })
+         static Construct(pp, op, gp, Zp) {
+           const Tp = this._NodeConstructors[pp];
+           return Tp ? Tp(op, gp, Zp) : null
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2384-L2389` → after: `L27158-L27159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27158-L27159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27158-L27159) · [Before (L2384-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2384-L2389)

```diff
-         async function iN(TT, wT) {
-           await async function(TT, wT) {
-             return qT(TT, "POST", "/v1/accounts:update", PT(TT, wT))
-           }((0, dT.J)(TT), {
-             oobCode: wT
-           })
+         set accessibilityTag(pp) {
+           this._accessibilityTag = pp, this.onAccessibilityTagChangedObservable.notifyObservers(pp)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2391-L2406` → after: `L27161-L27177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27161-L27177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27161-L27177) · [Before (L2391-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2391-L2406)

```diff
-         async function cN(TT, wT) {
-           const NT = (0, dT.J)(TT),
-             yT = await sw(NT, {
-               oobCode: wT
-             }),
-             rT = yT.requestType;
-           switch (UT(rT, NT, "internal-error"), rT) {
-             case "EMAIL_SIGNIN":
-               break;
-             case "VERIFY_AND_CHANGE_EMAIL":
-               UT(yT.newEmail, NT, "internal-error");
-               break;
-             case "REVERT_SECOND_FACTOR_ADDITION":
-               UT(yT.mfaInfo, NT, "internal-error");
-             default:
-               UT(yT.email, NT, "internal-error")
+         get accessibilityTag() {
+           return this._accessibilityTag
+         }
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
+         }
+         set doNotSerialize(pp) {
+           this._nodeDataStorage._doNotSerialize = pp
+         }
+         Kx() {
+           return this._nodeDataStorage._isDisposed
+         }
+         set parent(pp) {
+           if (this._parentNode === pp) return;
+           const op = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+ ... (1 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2408-L2415` → after: `L27179-L27206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27179-L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27179-L27206) · [Before (L2408-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2408-L2415)

```diff
-           let xT = null;
-           return yT.mfaInfo && (xT = lN._fromServerResponse(Ew(NT), yT.mfaInfo)), {
-             data: {
-               email: ("VERIFY_AND_CHANGE_EMAIL" === yT.requestType ? yT.newEmail : yT.email) || null,
-               previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === yT.requestType ? yT.email : yT.newEmail) || null,
-               multiFactorInfo: xT
-             },
-             operation: rT
+           this._parentNode = pp, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), op || this._removeFromSceneRootNodes()), this … [truncated]
+         }
+         get parent() {
+           return this._parentNode
+         }
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
+         }
+         set inheritVisibility(pp) {
+           this._nodeDataStorage._inheritVisibility = pp
+         }
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
+         }
+         set isVisible(pp) {
+           this._nodeDataStorage._isVisible = pp
+ ... (12 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2418-L2422` → after: `L27209-L27210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27209-L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27209-L27210) · [Before (L2418-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2418-L2422)

```diff
-         async function KN(TT, wT) {
-           const {
-             data: NT
-           } = await cN((0, dT.J)(TT), wT);
-           return NT.email
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2424-L2453` → after: `L27212-L27224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27212-L27224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27212-L27224) · [Before (L2424-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2424-L2453)

```diff
-         async function jN(TT, wT, NT) {
-           var dT;
-           const yT = Ew(TT),
-             rT = {
-               returnSecureToken: !0,
-               email: wT,
-               password: NT,
-               clientType: "CLIENT_TYPE_WEB"
-             };
-           let xT;
-           if (null === (dT = yT._getRecaptchaConfig()) || void 0 === dT ? void 0 : dT.emailPasswordEnabled) {
-             const TT = await gw(yT, rT, "signUpPassword");
-             xT = VN(yT, TT)
-           } else xT = VN(yT, rT).catch((async TT => {
-             if ("auth/missing-recaptcha-token" === TT.code) {
-               console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
- ... (14 more removed lines; see GitHub link above)
+         set animationPropertiesOverride(pp) {
+           this._animationPropertiesOverride = pp
+         }
+         getClassName() {
+           return "Node"
+         }
+         set onDispose(pp) {
+           this._onDisposeObserver && this.NK.remove(this._onDisposeObserver), this._onDisposeObserver = this.NK.add(pp)
+         }
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
+         }
+         get onEffectiveEnabledStateChangedObservable() {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2455-L2475` → after: `L27226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27226) · [Before (L2455-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2455-L2475)

```diff
-           const yT = Ew(TT),
-             rT = {
-               requestType: "EMAIL_SIGNIN",
-               email: wT,
-               clientType: "CLIENT_TYPE_WEB"
-             };
- 
-           function xT(TT, wT) {
-             UT(wT.handleCodeInApp, yT, "argument-error"), wT && eN(yT, TT, wT)
-           }
-           if (null === (dT = yT._getRecaptchaConfig()) || void 0 === dT ? void 0 : dT.emailPasswordEnabled) {
-             const TT = await gw(yT, rT, "getOobCode", !0);
-             xT(TT, NT), await Jw(yT, TT)
-           } else xT(rT, NT), await Jw(yT, rT).catch((async TT => {
-             if ("auth/missing-recaptcha-token" !== TT.code) return Promise.reject(TT);
-             {
- ... (5 more removed lines; see GitHub link above)
+           return (pp = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (pp._onEffectiveEnabledStateChangedObservable = new Op.d)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2477-L2480` → after: `L27228-L27229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27228-L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27228-L27229) · [Before (L2477-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2477-L2480)

```diff
- 
-         function zN(TT, wT) {
-           const NT = Qw.parseLink(wT);
-           return "EMAIL_SIGNIN" === (null === NT || void 0 === NT ? void 0 : NT.operation)
+         get onClonedObservable() {
+           return this._nodeDataStorage._onClonedObservable
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2482-L2485` → after: `L27231-L27234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27231-L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27231-L27234) · [Before (L2482-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2482-L2485)

```diff
-         async function sN(TT, wT, NT) {
-           const yT = (0, dT.J)(TT),
-             rT = TN.credentialWithLink(wT, NT || gT());
-           return UT(rT._tenantId === (yT.tenantId || null), yT, "tenant-id-mismatch"), fN(yT, rT)
+         constructor(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           this._isDirty = !1, this._nodeDataStorage = new Ip, this.name = (0, Zp.n)(this, qp, void 0), this.id = ((0, Zp.n)(this, Cp), (0, Zp.n)(this, ip, void 0)), this.uniqueId = ((0, Zp.n)(this, Up), (0, Zp.n)(this, rp, void 0)), this.state = ((0, Zp.n)(this, dp), (0, Zp.n)(th … [truncated]
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2487-L2551` → after: `L27236-L27237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27236-L27237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27236-L27237) · [Before (L2487-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2487-L2551)

```diff
-         async function aN(TT, wT) {
-           const NT = {
-               identifier: wT,
-               continueUri: eT() ? gT() : "http://localhost"
-             },
-             {
-               signinMethods: yT
-             } = await async function(TT, wT) {
-               return qT(TT, "POST", "/v1/accounts:createAuthUri", PT(TT, wT))
-             }((0, dT.J)(TT), NT);
-           return yT || []
-         }
-         async function pN(TT, wT) {
-           const NT = (0, dT.J)(TT),
-             yT = {
-               requestType: "VERIFY_EMAIL",
- ... (49 more removed lines; see GitHub link above)
+         rK() {
+           return this._scene
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2553-L2555` → after: `L27239-L27240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27239-L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27239-L27240) · [Before (L2553-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2553-L2555)

```diff
- 
-         function JN(TT, wT) {
-           return CN((0, dT.J)(TT), wT, null)
+         kU() {
+           return this._scene.kU()
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2557-L2559` → after: `L27242-L27246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27242-L27246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27242-L27246) · [Before (L2557-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2557-L2559)

```diff
- 
-         function ON(TT, wT) {
-           return CN((0, dT.J)(TT), null, wT)
+         addBehavior(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return -1 !== this._behaviors.indexOf(pp) || (pp.init(), this._scene.isLoading && !op ? this._scene.onDataLoadedObservable.addOnce((() => {
+             this._behaviors.includes(pp) && pp.attach(this)
+           })) : pp.attach(this), this._behaviors.push(pp)), this
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2561-L2570` → after: `L27248-L27250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27248-L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27248-L27250) · [Before (L2561-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2561-L2570)

```diff
-         async function CN(TT, wT, NT) {
-           const {
-             auth: dT
-           } = TT, yT = {
-             idToken: await TT.getIdToken(),
-             returnSecureToken: !0
-           };
-           wT && (yT.email = wT), NT && (yT.password = NT);
-           const rT = await IT(TT, aw(dT, yT));
-           await TT._updateTokensIfNecessary(rT, !0)
+         removeBehavior(pp) {
+           const op = this._behaviors.indexOf(pp);
+           return -1 === op || (this._behaviors.splice(op, 1), pp.detach()), this
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2572-L2576` → after: `L27252-L27253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27252-L27253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27252-L27253) · [Before (L2572-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2572-L2576)

```diff
-         class ZN {
-           constructor(TT, wT) {
-             let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             this.isNewUser = TT, this.providerId = wT, this.profile = NT
-           }
+         get behaviors() {
+           return this._behaviors
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2578-L2581` → after: `L27255-L27258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27255-L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27255-L27258) · [Before (L2578-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2578-L2581)

```diff
-         class IN extends ZN {
-           constructor(TT, wT, NT, dT) {
-             super(TT, wT, NT), this.username = dT
-           }
+         getBehaviorByName(pp) {
+           for (const op of this._behaviors)
+             if (op.name === pp) return op;
+           return null
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2583-L2586` → after: `L27260-L27261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27260-L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27260-L27261) · [Before (L2583-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2583-L2586)

```diff
-         class tN extends ZN {
-           constructor(TT, wT) {
-             super(TT, "facebook.com", wT)
-           }
+         getWorldMatrix() {
+           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2588-L2591` → after: `L27263-L27264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27263-L27264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27263-L27264) · [Before (L2588-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2588-L2591)

```diff
-         class QN extends IN {
-           constructor(TT, wT) {
-             super(TT, "github.com", wT, "string" === typeof(null === wT || void 0 === wT ? void 0 : wT.login) ? null === wT || void 0 === wT ? void 0 : wT.login : null)
-           }
+         _getWorldMatrixDeterminant() {
+           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2593-L2596` → after: `L27266-L27267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27266-L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27266-L27267) · [Before (L2593-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2593-L2596)

```diff
-         class HN extends ZN {
-           constructor(TT, wT) {
-             super(TT, "google.com", wT)
-           }
+         get worldMatrixFromCache() {
+           return this._worldMatrix
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2598-L2601` → after: `L27269-L27270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27269-L27270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27269-L27270) · [Before (L2598-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2598-L2601)

```diff
-         class Td extends IN {
-           constructor(TT, wT, NT) {
-             super(TT, "twitter.com", wT, NT)
-           }
+         _initCache() {
+           this._cache = {}
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2603-L2639` → after: `L27272-L27273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27272-L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27272-L27273) · [Before (L2603-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2603-L2639)

```diff
- 
-         function wd(TT) {
-           const {
-             user: wT,
-             _tokenResponse: NT
-           } = TT;
-           return wT.isAnonymous && !NT ? {
-             providerId: null,
-             isNewUser: !1,
-             profile: null
-           } : function(TT) {
-             var wT, NT;
-             if (!TT) return null;
-             const {
-               providerId: dT
-             } = TT, yT = TT.rawUserInfo ? JSON.parse(TT.rawUserInfo) : {}, rT = TT.isNewUser || "identitytoolkit#SignupNewUserResponse" === TT.kind;
- ... (21 more removed lines; see GitHub link above)
+         updateCache(pp) {
+           !pp && this.isSynchronized() || this._updateCache()
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2641-L2643` → after: `L27275-L27276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27275-L27276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27275-L27276) · [Before (L2641-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2641-L2643)

```diff
- 
-         function Nd(TT, wT) {
-           return (0, dT.J)(TT).setPersistence(wT)
+         _getActionManagerForTrigger(pp) {
+           return this.parent ? this.parent._getActionManagerForTrigger(pp, !1) : null
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2645-L2647` → after: `L27278-L27280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27278-L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27278-L27280) · [Before (L2645-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2645-L2647)

```diff
- 
-         function dd(TT) {
-           return Ew(TT).initializeRecaptchaConfig()
+         _updateCache(pp) {}
+         _isSynchronized() {
+           return !0
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2649-L2651` → after: `L27282-L27283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27282-L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27282-L27283) · [Before (L2649-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2649-L2651)

```diff
- 
-         function yd(TT, wT, NT, yT) {
-           return (0, dT.J)(TT).onIdTokenChanged(wT, NT, yT)
+         _markSyncedWithParent() {
+           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2653-L2655` → after: `L27285-L27286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27285-L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27285-L27286) · [Before (L2653-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2653-L2655)

```diff
- 
-         function rd(TT, wT, NT) {
-           return (0, dT.J)(TT).beforeAuthStateChanged(wT, NT)
+         isSynchronizedWithParent() {
+           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2657-L2659` → after: `L27288-L27289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27288-L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27288-L27289) · [Before (L2657-L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2657-L2659)

```diff
- 
-         function xd(TT, wT, NT, yT) {
-           return (0, dT.J)(TT).onAuthStateChanged(wT, NT, yT)
+         isSynchronized() {
+           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2661-L2663` → after: `L27291-L27292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27291-L27292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27291-L27292) · [Before (L2661-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2661-L2663)

```diff
- 
-         function Yd(TT) {
-           (0, dT.J)(TT).useDeviceLanguage()
+         isReady() {
+           return this._nodeDataStorage._isReady
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2665-L2667` → after: `L27294-L27295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27294-L27295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27294-L27295) · [Before (L2665-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2665-L2667)

```diff
- 
-         function Gd(TT, wT) {
-           return (0, dT.J)(TT).updateCurrentUser(wT)
+         LZp(pp) {
+           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2669-L2671` → after: `L27297-L27298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27297-L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27297-L27298) · [Before (L2669-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2669-L2671)

```diff
- 
-         function od(TT) {
-           return (0, dT.J)(TT).signOut()
+         isEnabled() {
+           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2673-L2674` → after: `L27300-L27302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27300-L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27300-L27302) · [Before (L2673-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2673-L2674)

```diff
-         async function Vd(TT) {
-           return (0, dT.J)(TT).delete()
+         _hasEffectiveEnabledStateObservers() {
+           const pp = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
+           return !!pp && pp.hasObservers()
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2676-L2700` → after: `L27304-L27311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27304-L27311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27304-L27311) · [Before (L2676-L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2676-L2700)

```diff
-         class hd {
-           constructor(TT, wT, NT) {
-             this.type = TT, this.credential = wT, this.auth = NT
-           }
-           static _fromIdtoken(TT, wT) {
-             return new hd("enroll", TT, wT)
-           }
-           static _fromMfaPendingCredential(TT) {
-             return new hd("signin", TT)
-           }
-           toJSON() {
-             const TT = "enroll" === this.type ? "idToken" : "pendingCredential";
-             return {
-               multiFactorSession: {
-                 [TT]: this.credential
-               }
- ... (9 more removed lines; see GitHub link above)
+         _syncParentEnabledState() {
+           const pp = this._hasEffectiveEnabledStateObservers(),
+             op = pp ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
+             for (const gp of this._children) gp._syncParentEnabledState();
+           if (pp) {
+             const pp = this.isEnabled();
+             pp !== op && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(pp)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2703-L2733` → after: `L27314-L27320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27314-L27320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27314-L27320) · [Before (L2703-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2703-L2733)

```diff
-         class md {
-           constructor(TT, wT, NT) {
-             this.session = TT, this.hints = wT, this.signInResolver = NT
-           }
-           static _fromError(TT, wT) {
-             const NT = Ew(TT),
-               dT = wT.customData._serverResponse,
-               yT = (dT.mfaInfo || []).map((TT => lN._fromServerResponse(NT, TT)));
-             UT(dT.mfaPendingCredential, NT, "internal-error");
-             const rT = hd._fromMfaPendingCredential(dT.mfaPendingCredential);
-             return new md(rT, yT, (async TT => {
-               const yT = await TT._process(NT, rT);
-               delete dT.mfaInfo, delete dT.mfaPendingCredential;
-               const xT = Object.assign(Object.assign({}, dT), {
-                 idToken: yT.idToken,
-                 refreshToken: yT.refreshToken
- ... (15 more removed lines; see GitHub link above)
+         dF(pp) {
+           if (this._nodeDataStorage._isEnabled === pp) return;
+           const op = this._hasEffectiveEnabledStateObservers(),
+             gp = op ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = pp, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(pp), op) {
+             const pp = this.isEnabled();
+             pp !== gp && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(pp)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2736-L2741` → after: `L27323-L27324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27323-L27324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27323-L27324) · [Before (L2736-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2736-L2741)

```diff
- 
-         function Wd(TT, wT) {
-           var NT;
-           const yT = (0, dT.J)(TT),
-             rT = wT;
-           return UT(wT.customData.operationType, yT, "argument-error"), UT(null === (NT = rT.customData._serverResponse) || void 0 === NT ? void 0 : NT.mfaPendingCredential, yT, "argument-error"), md._fromError(yT, rT)
+         isDescendantOf(pp) {
+           return !!this.parent && (this.parent === pp || this.parent.isDescendantOf(pp))
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2743-L2776` → after: `L27326-L27332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27326-L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27326-L27332) · [Before (L2743-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2743-L2776)

```diff
-         class Bd {
-           constructor(TT) {
-             this.user = TT, this.enrolledFactors = [], TT._onReload((wT => {
-               wT.mfaInfo && (this.enrolledFactors = wT.mfaInfo.map((wT => lN._fromServerResponse(TT.auth, wT))))
-             }))
-           }
-           static _fromUser(TT) {
-             return new Bd(TT)
-           }
-           async getSession() {
-             return hd._fromIdtoken(await this.user.getIdToken(), this.user.auth)
-           }
-           async enroll(TT, wT) {
-             const NT = TT,
-               dT = await this.getSession(),
-               yT = await IT(this.user, NT._process(this.user.auth, dT, wT));
- ... (18 more removed lines; see GitHub link above)
+         _getDescendants(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             gp = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let Zp = 0; Zp < this._children.length; Zp++) {
+               const Tp = this._children[Zp];
+               gp && !gp(Tp) || pp.push(Tp), op || Tp._getDescendants(pp, !1, gp)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2781-L2785` → after: `L27335-L27337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27335-L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27335-L27337) · [Before (L2781-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2781-L2785)

```diff
-         const Fd = new WeakMap;
- 
-         function Rd(TT) {
-           const wT = (0, dT.J)(TT);
-           return Fd.has(wT) || Fd.set(wT, Bd._fromUser(wT)), Fd.get(wT)
+         getDescendants(pp, op) {
+           const gp = [];
+           return this._getDescendants(gp, pp, op), gp
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2787-L2811` → after: `L27339-L27341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27339-L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27339-L27341) · [Before (L2787-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2787-L2811)

```diff
-         const Sd = "__sak";
-         class Ad {
-           constructor(TT, wT) {
-             this.storageRetriever = TT, this.type = wT
-           }
-           _isAvailable() {
-             try {
-               return this.storage ? (this.storage.setItem(Sd, "1"), this.storage.removeItem(Sd), Promise.resolve(!0)) : Promise.resolve(!1)
-             } catch (TT) {
-               return Promise.resolve(!1)
-             }
-           }
-           _set(TT, wT) {
-             return this.storage.setItem(TT, JSON.stringify(wT)), Promise.resolve()
-           }
-           _get(TT) {
- ... (9 more removed lines; see GitHub link above)
+         getChildMeshes(pp, op) {
+           const gp = [];
+           return this._getDescendants(gp, pp, (pp => (!op || op(pp)) && void 0 !== pp.cullingStrategy)), gp
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2813-L2892` → after: `L27343-L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27343-L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27343-L27345) · [Before (L2813-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2813-L2892)

```diff
-         class Dd extends Ad {
-           constructor() {
-             super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (TT, wT) => this.onStorageEvent(TT, wT), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
-               const TT = (0, dT.N)();
-               return mw(TT) || Aw(TT)
-             }() && function() {
-               try {
-                 return !(!window || window === window.top)
-               } catch (TT) {
-                 return !1
-               }
-             }(), this.fallbackToPolling = Dw(), this._shouldAllowMigration = !0
-           }
-           forAllChangedKeys(TT) {
-             for (const wT of Object.keys(this.listeners)) {
-               const NT = this.storage.getItem(wT),
- ... (64 more removed lines; see GitHub link above)
+         getChildren(pp) {
+           let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(op, pp)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2894-L2901` → after: `L27347-L27348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27347-L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27347-L27348) · [Before (L2894-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2894-L2901)

```diff
-         Dd.type = "LOCAL";
-         const Md = Dd;
-         class ud extends Ad {
-           constructor() {
-             super((() => window.sessionStorage), "SESSION")
-           }
-           _addListener(TT, wT) {}
-           _removeListener(TT, wT) {}
+         _setReady(pp) {
+           pp !== this._nodeDataStorage._isReady && (pp ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2903-L2957` → after: `L27350-L27353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27350-L27353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27350-L27353) · [Before (L2903-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2903-L2957)

```diff
-         ud.type = "SESSION";
-         const fd = ud;
-         class kd {
-           constructor(TT) {
-             this.eventTarget = TT, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
-           }
-           static _getInstance(TT) {
-             const wT = this.receivers.find((wT => wT.isListeningto(TT)));
-             if (wT) return wT;
-             const NT = new kd(TT);
-             return this.receivers.push(NT), NT
-           }
-           isListeningto(TT) {
-             return this.eventTarget === TT
-           }
-           async handleEvent(TT) {
- ... (39 more removed lines; see GitHub link above)
+         getAnimationByName(pp) {
+           for (let op = 0; op < this.animations.length; op++) {
+             const gp = this.animations[op];
+             if (gp.name === pp) return gp
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2959-L2969` → after: `L27355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27355) · [Before (L2959-L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2959-L2969)

```diff
-           _unsubscribe(TT, wT) {
-             this.handlersMap[TT] && wT && this.handlersMap[TT].delete(wT), wT && 0 !== this.handlersMap[TT].size || delete this.handlersMap[TT], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
-           }
-         }
- 
-         function Xd() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
-             wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
-             NT = "";
-           for (let dT = 0; dT < wT; dT++) NT += Math.floor(10 * Math.random());
-           return TT + NT
+           return null
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L2971-L3014` → after: `L27357-L27360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27357-L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27357-L27360) · [Before (L2971-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L2971-L3014)

```diff
-         kd.receivers = [];
-         class Ud {
-           constructor(TT) {
-             this.target = TT, this.handlers = new Set
-           }
-           removeMessageHandler(TT) {
-             TT.messageChannel && (TT.messageChannel.port1.removeEventListener("message", TT.Sm), TT.messageChannel.port1.close()), this.handlers.delete(TT)
-           }
-           async _send(TT, wT) {
-             let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
-             const dT = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
-             if (!dT) throw new Error("connection_unavailable");
-             let yT, rT;
-             return new Promise(((xT, YT) => {
-               const GT = Xd("", 20);
-               dT.port1.start();
- ... (28 more removed lines; see GitHub link above)
+         createAnimationRange(op, gp, Zp) {
+           if (!this._ranges[op]) {
+             this._ranges[op] = pp._AnimationRangeFactory(op, gp, Zp);
+             for (let pp = 0, Tp = this.animations.length; pp < Tp; pp++) this.animations[pp] && this.animations[pp].createRange(op, gp, Zp)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3017-L3019` → after: `L27363-L27366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27363-L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27363-L27366) · [Before (L3017-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3017-L3019)

```diff
- 
-         function ld() {
-           return window
+         deleteAnimationRange(pp) {
+           let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let gp = 0, Zp = this.animations.length; gp < Zp; gp++) this.animations[gp] && this.animations[gp].deleteRange(pp, op);
+           this._ranges[pp] = null
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3021-L3023` → after: `L27368-L27369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27368-L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27368-L27369) · [Before (L3021-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3021-L3023)

```diff
- 
-         function bd() {
-           return "undefined" !== typeof ld().WorkerGlobalScope && "function" === typeof ld().importScripts
+         getAnimationRange(pp) {
+           return this._ranges[pp] || null
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3025-L3039` → after: `L27371-L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27371-L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27371-L27378) · [Before (L3025-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3025-L3039)

```diff
-         const gd = "firebaseLocalStorageDb",
-           ed = "firebaseLocalStorage",
-           Ld = "fbase_key";
-         class Ed {
-           constructor(TT) {
-             this.request = TT
-           }
-           toPromise() {
-             return new Promise(((TT, wT) => {
-               this.request.addEventListener("success", (() => {
-                 TT(this.request.result)
-               })), this.request.addEventListener("error", (() => {
-                 wT(this.request.error)
-               }))
-             }))
+         clone(op, gp, Zp) {
+           const Tp = Bp.d.Clone((() => new pp(op, this.rK())), this);
+           if (gp && (Tp.parent = gp), !Zp) {
+             const pp = this.getDescendants(!0);
+             for (let gp = 0; gp < pp.length; gp++) {
+               const Zp = pp[gp];
+               Zp.clone(op + "." + Zp.name, Tp)
+             }
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3042-L3044` → after: `L27382-L27386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27382-L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27382-L27386) · [Before (L3042-L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3042-L3044)

```diff
- 
-         function cd(TT, wT) {
-           return TT.transaction([ed], wT ? "readwrite" : "readonly").objectStore(ed)
+         getAnimationRanges() {
+           const pp = [];
+           let op;
+           for (op in this._ranges) pp.push(this._ranges[op]);
+           return pp
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3046-L3069` → after: `L27388-L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27388-L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27388-L27390) · [Before (L3046-L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3046-L3069)

```diff
- 
-         function Kd() {
-           const TT = indexedDB.open(gd, 1);
-           return new Promise(((wT, NT) => {
-             TT.addEventListener("error", (() => {
-               NT(TT.error)
-             })), TT.addEventListener("upgradeneeded", (() => {
-               const wT = TT.result;
-               try {
-                 wT.createObjectStore(ed, {
-                   keyPath: Ld
-                 })
-               } catch (dT) {
-                 NT(dT)
-               }
-             })), TT.addEventListener("success", (async () => {
- ... (8 more removed lines; see GitHub link above)
+         beginAnimation(pp, op, gp, Zp) {
+           const Tp = this.getAnimationRange(pp);
+           return Tp ? this._scene.beginAnimation(this, Tp.from, Tp.to, op, gp, Zp) : null
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3071-L3076` → after: `L27392-L27400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27392-L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27392-L27400) · [Before (L3071-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3071-L3076)

```diff
-         async function jd(TT, wT, NT) {
-           const dT = cd(TT, !0).put({
-             [Ld]: wT,
-             value: NT
-           });
-           return new Ed(dT).toPromise()
+         serializeAnimationRanges() {
+           const pp = [];
+           for (const op in this._ranges) {
+             const gp = this._ranges[op];
+             if (!gp) continue;
+             const Zp = {};
+             Zp.name = op, Zp.from = gp.from, Zp.to = gp.to, pp.push(Zp)
+           }
+           return pp
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3078-L3081` → after: `L27402-L27403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27402-L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27402-L27403) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3078-L3081)

```diff
- 
-         function Pd(TT, wT) {
-           const NT = cd(TT, !0).delete(wT);
-           return new Ed(NT).toPromise()
+         computeWorldMatrix(pp) {
+           return this._worldMatrix || (this._worldMatrix = Tp.c.Identity()), this._worldMatrix
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3083-L3088` → after: `L27405-L27409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27405-L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27405-L27409) · [Before (L3083-L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3083-L3088)

```diff
-         class qd {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await Kd()), this.db
+         dispose(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !pp) {
+             const gp = this.getDescendants(!0);
+             for (const Zp of gp) Zp.dispose(pp, op)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3090-L3097` → after: `L27411-L27440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27411-L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27411-L27440) · [Before (L3090-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3090-L3097)

```diff
-           async _withRetries(TT) {
-             let wT = 0;
-             for (;;) try {
-               const wT = await this._openDb();
-               return await TT(wT)
-             } catch (NT) {
-               if (wT++ > 3) throw NT;
-               this.db && (this.db.close(), this.db = void 0)
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.NK.notifyObservers(this), this.NK.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const gp of this._behaviors) gp.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(pp, op, gp) {
+           if (op.tl)
+             for (let Zp = 0; Zp < op.tl.length; Zp++) {
+               const gp = op.tl[Zp];
+               pp.createAnimationRange(gp.name, gp.from, gp.to)
+             }
+         }
+         getHierarchyBoundingVectors() {
+           let pp, op, gp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+             Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           this.rK().incrementRenderId(), this.computeWorldMatrix(!0);
+           const zp = this;
+ ... (14 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3100-L3106` → after: `L27443-L27445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27443-L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27443-L27445) · [Before (L3100-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3100-L3106)

```diff
-           async initializeServiceWorkerMessaging() {
-             return bd() ? this.initializeReceiver() : this.initializeSender()
-           }
-           async initializeReceiver() {
-             this.receiver = kd._getInstance(bd() ? self : null), this.receiver._subscribe("keyChanged", (async (TT, wT) => ({
-               keyProcessed: (await this._poll()).includes(wT.key)
-             }))), this.receiver._subscribe("ping", (async (TT, wT) => ["keyChanged"]))
+           return {
+             min: pp,
+             max: op
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3108-L3115` → after: `L27447-L27787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27447-L27787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27447-L27787) · [Before (L3108-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3108-L3115)

```diff
-           async initializeSender() {
-             var TT, wT;
-             if (this.activeServiceWorker = await async function() {
-                 if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
-                 try {
-                   return (await navigator.serviceWorker.ready).active
-                 } catch (TT) {
-                   return null
+         }
+       }, (() => {
+         const Tp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         op = [(0, zp.J)()], gp = [(0, zp.J)()], lp = [(0, zp.J)()], bp = [(0, zp.J)()], jp = [(0, zp.J)()], (0, Zp.j)(null, null, op, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: pp => "name" in pp,
+             get: pp => pp.name,
+             set: (pp, op) => {
+               pp.name = op
+             }
+           },
+           metadata: Tp
+ ... (325 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3117-L3138` → after: `L27789-L27829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27789-L27829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27789-L27829) · [Before (L3117-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3117-L3138)

```diff
-               }(), !this.activeServiceWorker) return;
-             this.sender = new Ud(this.activeServiceWorker);
-             const NT = await this.sender._send("ping", {}, 800);
-             NT && (null === (TT = NT[0]) || void 0 === TT ? void 0 : TT.fulfilled) && (null === (wT = NT[0]) || void 0 === wT ? void 0 : wT.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
-           }
-           async notifyServiceWorker(TT) {
-             if (this.sender && this.activeServiceWorker && function() {
-                 var TT;
-                 return (null === (TT = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === TT ? void 0 : TT.controller) || null
-               }() === this.activeServiceWorker) try {
-               await this.sender._send("keyChanged", {
-                 key: TT
-               }, this.serviceWorkerReceiverAvailable ? 800 : 50)
-             } catch (wT) {}
-           }
-           async _isAvailable() {
- ... (6 more removed lines; see GitHub link above)
+           this._elementToAttachTo = pp, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsA … [truncated]
+         }
+       }
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
+       }
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const pp = navigator.getGamepads();
+           for (const op of pp) op && this._addGamePad(op)
+         }
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Fp.Mouse, 0, 0, 0)
+       }
+       _addGamePad(pp) {
+         const op = this._getGamepadDeviceType(pp.id),
+           gp = pp.index;
+ ... (25 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3140-L3145` → after: `L27831-L27842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27831-L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27831-L27842) · [Before (L3140-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3140-L3145)

```diff
-           async _withPendingWrite(TT) {
-             this.pendingWrites++;
-             try {
-               await TT()
-             } finally {
-               this.pendingWrites--
+         }, this._keyboardUpEvent = pp => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Fp.Keyboard, 0, 255));
+           const op = this._inputs[Fp.Keyboard][0];
+           if (op) {
+             op[pp.keyCode] = 0;
+             const gp = pp;
+             if (gp.inputIndex = pp.keyCode, this._usingMacOs && "Meta" === pp.key && this._metaKeys.length > 0) {
+               for (const pp of this._metaKeys) {
+                 const gp = Xp.CreateDeviceEvent(Fp.Keyboard, 0, pp, 0, this, this._elementToAttachTo);
+                 op[pp] = 0, this._onInputChanged(Fp.Keyboard, 0, gp)
+               }
+               this._metaKeys.splice(0, this._metaKeys.length)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3147-L3173` → after: `L27844-L27955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27844-L27955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27844-L27955) · [Before (L3147-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3147-L3173)

```diff
-           }
-           async _set(TT, wT) {
-             return this._withPendingWrite((async () => (await this._withRetries((NT => jd(NT, TT, wT))), this.localCache[TT] = wT, this.notifyServiceWorker(TT))))
-           }
-           async _get(TT) {
-             const wT = await this._withRetries((wT => async function(TT, wT) {
-               const NT = cd(TT, !1).get(wT),
-                 dT = await new Ed(NT).toPromise();
-               return void 0 === dT ? null : dT.value
-             }(wT, TT)));
-             return this.localCache[TT] = wT, wT
-           }
-           async _remove(TT) {
-             return this._withPendingWrite((async () => (await this._withRetries((wT => Pd(wT, TT))), delete this.localCache[TT], this.notifyServiceWorker(TT))))
-           }
-           async _poll() {
- ... (11 more removed lines; see GitHub link above)
+             this._onInputChanged(Fp.Keyboard, 0, gp)
+           }
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const pp = this._inputs[Fp.Keyboard][0];
+             for (let op = 0; op < pp.length; op++)
+               if (0 !== pp[op]) {
+                 pp[op] = 0;
+                 const gp = Xp.CreateDeviceEvent(Fp.Keyboard, 0, op, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(Fp.Keyboard, 0, gp)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
+           }
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, dp.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+ ... (96 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3194-L3195` → after: `L27958-L27967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27958-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L27958-L27967) · [Before (L3194-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3194-L3195)

```diff
-           _removeListener(TT, wT) {
-             this.listeners[TT] && (this.listeners[TT].delete(wT), 0 === this.listeners[TT].size && delete this.listeners[TT]), 0 === Object.keys(this.listeners).length && this.stopPolling()
+           if (this.isDeviceAvailable(Fp.Touch)) {
+             const pp = this._inputs[Fp.Touch];
+             for (let op = 0; op < this._activeTouchIds.length; op++) {
+               const gp = this._activeTouchIds[op];
+               if (this._elementToAttachTo.hasPointerCapture?.(gp) && this._elementToAttachTo.releasePointerCapture(gp), -1 !== gp && 1 === pp[op]?.[Ap.LeftClick]) {
+                 pp[op][Ap.LeftClick] = 0;
+                 const Zp = Xp.CreateDeviceEvent(Fp.Touch, op, Ap.LeftClick, 0, this, this._elementToAttachTo, gp);
+                 this._onInputChanged(Fp.Touch, op, Zp), this._activeTouchIds[op] = -1, this._onDeviceDisconnected(Fp.Touch, op)
+               }
+             }
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3198-L3222` → after: `L28006-L28032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28006-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28006-L28032) · [Before (L3198-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3198-L3222)

```diff
-         qd.type = "LOCAL";
-         const zd = qd;
-         const sd = 1e12;
-         class pd {
-           constructor(TT) {
-             this.auth = TT, this.counter = sd, this._widgets = new Map
-           }
-           render(TT, wT) {
-             const NT = this.counter;
-             return this._widgets.set(NT, new nd(TT, this.auth.name, wT || {})), this.counter++, NT
-           }
-           reset(TT) {
-             var wT;
-             const NT = TT || sd;
-             null === (wT = this._widgets.get(NT)) || void 0 === wT || wT.delete(), this._widgets.delete(NT)
-           }
- ... (9 more removed lines; see GitHub link above)
+       }
+       _getGamepadDeviceType(pp) {
+         return -1 !== pp.indexOf("054c") ? -1 !== pp.indexOf("0ce6") ? Fp.DualSense : Fp.DualShock : -1 !== pp.indexOf("Xbox One") || -1 !== pp.search("Xbox 360") || -1 !== pp.search("xinput") || -1 !== pp.indexOf("045e") && -1 === pp.indexOf("Surface Dock") ? Fp.Xbox : -1 !== pp … [truncated]
+       }
+       _getPointerType(pp) {
+         let op = Fp.Mouse;
+         return ("touch" === pp.pointerType || "pen" === pp.pointerType || pp.touches) && (op = Fp.Touch), op
+       }
+     }
+     class Gp {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = op, this.deviceSlot = gp, this.onInputChangedObservable = new Op.d, this._deviceInputSystem = pp
+       }
+       getInput(pp) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, pp)
+ ... (11 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3225-L3265` → after: `L28068-L28115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28068-L28115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28068-L28115) · [Before (L3225-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3225-L3265)

```diff
-         class nd {
-           constructor(TT, wT, NT) {
-             this.params = NT, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
-               this.execute()
-             };
-             const dT = "string" === typeof TT ? document.getElementById(TT) : TT;
-             UT(dT, "argument-error", {
-               appName: wT
-             }), this.container = dT, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
-           }
-           getResponse() {
-             return this.checkIfDeleted(), this.responseToken
-           }
-           delete() {
-             this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
-           }
- ... (25 more removed lines; see GitHub link above)
+         return this._devices[pp] && void 0 !== this._devices[pp][op] ? this._devices[pp][op] : null
+       }
+       getDeviceSources(pp) {
+         return this._devices[pp] ? this._devices[pp].filter((pp => !!pp)) : []
+       }
+       constructor(pp) {
+         const op = Object.keys(Fp).length / 2;
+         this._devices = new Array(op), this._firstDevice = new Array(op), this._engine = pp, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new wp(pp)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Op.d((pp => {
+           for (const op of this._devices)
+             if (op)
+               for (const gp of op) gp && this.onDeviceConnectedObservable.notifyObserver(pp, gp)
+         })), this.onDeviceDisconnectedObservable = new Op.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = pp.NK.add((() => {
+           this.dispose()
+         }))
+       }
+       dispose() {
+ ... (32 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3268-L3304` → after: `L28118-L28187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28118-L28187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28118-L28187) · [Before (L3268-L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3268-L3304)

```diff
-         const vd = lw("rcb"),
-           Jd = new ET(3e4, 6e4);
-         class Od {
-           constructor() {
-             var TT;
-             this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (TT = ld().grecaptcha) || void 0 === TT ? void 0 : TT.render)
-           }
-           load(TT) {
-             let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-             return UT(function(TT) {
-               return TT.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(TT)
-             }(wT), TT, "argument-error"), this.shouldResolveImmediately(wT) && fw(ld().grecaptcha) ? Promise.resolve(ld().grecaptcha) : new Promise(((NT, yT) => {
-               const rT = ld().setTimeout((() => {
-                 yT(uT(TT, "network-request-failed"))
-               }), Jd.get());
-               ld()[vd] = () => {
- ... (21 more removed lines; see GitHub link above)
+       }
+     }
+     var Hp = gp(42533);
+     class Yp {
+       constructor() {
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
+       }
+       get singleClick() {
+         return this._singleClick
+       }
+       get PD() {
+         return this._doubleClick
+       }
+       get hasSwiped() {
+         return this._hasSwiped
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3306-L3310` → after: `L28189-L28302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28189-L28302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28189-L28302) · [Before (L3306-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3306-L3310)

```diff
-         class Cd {
-           async load(TT) {
-             return new pd(TT)
-           }
-           clearedOneInstance() {}
+         const zp = op.inputIndex >= Ap.MouseWheelX && op.inputIndex <= Ap.MouseWheelZ ? Sp.b.POINTERWHEEL : Sp.b.POINTERMOVE;
+         let Op;
+         gp.onPointerMove && (pp = pp || this._pickMove(op), gp.onPointerMove(op, pp, zp)), pp ? (Op = new Sp.e(zp, op, pp), this._setRayOnPointerInfo(pp, op)) : (Op = new Sp.e(zp, op, null, this), this._movePointerInfo = Op), gp.onPointerObservable.hasObservers() && gp.onPointerO … [truncated]
+       }
+       _setRayOnPointerInfo(pp, op) {
+         const gp = this._scene;
+         pp && Hp.b._IsPickingAvailable && (pp.ray || (pp.ray = gp.createPickingRay(op.offsetX, op.offsetY, Ip.c.Identity(), gp.activeCamera)))
+       }
+       _addCameraPointerObserver(pp, op) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(pp, op)
+       }
+       _removeCameraPointerObserver(pp) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(pp)
+       }
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+ ... (98 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3312-L3341` → after: `L28304-L28310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28304-L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28304-L28310) · [Before (L3312-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3312-L3341)

```diff
-         const Zd = "recaptcha",
-           Id = {
-             theme: "light",
-             type: "image"
-           };
-         class td {
-           constructor(TT) {
-             let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Id),
-               NT = arguments.length > 2 ? arguments[2] : void 0;
-             this.parameters = wT, this.type = Zd, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Ew(NT), this.isInvisible = "invisible" === this.parameters.size, UT("undefined" !== type … [truncated]
-             const dT = "string" === typeof TT ? document.getElementById(TT) : TT;
-             UT(dT, this.auth, "argument-error"), this.container = dT, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Cd : new Od, this.validateStartingState()
-           }
-           async verify() {
-             this.assertNotDestroyed();
-             const TT = await this.render(),
- ... (14 more removed lines; see GitHub link above)
+         if (!gp.ignore) {
+           const Tp = new Sp.e(Sp.b.POINTERUP, op, pp);
+           if (this._setRayOnPointerInfo(pp, op), Zp.onPointerObservable.notifyObservers(Tp, Sp.b.POINTERUP), Zp.onPointerUp && Zp.onPointerUp(op, pp, Sp.b.POINTERUP), !gp.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
+             let Tp = 0;
+             if (gp.singleClick ? Tp = Sp.b.POINTERTAP : gp.PD && (Tp = Sp.b.POINTERDOUBLETAP), Tp) {
+               const gp = new Sp.e(Tp, op, pp);
+               Zp.onPointerObservable.hasObservers() && Zp.onPointerObservable.hasSpecificMask(Tp) && Zp.onPointerObservable.notifyObservers(gp, Tp)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3355-L3356` → after: `L28313-L28329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28313-L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28313-L28329) · [Before (L3355-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3355-L3356)

```diff
-           validateStartingState() {
-             UT(!this.parameters.sitekey, this.auth, "argument-error"), UT(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), UT("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
+         }
+       }
+       isPointerCaptured() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[pp]
+       }
+       attachControl() {
+         let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const Tp = this._scene,
+           zp = Tp.kU();
+         Zp || (Zp = zp.getInputElement()), this._alreadyAttached && this.detachControl(), Zp && (this._alreadyAttachedTo = Zp), this._deviceSourceManager = new Pp(zp), this._initActionManager = pp => {
+           if (!this._meshPickProceed) {
+             const op = Tp.skipPointerUpPicking || 0 === Tp._registeredActions && !this._checkForPicking() && !Tp.onPointerUp ? null : Tp.hb(this._unTranslatedPointerX, this._unTranslatedPointerY, Tp.pointerUpPredicate, Tp.pointerUpFastCheck, Tp.cameraToUseForPointers, Tp.pointerU … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3358-L3363` → after: `L28331-L28357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28331-L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28331-L28357) · [Before (L3358-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3358-L3363)

```diff
-           makeTokenCallback(TT) {
-             return wT => {
-               if (this.tokenChangeListeners.forEach((TT => TT(wT))), "function" === typeof TT) TT(wT);
-               else if ("string" === typeof TT) {
-                 const NT = ld()[TT];
-                 "function" === typeof NT && NT(wT)
+           return pp
+         }, this._delayedSimpleClick = (pp, op, gp) => {
+           if ((Date.now() - this._previousStartingPointerTime > xp.DoubleClickDelay && !this._doubleClickOccured || pp !== this._previousButtonPressed) && (this._doubleClickOccured = !1, op.singleClick = !0, op.ignore = !1, this._delayedClicks[pp])) {
+             const op = this._delayedClicks[pp].evt,
+               gp = Sp.b.POINTERTAP,
+               Zp = new Sp.e(gp, op, this._currentPickResult);
+             Tp.onPointerObservable.hasObservers() && Tp.onPointerObservable.hasSpecificMask(gp) && Tp.onPointerObservable.notifyObservers(Zp, gp), this._delayedClicks[pp] = null
+           }
+         }, this._initClickEvent = (pp, op, gp, Zp) => {
+           const Tp = new Yp;
+           this._currentPickResult = null;
+           let zp = null,
+             Op = pp.hasSpecificMask(Sp.b.POINTERPICK) || op.hasSpecificMask(Sp.b.POINTERPICK) || pp.hasSpecificMask(Sp.b.POINTERTAP) || op.hasSpecificMask(Sp.b.POINTERTAP) || pp.hasSpecificMask(Sp.b.POINTERDOUBLETAP) || op.hasSpecificMask(Sp.b.POINTERDOUBLETAP);
+           !Op && Rp && (zp = this._initActionManager(zp, Tp), zp && (Op = zp.hasPickTriggers));
+           let Dp = !1;
+           if (Op = Op && !this._isMultiTouchGesture, Op) {
+ ... (11 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3367-L3377` → after: `L28363-L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28363-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28363-L28398) · [Before (L3367-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3367-L3377)

```diff
-           assertNotDestroyed() {
-             UT(!this.destroyed, this.auth, "internal-error")
-           }
-           async makeRenderPromise() {
-             if (await this.init(), !this.widgetId) {
-               let TT = this.container;
-               if (!this.isInvisible) {
-                 const wT = document.createElement("div");
-                 TT.appendChild(wT), TT = wT
-               }
-               this.widgetId = this.getAssertedRecaptcha().render(TT, this.parameters)
+           Dp || Zp(Tp, this._currentPickResult)
+         }, this._onPointerMove = pp => {
+           if (this._updatePointerPosition(pp), this._latestPointerMoveEvents.set(pp.pointerId, {
+               event: pp,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > xp.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > xp.DragMovementThreshold), zp.isPointerLo … [truncated]
+           if (!Tp.cameraToUseForPointers && !Tp.activeCamera) return;
+           if (Tp.skipPointerMovePicking) return void this._processPointerMove(new jp.d, pp);
+           this._ensurePointerMovePredicate();
+           const op = Tp._registeredActions > 0 || Tp.constantlyUpdateMeshUnderPointer ? this._pickMove(pp) : null;
+           this._processPointerMove(op, pp)
+         }, this._onPointerDown = pp => {
+           const op = this._activePointerIds.indexOf(-1);
+ ... (20 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3379-L3397` → after: `L28400-L28518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28400-L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28400-L28518) · [Before (L3379-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3379-L3397)

```diff
-             return this.widgetId
-           }
-           async init() {
-             UT(eT() && !bd(), this.auth, "internal-error"), await
-             function() {
-               let TT = null;
-               return new Promise((wT => {
-                 "complete" !== document.readyState ? (TT = () => wT(), window.addEventListener("load", TT)) : wT()
-               })).catch((wT => {
-                 throw TT && window.removeEventListener("load", TT), wT
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const TT = await async function(TT) {
-               return (await qT(TT, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
-             }(this.auth);
-             UT(TT, this.auth, "internal-error"), this.parameters.sitekey = TT
- ... (3 more removed lines; see GitHub link above)
+             this._pointerCaptures[pp.pointerId] ? (0 === pp.buttons && (this._pointerCaptures[pp.pointerId] = !1), (Tp.cameraToUseForPointers || Tp.activeCamera) && (Tp.pointerUpPredicate || (Tp.pointerUpPredicate = pp => pp.rG && pp.isVisible && pp.isReady() && pp.isEnabled() && … [truncated]
+           })))
+         }, this._onKeyDown = pp => {
+           const op = Mp.d.KEYDOWN;
+           if (Tp.onPreKeyboardObservable.hasObservers()) {
+             const gp = new Mp.g(op, pp);
+             if (Tp.onPreKeyboardObservable.notifyObservers(gp, op), gp.skipOnKeyboardObservable) return
+           }
+           if (Tp.onKeyboardObservable.hasObservers()) {
+             const gp = new Mp.h(op, pp);
+             Tp.onKeyboardObservable.notifyObservers(gp, op)
+           }
+           Tp.actionManager && Tp.actionManager.processTrigger(14, qp.CreateNewFromScene(Tp, pp))
+         }, this._onKeyUp = pp => {
+           const op = Mp.d.KEYUP;
+           if (Tp.onPreKeyboardObservable.hasObservers()) {
+ ... (103 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3400-L3402` → after: `L28522-L28941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28522-L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28522-L28941) · [Before (L3400-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3400-L3402)

```diff
-         class Qd {
-           constructor(TT, wT) {
-             this.verificationId = TT, this.onConfirmation = wT
+       }
+       set forceWireframe(pp) {
+         this._forceWireframe !== pp && (this._forceWireframe = pp, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(pp) {
+         this._skipFrustumClipping !== pp && (this._skipFrustumClipping = pp)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(pp) {
+         this._forcePointsCloud !== pp && (this._forcePointsCloud = pp, this.markAllMaterialsAsDirty(16))
+       }
+ ... (404 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3404-L3406` → after: `L28943-L28944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28943-L28944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28943-L28944) · [Before (L3404-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3404-L3406)

```diff
-           confirm(TT) {
-             const wT = tw._fromVerification(this.verificationId, TT);
-             return this.onConfirmation(wT)
+           for (pp = 0; pp < this.customRenderTargets.length; ++pp) {
+             this.customRenderTargets[pp].isReadyForRendering() || (Tp = !1)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3409-L3412` → after: `L28947-L29089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28947-L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L28947-L29089) · [Before (L3409-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3409-L3412)

```diff
-         async function Hd(TT, wT, NT) {
-           const yT = Ew(TT),
-             rT = await Ny(yT, wT, (0, dT.J)(NT));
-           return new Qd(rT, (TT => fN(yT, TT)))
+         for (pp = 0; pp < this.geometries.length; pp++) {
+           2 === this.geometries[pp].delayLoadState && (Tp = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const zp of this.activeCameras) zp.isReady(!0) || (Tp = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (Tp = !1));
+         for (const zp of this.gJ) zp.isReady() || (Tp = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const zp of this.proceduralTextures) zp.isReady() || (Tp = !1);
+         if (this.layers)
+           for (const zp of this.layers) zp.isReady() || (Tp = !1);
+         if (this.effectLayers)
+           for (const zp of this.effectLayers) zp.isLayerReady() || (Tp = !1);
+         for (const zp of this._isReadyChecks) zp.isReady() || (Tp = !1);
+         return gp.areAllEffectsReady() || (Tp = !1), gp.currentRenderPassId = Zp, Tp
+       }
+ ... (127 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3414-L3418` → after: `L29091-L29103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29091-L29103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29091-L29103) · [Before (L3414-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3414-L3418)

```diff
-         async function Ty(TT, wT, NT) {
-           const yT = (0, dT.J)(TT);
-           await DN(!1, yT, "phone");
-           const rT = await Ny(yT.auth, wT, (0, dT.J)(NT));
-           return new Qd(rT, (TT => kN(yT, TT)))
+         return gp
+       }
+       addTransformNode(pp) {
+         this._blockEntityCollection || pp.rK() === this && -1 !== pp._indexInSceneTransformNodesArray || (pp._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(pp), pp.parent || pp._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       }
+       removeTransformNode(pp) {
+         const op = pp._indexInSceneTransformNodesArray;
+         if (-1 !== op) {
+           if (op !== this.transformNodes.length - 1) {
+             const pp = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[op] = pp, pp._indexInSceneTransformNodesArray = op
+           }
+           pp._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), pp.parent || pp._removeFromSceneRootNodes()
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3420-L3423` → after: `L29105-L29119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29105-L29119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29105-L29119) · [Before (L3420-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3420-L3423)

```diff
-         async function wy(TT, wT, NT) {
-           const yT = (0, dT.J)(TT),
-             rT = await Ny(yT.auth, wT, (0, dT.J)(NT));
-           return new Qd(rT, (TT => XN(yT, TT)))
+         return this.onTransformNodeRemovedObservable.notifyObservers(pp), op
+       }
+       removeSkeleton(pp) {
+         const op = this.skeletons.indexOf(pp);
+         return -1 !== op && (this.skeletons.splice(op, 1), this.onSkeletonRemovedObservable.notifyObservers(pp), this._executeActiveContainerCleanup(this._activeSkeletons)), op
+       }
+       removeMorphTargetManager(pp) {
+         const op = this.morphTargetManagers.indexOf(pp);
+         return -1 !== op && this.morphTargetManagers.splice(op, 1), op
+       }
+       removeLight(pp) {
+         const op = this.lights.indexOf(pp);
+         if (-1 !== op) {
+           for (const op of this.meshes) op._removeLightSource(pp, !1);
+           this.lights.splice(op, 1), this.sortLightsByPriority(), pp.parent || pp._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(pp)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3425-L3476` → after: `L29121-L29126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29121-L29126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29121-L29126) · [Before (L3425-L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3425-L3476)

```diff
-         async function Ny(TT, wT, NT) {
-           var dT;
-           const yT = await NT.verify();
-           try {
-             let rT;
-             if (UT("string" === typeof yT, TT, "argument-error"), UT(NT.type === Zd, TT, "argument-error"), rT = "string" === typeof wT ? {
-                 phoneNumber: wT
-               } : wT, "session" in rT) {
-               const wT = rT.session;
-               if ("phoneNumber" in rT) {
-                 UT("enroll" === wT.type, TT, "internal-error");
-                 const NT = await
-                 function(TT, wT) {
-                   return qT(TT, "POST", "/v2/accounts/mfaEnrollment:start", PT(TT, wT))
-                 }(TT, {
-                   idToken: wT.credential,
- ... (36 more removed lines; see GitHub link above)
+         return op
+       }
+       removeCamera(pp) {
+         const op = this.cameras.indexOf(pp);
+         if (-1 !== op && (this.cameras.splice(op, 1), pp.parent || pp._removeFromSceneRootNodes()), this.activeCameras) {
+           const op = this.activeCameras.indexOf(pp); - 1 !== op && this.activeCameras.splice(op, 1)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3478-L3479` → after: `L29128-L29154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29128-L29154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29128-L29154) · [Before (L3478-L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3478-L3479)

```diff
-         async function dy(TT, wT) {
-           await AN((0, dT.J)(TT), wT)
+         return this.activeCamera === pp && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(pp), op
+       }
+       removeParticleSystem(pp) {
+         const op = this.gJ.indexOf(pp);
+         return -1 !== op && (this.gJ.splice(op, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(pp), op
+       }
+       removeAnimation(pp) {
+         const op = this.animations.indexOf(pp);
+         return -1 !== op && this.animations.splice(op, 1), op
+       }
+       stopAnimation(pp, op, gp) {}
+       removeAnimationGroup(pp) {
+         const op = this.animationGroups.indexOf(pp);
+         return -1 !== op && this.animationGroups.splice(op, 1), this.onAnimationGroupRemovedObservable.notifyObservers(pp), op
+       }
+       removeMultiMaterial(pp) {
+ ... (11 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3481-L3496` → after: `L29156-L29533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29156-L29533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29156-L29533) · [Before (L3481-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3481-L3496)

```diff
-         class yy {
-           constructor(TT) {
-             this.providerId = yy.PROVIDER_ID, this.auth = Ew(TT)
-           }
-           verifyPhoneNumber(TT, wT) {
-             return Ny(this.auth, TT, (0, dT.J)(wT))
-           }
-           static credential(TT, wT) {
-             return tw._fromVerification(TT, wT)
-           }
-           static credentialFromResult(TT) {
-             const wT = TT;
-             return yy.credentialFromTaggedObject(wT)
-           }
-           static credentialFromError(TT) {
-             return yy.credentialFromTaggedObject(TT.customData || {})
+         return this.onMaterialRemovedObservable.notifyObservers(pp), op
+       }
+       removeActionManager(pp) {
+         const op = this.actionManagers.indexOf(pp);
+         return -1 !== op && this.actionManagers.splice(op, 1), op
+       }
+       removeTexture(pp) {
+         const op = this.textures.indexOf(pp);
+         return -1 !== op && this.textures.splice(op, 1), this.onTextureRemovedObservable.notifyObservers(pp), op
+       }
+       removeFrameGraph(pp) {
+         const op = this.frameGraphs.indexOf(pp);
+         return -1 !== op && this.frameGraphs.splice(op, 1), this.onFrameGraphRemovedObservable.notifyObservers(pp), op
+       }
+       removeObjectRenderer(pp) {
+         const op = this.objectRenderers.indexOf(pp);
+ ... (362 more added lines; see GitHub link above)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3498-L3507` → after: `L29535-L29543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29535-L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29535-L29543) · [Before (L3498-L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3498-L3507)

```diff
-           static credentialFromTaggedObject(TT) {
-             let {
-               _tokenResponse: wT
-             } = TT;
-             if (!wT) return null;
-             const {
-               phoneNumber: NT,
-               temporaryProof: dT
-             } = wT;
-             return NT && dT ? tw._fromTokenResponse(NT, dT) : null
+         }
+         return null
+       }
+       getMorphTargetByName(pp) {
+         for (let op = 0; op < this.morphTargetManagers.length; ++op) {
+           const gp = this.morphTargetManagers[op];
+           for (let op = 0; op < gp.numTargets; ++op) {
+             const Zp = gp.getTarget(op);
+             if (Zp.name === pp) return Zp
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3510-L3512` → after: `L29546-L29551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29546-L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29546-L29551) · [Before (L3510-L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3510-L3512)

```diff
- 
-         function ry(TT, wT) {
-           return wT ? rw(wT) : (UT(TT._popupRedirectResolver, TT, "argument-error"), TT._popupRedirectResolver)
+         return null
+       }
+       getPostProcessByName(pp) {
+         for (let op = 0; op < this.postProcesses.length; ++op) {
+           const gp = this.postProcesses[op];
+           if (gp.name === pp) return gp
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3514-L3520` → after: `L29553-L29670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29553-L29670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29553-L29670) · [Before (L3514-L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3514-L3520)

```diff
-         yy.PROVIDER_ID = "phone", yy.PHONE_SIGN_IN_METHOD = "phone";
-         class xy extends zw {
-           constructor(TT) {
-             super("custom", "custom"), this.params = TT
-           }
-           _getIdTokenResponse(TT) {
-             return Cw(TT, this._buildIdpRequest())
+         return null
+       }
+       isActiveMesh(pp) {
+         return -1 !== this._activeMeshes.indexOf(pp)
+       }
+       get uid() {
+         return this._uid || (this._uid = Zp.f.RandomId()), this._uid
+       }
+       addExternalData(pp, op) {
+         return this._externalData || (this._externalData = new ap), this._externalData.add(pp, op)
+       }
+       getExternalData(pp) {
+         return this._externalData ? this._externalData.get(pp) : null
+       }
+       getOrAddExternalDataWithFactory(pp, op) {
+         return this._externalData || (this._externalData = new ap), this._externalData.getOrAddWithFactory(pp, op)
+ ... (102 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3522-L3523` → after: `L29672-L29674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29672-L29674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29672-L29674) · [Before (L3522-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3522-L3523)

```diff
-           _linkToIdToken(TT, wT) {
-             return Cw(TT, this._buildIdpRequest(wT))
+           if (this._activeParticleSystems) {
+             const pp = this._activeParticleSystems.length;
+             for (let op = 0; op < pp; op++) this._activeParticleSystems.data[op].animate()
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3525-L3526` → after: `L29676-L29700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29676-L29700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29676-L29700) · [Before (L3525-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3525-L3526)

```diff
-           _getReauthenticationResolver(TT) {
-             return Cw(TT, this._buildIdpRequest())
+           return void this._renderingManager.resetSprites()
+         }
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let Tp = 0, zp = this._beforeEvaluateActiveMeshStage; Tp < zp.length; Tp++) {
+           zp[Tp].action()
+         }
+         const pp = this.getActiveMeshCandidates(),
+           op = pp.length,
+           gp = Qp.e.Enabled,
+           Zp = this.customLODSelector;
+         for (let Tp = 0; Tp < op; Tp++) {
+           const op = pp.data[Tp],
+             zp = !Zp && !op.jgp && !op._internalMeshDataInfo?._LODLevels.length;
+           let Op, Dp;
+           if ((zp || (Op = op._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Op ? Op[1] = -1 : (Op = [op, -1], op._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Op))), !op.isBlocked) && (gp && this._totalVertices.addCount(op.getTotalVertices() … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3528-L3538` → after: `L29702-L29726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29702-L29726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29702-L29726) · [Before (L3528-L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3528-L3538)

```diff
-           _buildIdpRequest(TT) {
-             const wT = {
-               requestUri: this.params.requestUri,
-               sessionId: this.params.sessionId,
-               postBody: this.params.postBody,
-               tenantId: this.params.tenantId,
-               pendingToken: this.params.pendingToken,
-               returnSecureToken: !0,
-               returnIdpCredential: !0
-             };
-             return TT && (wT.idToken = TT), wT
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let pp = 0; pp < this.gJ.length; pp++) {
+             const op = this.gJ[pp];
+             if (!op.isStarted() || !op.emitter) continue;
+             const gp = op.emitter;
+             gp.position && !gp.isEnabled() || (this._activeParticleSystems.push(op), op.animate(), this._renderingManager.dispatchParticles(op))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(pp) {
+         this._skeletonsEnabled && pp.skeleton && (this._activeSkeletons.pushNoDuplicate(pp.skeleton) && (pp.skeleton.prepare(), this._activeBones.addCount(pp.skeleton.bones.length, !1)), pp.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(pp) && this.frameG … [truncated]
+       }
+       _activeMesh(pp, op) {
+ ... (9 more added lines; see GitHub link above)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3541-L3543` → after: `L29729-L29757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29729-L29757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29729-L29757) · [Before (L3541-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3541-L3543)

```diff
- 
-         function Yy(TT) {
-           return uN(TT.auth, new xy(TT), TT.bypassAuthState)
+       }
+       updateTransformMatrix(pp) {
+         const op = this.activeCamera;
+         if (op)
+           if (op._renderingMultiview) {
+             const gp = op._rigCameras[0],
+               Zp = op._rigCameras[1];
+             this.setTransformMatrix(gp.getViewMatrix(), gp.getProjectionMatrix(pp), Zp.getViewMatrix(), Zp.getProjectionMatrix(pp))
+           } else this.setTransformMatrix(op.getViewMatrix(), op.getProjectionMatrix(pp))
+       }
+       _bindFrameBuffer(pp) {
+         let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (pp && pp._multiviewTexture ? pp._multiviewTexture._bindFrameBuffer() : pp && pp.outputRenderTarget ? pp.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(pp) {
+         if (pp && pp._multiviewTexture);
+ ... (13 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3545-L3551` → after: `L29759-L29762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29759-L29762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29759-L29762) · [Before (L3545-L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3545-L3551)

```diff
- 
-         function Gy(TT) {
-           const {
-             auth: wT,
-             user: NT
-           } = TT;
-           return UT(NT, wT, "internal-error"), MN(NT, new xy(TT), TT.bypassAuthState)
+         this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = pp.outputRenderTarget?.renderPassId ?? pp.renderPassId ?? 0, this._evaluateActiveMeshes();
+         for (let Zp = 0; Zp < this._softwareSkinnedMeshes.length; Zp++) {
+           const pp = this._softwareSkinnedMeshes.data[Zp];
+           pp.applySkeleton(pp.skeleton)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3553-L3558` → after: `L29764-L29766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29764-L29766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29764-L29766) · [Before (L3553-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3553-L3558)

```diff
-         async function oy(TT) {
-           const {
-             auth: wT,
-             user: NT
-           } = TT;
-           return UT(NT, wT, "internal-error"), AN(NT, new xy(TT), TT.bypassAuthState)
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), pp.customRenderTargets && pp.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(pp.customRenderTargets), op  … [truncated]
+         for (let Zp = 0, Dp = this._gatherActiveCameraRenderTargetsStage; Zp < Dp.length; Zp++) {
+           Dp[Zp].action(this._renderTargets)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3560-L3574` → after: `L29768-L29779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29768-L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29768-L29779) · [Before (L3560-L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3560-L3574)

```diff
-         class Vy {
-           constructor(TT, wT, NT, dT) {
-             let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-             this.auth = TT, this.resolver = NT, this.user = dT, this.bypassAuthState = yT, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(wT) ? wT : [wT]
-           }
-           execute() {
-             return new Promise((async (TT, wT) => {
-               this.pendingPromise = {
-                 resolve: TT,
-                 reject: wT
-               };
-               try {
-                 this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
-               } catch (NT) {
-                 this.reject(NT)
+         let zp = !1;
+         if (this.renderTargetsEnabled) {
+           let pp;
+           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
+             Zp.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             const op = this.getBoundingBoxRenderer?.();
+             for (let gp = 0; gp < this._renderTargets.length; gp++) {
+               const Zp = this._renderTargets.data[gp];
+               if (Zp._shouldRender()) {
+                 this._renderId++;
+                 const gp = Zp.activeCamera && Zp.activeCamera !== this.activeCamera;
+                 op && !pp && (pp = op.renderList.length > 0 ? op.renderList.data.slice() : [], pp.length = op.renderList.length), Zp.render(gp, this.dumpNextRenderTargets), zp = !0
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3603-L3618` → after: `L29784-L29788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29784-L29788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29784-L29788) · [Before (L3603-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3603-L3618)

```diff
-           onError(TT) {
-             this.reject(TT)
-           }
-           getIdpTask(TT) {
-             switch (TT) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return Yy;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return oy;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return Gy;
-               default:
-                 MT(this.auth, "internal-error")
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const op = this.getBoundingBoxRenderer?.();
+             op && !pp && (pp = op.renderList.length > 0 ? op.renderList.data.slice() : [], pp.length = op.renderList.length);
+             for (let pp = 0, gp = this._cameraDrawRenderTargetStage; pp < gp.length; pp++) {
+               zp = gp[pp].action(this.activeCamera) || zp
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3621-L3629` → after: `L29792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29792) · [Before (L3621-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3621-L3629)

```diff
-           resolve(TT) {
-             bT(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(TT), this.unregisterAndCleanUp()
-           }
-           reject(TT) {
-             bT(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(TT), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
+           this._intermediateRendering = !1
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3631-L3685` → after: `L29794-L29796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29794-L29796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29794-L29796) · [Before (L3631-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3631-L3685)

```diff
-         const hy = new ET(2e3, 1e4);
-         async function my(TT, wT, NT) {
-           const dT = Ew(TT);
-           kT(TT, wT, wN);
-           const yT = ry(dT, NT);
-           return new Fy(dT, "signInViaPopup", wT, yT).executeNotNull()
-         }
-         async function Wy(TT, wT, NT) {
-           const yT = (0, dT.J)(TT);
-           kT(yT.auth, wT, wN);
-           const rT = ry(yT.auth, NT);
-           return new Fy(yT.auth, "reauthViaPopup", wT, rT, yT).executeNotNull()
-         }
-         async function By(TT, wT, NT) {
-           const yT = (0, dT.J)(TT);
-           kT(yT.auth, wT, wN);
- ... (39 more removed lines; see GitHub link above)
+         zp && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || pp._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let Zp = 0, Dp = this._beforeCameraDrawStage; Zp < Dp.length; Zp++) {
+           Dp[Zp].action(this.activeCamera)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3687-L3707` → after: `L29798-L29837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29798-L29837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29798-L29837) · [Before (L3687-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3687-L3707)

```diff
-         Fy.currentPopupAction = null;
-         const Ry = "pendingRedirect",
-           Sy = new Map;
-         class Ay extends Vy {
-           constructor(TT, wT) {
-             super(TT, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], wT, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
-           }
-           async execute() {
-             let TT = Sy.get(this.auth._key());
-             if (!TT) {
-               try {
-                 const wT = await async function(TT, wT) {
-                   const NT = fy(wT),
-                     dT = uy(TT);
-                   if (!await dT._isAvailable()) return !1;
-                   const yT = "true" === await dT._get(NT);
- ... (5 more removed lines; see GitHub link above)
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const Op = Tp.snapshotRendering && 1 === Tp.snapshotRenderingMode;
+         Op && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Op), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let Zp = 0, Dp = this._afterCameraDrawStage; Zp < Dp.length; Zp++) {
+           Dp[Zp].action(this.activeCamera)
+         }
+         if (this.postProcessManager && !pp._multiviewTexture) {
+           const op = pp.outputRenderTarget ? pp.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(pp.isIntermediate, op)
+         }
+         for (let Zp = 0, Dp = this._afterCameraPostProcessStage; Zp < Dp.length; Zp++) {
+           Dp[Zp].action(this.activeCamera)
+         }
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
+       }
+       _processSubCameras(pp) {
+ ... (24 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3726-L3727` → after: `L29841-L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29841-L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29841-L29856) · [Before (L3726-L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3726-L3727)

```diff
-         async function Dy(TT, wT) {
-           return uy(TT)._set(fy(wT), "true")
+       }
+       _advancePhysicsEngineStep(pp) {}
+       _animate(pp) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let pp = Math.max(ag.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ag.MaxDeltaTime)) + this._timeAccumulator;
+           const op = this._engine.getTimeStep(),
+             gp = 1e3 / op / 1e3;
+           let Zp = 0;
+           const Tp = this._engine.getLockstepMaxSteps();
+           let zp = Math.floor(pp / op);
+           for (zp = Math.min(zp, Tp); pp > 0 && Zp < zp;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = op * gp, this._animate(op), this.onAfterAnimationsObservable.notifyObservers(this), this.KZp && this._advancePhysicsEngineStep(op), this.onAfterStep … [truncated]
+           this._timeAccumulator = pp < 0 ? 0 : pp
+         } else {
+           const pp = this.useConstantAnimationDeltaTime ? 16 : Math.max(ag.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ag.MaxDeltaTime));
+           this._animationRatio = .06 * pp, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.KZp && this._advancePhysicsEngineStep(pp)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3729-L3731` → after: `L29858-L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29858-L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29858-L29884) · [Before (L3729-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3729-L3731)

```diff
- 
-         function My(TT, wT) {
-           Sy.set(TT._key(), wT)
+       }
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
+       }
+       _checkCameraRenderTarget(pp) {
+         if (pp?.outputRenderTarget && !pp?.isRigCamera && (pp.outputRenderTarget._cleared = !1), pp?.rigCameras?.length)
+           for (let op = 0; op < pp.rigCameras.length; ++op) {
+             const gp = pp.rigCameras[op].outputRenderTarget;
+             gp && (gp._cleared = !1)
+           }
+       }
+       resetDrawCache(pp) {
+         if (this.meshes)
+           for (const op of this.meshes) op.resetDrawCache(pp)
+       }
+       _renderWithFrameGraph() {
+ ... (11 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3733-L3735` → after: `L29886-L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29886-L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29886-L29897) · [Before (L3733-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3733-L3735)

```diff
- 
-         function uy(TT) {
-           return rw(TT._redirectPersistence)
+       }
+       _renderWithFrameGraphAfterBeforeRender(pp) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const op = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Zp.f.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let pp = 0; pp < this._renderTargets.length; pp++) {
+             const gp = this._renderTargets.data[pp],
+               Zp = gp.activeCamera || op;
+             this._renderRenderTarget(gp, Zp, !0, this.dumpNextRenderTargets)
+           }
+           Zp.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3737-L3739` → after: `L29899-L29901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29899-L29901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29899-L29901) · [Before (L3737-L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3737-L3739)

```diff
- 
-         function fy(TT) {
-           return Gw(Ry, TT.config.apiKey, TT.name)
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let gp = 0, Zp = this._beforeClearStage; gp < Zp.length; gp++) {
+           Zp[gp].action()
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3741-L3792` → after: `L29903-L29929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29903-L29929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29903-L29929) · [Before (L3741-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3741-L3792)

```diff
- 
-         function ky(TT, wT, NT) {
-           return async function(TT, wT, NT) {
-             const dT = Ew(TT);
-             kT(TT, wT, wN), await dT._initializationPromise;
-             const yT = ry(dT, NT);
-             return await Dy(yT, dT), yT._openRedirect(dT, wT, "signInViaRedirect")
-           }(TT, wT, NT)
-         }
- 
-         function Xy(TT, wT, NT) {
-           return async function(TT, wT, NT) {
-             const yT = (0, dT.J)(TT);
-             kT(yT.auth, wT, wN), await yT.auth._initializationPromise;
-             const rT = ry(yT.auth, NT);
-             await Dy(rT, yT.auth);
- ... (36 more removed lines; see GitHub link above)
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const op = this.getActiveMeshCandidates(),
+             gp = op.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let pp = 0; pp < gp; pp++) {
+                 const gp = op.data[pp];
+                 gp._internalAbstractMeshDataInfo._wasActiveLastFrame && gp.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const pp = this._activeParticleSystems.length;
+               for (let op = 0; op < pp; op++) this._activeParticleSystems.data[op].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+ ... (11 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3794-L3795` → after: `L29931-L29980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29931-L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29931-L29980) · [Before (L3794-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3794-L3795)

```diff
-           unregisterConsumer(TT) {
-             this.consumers.delete(TT)
+         }
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, pp._shouldRender()) {
+           if (this._renderId++, this.activeCamera = op, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), pp.render(gp, Zp)
+         }
+         this._intermediateRendering = !1
+       }
+       render() {
+         let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.Kx) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3797-L3813` → after: `L29982-L29984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29982-L29984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29982-L29984) · [Before (L3797-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3797-L3813)

```diff
-           onEvent(TT) {
-             if (this.hasEventBeenHandled(TT)) return !1;
-             let wT = !1;
-             return this.consumers.forEach((NT => {
-               this.isEventForConsumer(TT, NT) && (wT = !0, this.sendToConsumer(TT, NT), this.saveEventToCache(TT))
-             })), this.hasHandledPotentialRedirect || ! function(TT) {
-               switch (TT.type) {
-                 case "signInViaRedirect":
-                 case "linkViaRedirect":
-                 case "reauthViaRedirect":
-                   return !0;
-                 case "unknown":
-                   return Ey(TT);
-                 default:
-                   return !1
-               }
- ... (1 more removed lines; see GitHub link above)
+           this._engine.currentRenderPassId = pp?.renderPassId ?? 0, this.activeCamera = pp, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let op = 0, gp = this._beforeClearStage; op < gp.length; op++) {
+             gp[op].action()
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3815-L3820` → after: `L29986-L29988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29986-L29988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29986-L29988) · [Before (L3815-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3815-L3820)

```diff
-           sendToConsumer(TT, wT) {
-             var NT;
-             if (TT.error && !Ey(TT)) {
-               const dT = (null === (NT = TT.error.code) || void 0 === NT ? void 0 : NT.split("auth/")[1]) || "internal-error";
-               wT.onError(uT(this.auth, dT))
-             } else wT.onAuthEvent(TT)
+           this._clearFrameBuffer(this.activeCamera);
+           for (let op = 0, gp = this._gatherRenderTargetsStage; op < gp.length; op++) {
+             gp[op].action(this._renderTargets)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3822-L3824` → after: `L29990-L29994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29990-L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29990-L29994) · [Before (L3822-L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3822-L3824)

```diff
-           isEventForConsumer(TT, wT) {
-             const NT = null === wT.eventId || !!TT.eventId && TT.eventId === wT.eventId;
-             return wT.filter.includes(TT.type) && NT
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let op = 0; op < this.activeCameras.length; op++) this._processSubCameras(this.activeCameras[op], op > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3826-L3827` → after: `L29996-L30004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R29996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L29996-L30004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L29996-L30004) · [Before (L3826-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3826-L3827)

```diff
-           hasEventBeenHandled(TT) {
-             return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ly(TT))
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let gp = 0, Zp = this._afterRenderStage; gp < Zp.length; gp++) {
+           Zp[gp].action()
+         }
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let pp = 0; pp < this._toBeDisposed.length; pp++) {
+             const op = this._toBeDisposed[pp];
+             op && op.dispose()
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3829-L3830` → after: `L30006-L30048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30006-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30006-L30048) · [Before (L3829-L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3829-L3830)

```diff
-           saveEventToCache(TT) {
-             this.cachedEventUids.add(Ly(TT)), this.lastProcessedEventTime = Date.now()
+           this._toBeDisposed.length = 0
+         }
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let pp = 0; pp < this.materials.length; pp++) this.materials[pp].freeze()
+       }
+       unfreezeMaterials() {
+         for (let pp = 0; pp < this.materials.length; pp++) this.materials[pp].unfreeze()
+       }
+       dispose() {
+         if (this.Kx) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const pp of this._activeAnimatables) pp.onAnimationEndObservable.clear(), pp.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3833-L3835` → after: `L30051-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30051-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30051-L30065) · [Before (L3833-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3833-L3835)

```diff
- 
-         function Ly(TT) {
-           return [TT.type, TT.eventId, TT.sessionId, TT.tenantId].filter((TT => TT)).join("-")
+         Zp = this._engine._virtualScenes.indexOf(this), Zp > -1 && this._engine._virtualScenes.splice(Zp, 1), this._engine.wipeCaches(!0), this.NK.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+       }
+       _disposeList(pp, op) {
+         const gp = pp.slice(0);
+         op = op ?? (pp => pp.dispose());
+         for (const Zp of gp) op(Zp);
+         pp.length = 0
+       }
+       get Kx() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let pp = 0; pp < this.meshes.length; pp++) {
+           const op = this.meshes[pp].geometry;
+           op && op.clearCachedData()
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3837-L3857` → after: `L30067-L30070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30067-L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30067-L30070) · [Before (L3837-L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3837-L3857)

```diff
- 
-         function Ey(TT) {
-           let {
-             type: wT,
-             error: NT
-           } = TT;
-           return "unknown" === wT && "auth/no-auth-event" === (null === NT || void 0 === NT ? void 0 : NT.code)
-         }
-         const iy = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           cy = /^https?/;
-         async function Ky(TT) {
-           if (TT.config.emulator) return;
-           const {
-             authorizedDomains: wT
-           } = await async function(TT) {
-             return qT(TT, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
- ... (5 more removed lines; see GitHub link above)
+       }
+       cleanCachedTextureBuffer() {
+         for (const pp of this.textures) {
+           pp._buffer && (pp._buffer = null)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3859-L3882` → after: `L30072-L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30072-L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30072-L30083) · [Before (L3859-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3859-L3882)

```diff
- 
-         function jy(TT) {
-           const wT = gT(),
-             {
-               protocol: NT,
-               hostname: dT
-             } = new URL(wT);
-           if (TT.startsWith("chrome-extension://")) {
-             const yT = new URL(TT);
-             return "" === yT.hostname && "" === dT ? "chrome-extension:" === NT && TT.replace("chrome-extension://", "") === wT.replace("chrome-extension://", "") : "chrome-extension:" === NT && yT.hostname === dT
-           }
-           if (!cy.test(NT)) return !1;
-           if (iy.test(TT)) return dT === TT;
-           const yT = TT.replace(/\./g, "\\.");
-           return new RegExp("^(.+\\." + yT + "|" + yT + ")$", "i").test(dT)
-         }
- ... (8 more removed lines; see GitHub link above)
+       }
+       getWorldExtends(pp) {
+         const op = new Ip.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           gp = new Ip.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         pp = pp || (() => !0);
+         const Zp = this.meshes.filter(pp);
+         for (const Tp of Zp) {
+           if (Tp.computeWorldMatrix(!0), !Tp.Ey || 0 === Tp.Ey.length || Tp.infiniteDistance) continue;
+           const pp = Tp.sK(),
+             Zp = pp.boundingBox.minimumWorld,
+             zp = pp.boundingBox.maximumWorld;
+           Ip.r.CheckExtends(Zp, op, gp), Ip.r.CheckExtends(zp, op, gp)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3884-L3915` → after: `L30085-L30090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30085-L30090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30085-L30090) · [Before (L3884-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3884-L3915)

```diff
-         let zy = null;
- 
-         function sy(TT) {
-           return zy = zy || function(TT) {
-             return new Promise(((wT, NT) => {
-               var dT, yT, rT;
- 
-               function xT() {
-                 qy(), gapi.load("gapi.iframes", {
-                   callback: () => {
-                     wT(gapi.iframes.getContext())
-                   },
-                   ontimeout: () => {
-                     qy(), NT(uT(TT, "network-request-failed"))
-                   },
-                   timeout: Py.get()
- ... (16 more removed lines; see GitHub link above)
+         return op.x === Number.MAX_VALUE ? {
+           min: Ip.r.Zero(),
+           max: Ip.r.Zero()
+         } : {
+           min: op,
+           max: gp
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3917-L3946` → after: `L30092-L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30092-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30092-L30146) · [Before (L3917-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3917-L3946)

```diff
-         const ay = new ET(5e3, 15e3),
-           py = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           ny = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- ... (14 more removed lines; see GitHub link above)
+       }
+       createPickingRay(pp, op, gp, Zp) {
+         throw (0, vp.h)("Ray")
+       }
+       createPickingRayToRef(pp, op, gp, Zp, Tp) {
+         throw (0, vp.h)("Ray")
+       }
+       createPickingRayInCameraSpace(pp, op, gp) {
+         throw (0, vp.h)("Ray")
+       }
+       createPickingRayInCameraSpaceToRef(pp, op, gp, Zp) {
+         throw (0, vp.h)("Ray")
+       }
+       hb(pp, op, gp, Zp, Tp, zp) {
+         const Op = (0, vp.h)("Ray", !0);
+         return Op && Zg.c.Warn(Op), new jp.d
+ ... (39 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3948-L3962` → after: `L30148-L30219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30148-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30148-L30219) · [Before (L3948-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3948-L3962)

```diff
-         const Jy = {
-           location: "yes",
-           resizable: "yes",
-           statusbar: "yes",
-           toolbar: "no"
-         };
-         class Oy {
-           constructor(TT) {
-             this.window = TT, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (TT) {}
-           }
+         return Zp
+       }
+       getMeshesByTags(pp, op) {
+         return this._getByTags(this.meshes, pp, op)
+       }
+       getCamerasByTags(pp, op) {
+         return this._getByTags(this.cameras, pp, op)
+       }
+       getLightsByTags(pp, op) {
+         return this._getByTags(this.lights, pp, op)
+       }
+       getMaterialByTags(pp, op) {
+         return this._getByTags(this.materials, pp, op).concat(this._getByTags(this.multiMaterials, pp, op))
+       }
+       getTransformNodesByTags(pp, op) {
+         return this._getByTags(this.transformNodes, pp, op)
+ ... (56 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3965-L3997` → after: `L30323-L30344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30323-L30344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30323-L30344) · [Before (L3965-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3965-L3997)

```diff
-         function Cy(TT, wT, NT) {
-           let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const xT = Math.max((window.screen.availHeight - rT) / 2, 0).toString(),
-             YT = Math.max((window.screen.availWidth - yT) / 2, 0).toString();
-           let GT = "";
-           const oT = Object.assign(Object.assign({}, Jy), {
-               width: yT.toString(),
-               height: rT.toString(),
-               top: xT,
-               left: YT
-             }),
-             VT = (0, dT.N)().toLowerCase();
-           NT && (GT = Ww(VT) ? "_blank" : NT), hw(VT) && (wT = wT || "http://localhost", oT.scrollbars = "yes");
-           const hT = Object.entries(oT).reduce(((TT, wT) => {
-             let [NT, dT] = wT;
- ... (17 more removed lines; see GitHub link above)
+     function Ig() {
+       Bg || (Bg = !0, (0, Tg.g)("BABYLON.Scene", ag))
+     }(po = ag.prototype).sortActiveAnimatables ?? (po.sortActiveAnimatables = (0, vp.f)("Scene", "sortActiveAnimatables")), (oo = ag.prototype).beginWeightedAnimation ?? (oo.beginWeightedAnimation = (0, vp.f)("Scene", "beginWeightedAnimation")), (go = ag.prototype).beginAnimation … [truncated]
+   },
+   42514: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp,
+       f: () => Tp
+     });
+     class Zp {}
+     Zp.NAME_EFFECTLAYER = "EffectLayer", Zp.NAME_LAYER = "Layer", Zp.NAME_LENSFLARESYSTEM = "LensFlareSystem", Zp.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Zp.NAME_PARTICLESYSTEM = "ParticleSystem", Zp.NAME_GAMEPAD = "Gamepad", Zp.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class Tp extends Array {
+       constructor(pp) {
+         super(...pp)
+       }
+       static Create() {
+ ... (6 more added lines; see GitHub link above)
```
