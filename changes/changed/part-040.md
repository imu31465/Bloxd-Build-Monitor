# Changed — Bundle Modifications Report (Part 040 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `40 / 106` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (249 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 249. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L3999-L4026` → after: `L30346-L30414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R30346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L30346-L30414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/320.js#L30346-L30414) · [Before (L3999-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/320.js#L3999-L4026)

```diff
-         const Zy = "__/auth/handler",
-           Iy = "emulator/auth/handler",
-           ty = encodeURIComponent("fac");
-         async function Qy(TT, wT, NT, rT, xT, YT) {
-             UT(TT.config.authDomain, TT, "auth-domain-config-required"), UT(TT.config.apiKey, TT, "invalid-api-key");
-             const GT = {
-               apiKey: TT.config.apiKey,
-               appName: TT.name,
-               authType: NT,
-               redirectUrl: rT,
-               v: yT.g,
-               eventId: xT
-             };
-             if (wT instanceof wN) {
-               wT.setDefaultLanguage(TT.languageCode), GT.providerId = wT.providerId || "", (0, dT.S)(wT.getCustomParameters()) || (GT.customParameters = JSON.stringify(wT.getCustomParameters()));
-               for (const [TT, wT] of Object.entries(YT || {})) GT[TT] = wT
- ... (12 more removed lines; see GitHub link above)
+         this.splice(Tp, 0, {
+           index: pp,
+           component: op,
+           action: gp.bind(op)
+         })
+       }
+       clear() {
+         this.length = 0
+       }
+     }
+   },
+   42356: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp,
+       g: () => Op,
+       j: () => Zp,
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L9)

```diff
-   41822: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       VenatusHashedEmailId: () => hT,
-       hashEmailForVenatus: () => VT,
-       normaliseEmailForVenatus: () => oT,
-       startVenatusHashedEmailId: () => mT
+   42560: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => yp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L11-L27` → after: `L8-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L8-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L1057) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/321.js#L11-L27)

```diff
-     var dT = NT(1056),
-       yT = NT(1180),
-       rT = NT(1693),
-       xT = NT(5755),
-       YT = NT(32),
-       GT = NT(1345);
- 
-     function oT(TT) {
-       const wT = TT.trim().toLowerCase(),
-         NT = wT.lastIndexOf("@");
-       return "gmail.com" !== wT.slice(NT + 1) ? wT : `${wT.slice(0,NT).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
-     }
-     async function VT(TT) {
-       const wT = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(oT(TT)));
-       return (0, xT.j)(new Uint8Array(wT))
-     }
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(42356),
+       Tp = gp(42358),
+       zp = gp(42311),
+       Op = gp(42569),
+       Dp = gp(42617),
+       ap = gp(42521),
+       Bp = gp(42436);
+     let Ip = (() => {
+       var pp;
+       let op, gp, Op, Dp, Ip, lp, bp, jp, qp, Cp, ip, Up = [],
+         rp = [],
+         dp = [],
+         Vp = [],
+         vp = [],
+         Sp = [],
+         Rp = [],
+ ... (1034 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L29` → after: `L1059-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1059-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/321.js#L1059-L1151) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/321.js#L29)

```diff
-         this.firebaseSdk = TT, this.setHashedEmail = wT, this.clearHashedEmail = NT, this.sentHash = null, this.latestUpdate = 0
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         super(pp, op, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
+           needAlphaBlending: !1,
+           needAlphaTesting: !1,
+           attributes: ["position", "normal", "uv"],
+           uniforms: ["worldViewProjection"],
+           uniformBuffers: [],
+           samplers: [],
+           externalTextures: [],
+           samplerObjects: [],
+           storageBuffers: [],
+           defines: [],
+           useClipPlane: !1,
+           ...Zp
+         }
+       }
+ ... (77 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L31-L35` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/321.js#L1153-L1154) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/321.js#L31-L35)

```diff
-       async onLogin(TT) {
-         const wT = ++this.latestUpdate,
-           NT = (0, dT.j)(yT.o, TT) ? await this.emailOf(TT) : null,
-           rT = null === NT ? null : await VT(NT);
-         wT === this.latestUpdate && rT !== this.sentHash && (this.sentHash = rT, null === rT ? this.clearHashedEmail() : this.setHashedEmail(rT))
+       setMatrix(pp, op) {
+         return this._checkUniform(pp), this._matrices[pp] = op, this
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L37-L40` → after: `L1156-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1156-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/321.js#L1156-L1474) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/321.js#L37-L40)

```diff
-       async emailOf(TT) {
-         var wT, NT;
-         const dT = null !== (wT = await (null === (NT = await this.firebaseSdk()) || void 0 === NT ? void 0 : NT.getCurrentUserEmail(TT))) && void 0 !== wT ? wT : null;
-         return null === dT && console.warn(`AD: The ${TT} login has no email to hash for Venatus`), dT
+       setMatrices(pp, op) {
+         this._checkUniform(pp);
+         const gp = new Float32Array(16 * op.length);
+         for (let Zp = 0; Zp < op.length; Zp++) {
+           op[Zp].copyToArray(gp, 16 * Zp)
+         }
+         return this._matrixArrays[pp] = gp, this
+       }
+       setMatrix3x3(pp, op) {
+         return this._checkUniform(pp), this._matrices3x3[pp] = op, this
+       }
+       setMatrix2x2(pp, op) {
+         return this._checkUniform(pp), this._matrices2x2[pp] = op, this
+       }
+       setArray2(pp, op) {
+         return this._checkUniform(pp), this._vectors2Arrays[pp] = op, this
+ ... (303 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L45-L61` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/321.js#L1584-L1585) · [Before (L45-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/321.js#L45-L61)

```diff
-       const TT = new hT((() => rT.bloxdSdkManager.firebase()), (TT => {
-           window.__VM.push(((wT, NT) => {
-             NT.Instances.userIdentityManager.setUserHashedUserEmail(TT), console.log("AD: Gave Venatus the hashed email ID", TT)
-           }))
-         }), (() => {
-           window.__VM.push(((TT, wT) => {
-             wT.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         wT = wT => {
-           TT.onLogin(wT.type).catch((TT => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", TT)
-           }))
-         },
-         NT = GT.userContextManager.peekCurrentUserContext();
-       null !== NT && wT(NT), YT.h.subscribe("userContextUpdated", wT)
- ... (1 more removed lines; see GitHub link above)
+       Rp || (Rp = !0, zp.c._LinesMeshParser = (pp, op) => vp.Parse(pp, op))
+     }(rp = vp.prototype).enableEdgesRendering ?? (rp.enableEdgesRendering = (0, Vp.f)("LinesMesh", "enableEdgesRendering")), (dp = Sp.prototype).enableEdgesRendering ?? (dp.enableEdgesRendering = (0, Vp.f)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L143` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L6) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L143)

```diff
-   41830: (TT, wT, NT) => {
-     NT.d(wT, {
-       $c: () => xw,
-       $d: () => aw,
-       $e: () => pN,
-       A: () => mT,
-       Ab: () => Ww,
-       Ae: () => ZN,
-       Bc: () => lT,
-       Bd: () => KT,
-       Bg: () => FN,
-       Cb: () => Yw,
-       De: () => ON,
-       Df: () => Nd,
-       E: () => yw,
-       Ec: () => ow,
- ... (124 more removed lines; see GitHub link above)
+   42823: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Hg
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L145-L801` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L8-L12) · [Before (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L145-L801)

```diff
-     const dT = -2147483648,
-       yT = 12,
-       rT = 12,
-       xT = 4095,
-       YT = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       GT = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (641 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp);
+     const Op = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       Dp = 3e3;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L803-L857` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L14-L23) · [Before (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L803-L857)

```diff
-     function oN(TT, wT, NT, dT, yT) {
-       var rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT, lT, bT, gT, eT;
-       switch (TT) {
-         case 32:
-           return 4 === dT && (null === (rT = yT.tickEnd) || void 0 === rT || rT.call(yT, Sw.wm(wT, NT)), !0);
-         case 33:
-           return 12 === dT && (null === (xT = yT.entitySpawned) || void 0 === xT || xT.call(yT, Aw.serverId(wT, NT), Aw.index(wT, NT), Aw.kind(wT, NT)), !0);
-         case 34:
-           return 12 === dT && (null === (YT = yT.entityDespawned) || void 0 === YT || YT.call(yT, Aw.serverId(wT, NT), Aw.index(wT, NT), Aw.kind(wT, NT)), !0);
-         case 39:
-           return !(dT < 20) && (null === (GT = yT.changeBlockFail) || void 0 === GT || GT.call(yT, Dw.pos(wT, NT, 0), Dw.pos(wT, NT, 1), Dw.pos(wT, NT, 2), Dw.actual(wT, NT), Dw.dataLen(wT, NT), NT + 20, dT - 20), !0);
-         case 46:
-           return 0 === dT && (null === (oT = yT.changeBlockFailEnd) || void 0 === oT || oT.call(yT), !0);
-         case 48:
-           return 20 === dT && (null === (VT = yT.inventoryEvent) || void 0 === VT || VT.call(yT, Mw.what(wT, NT), Mw.value(wT, NT), Mw.pos(wT, NT, 0), Mw.pos(wT, NT, 1), Mw.pos(wT, NT, 2), Mw.block(wT, NT)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function ap(pp) {
+       return pp.down && pp.inPlay && !pp.bound
+     }
+ 
+     function Bp(pp, op) {
+       let gp = 0,
+         Zp = pp.length;
+       for (; gp < Zp;) {
+         const Tp = gp + Zp >> 1;
+         pp[Tp].atMs <= op ? gp = Tp + 1 : Zp = Tp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L917` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L29-L33) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L917)

```diff
-       return hN.buffer !== TT.buffer && (hN = new Uint8Array(TT.buffer)), hN
+       let {
+         code: op,
+         unbound: gp
+       } = pp;
+       return `${op}:${gp}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L920-L923` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L36-L37) · [Before (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L920-L923)

```diff
-     function WN(TT, wT, NT) {
-       const dT = TT.Jh(66, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint8(dT + 0, NT), !0
+     function lp(pp, op) {
+       return op[1] - pp[1] || (pp[0] < op[0] ? -1 : 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L926-L929` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L74-L79) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L926-L929)

```diff
-     function BN(TT, wT, NT) {
-       const dT = TT.Jh(67, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint32(dT + 0, NT, !0), !0
+     function jp(pp) {
+       var op;
+       const gp = bp[pp];
+       if (void 0 !== gp) return gp;
+       const Zp = null !== (op = /^(?:Key|Digit)(.)$/.exec(pp)) && void 0 !== op ? op : /^Numpad(.+)$/.exec(pp);
+       return null !== Zp ? pp.startsWith("Numpad") ? `Num ${Zp[1]}` : Zp[1] : pp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L932-L935` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L86-L91) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L932-L935)

```diff
-     function FN(TT, wT, NT) {
-       const dT = TT.Jh(68, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint8(dT + 0, NT), !0
+     function rp(pp) {
+       const op = Math.max(0, Math.floor(pp / 1e3)),
+         gp = Math.floor(op / 3600),
+         Zp = Math.floor(op % 3600 / 60),
+         Tp = String(op % 60).padStart(2, "0");
+       return gp > 0 ? `${gp}:${String(Zp).padStart(2,"0")}:${Tp}` : `${Zp}:${Tp}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L938-L942` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L94-L95) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L938-L942)

```diff
-     function RN(TT, wT, NT, dT) {
-       const yT = TT.Jh(69, wT, 4 + dT.length);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setUint8(yT + 0, NT), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
+     function dp(pp, op) {
+       return getComputedStyle(pp).getPropertyValue(op).trim()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L945-L949` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L98-L106) · [Before (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L945-L949)

```diff
-     function SN(TT, wT, NT, dT, yT) {
-       const rT = TT.Jh(128, wT, 4 + yT.length);
-       if (rT < 0) return !1;
-       const xT = TT.view;
-       return xT.setUint8(rT + 0, NT), xT.setUint16(rT + 2, dT, !0), mN(xT).set(yT, xT.byteOffset + rT + 4), !0
+     function Vp(pp, op) {
+       switch (pp.kind) {
+         case "note":
+           return pp.label;
+         case "hidden":
+           return op.tabHidden;
+         default:
+           return op[pp.kind]
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L952-L955` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L109-L127) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L952-L955)

```diff
-     function AN(TT, wT, NT) {
-       const dT = TT.Jh(131, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setInt32(dT + 0, NT, !0), !0
+     function vp(pp) {
+       let {
+         draw: op,
+         className: gp
+       } = pp;
+       const Tp = (0, Zp.useRef)(null);
+       return (0, Zp.useEffect)((() => {
+         const pp = Tp.current,
+           gp = pp.getContext("2d");
+         if (null === op || null === gp) return;
+         const {
+           clientWidth: Zp,
+           clientHeight: zp
+         } = pp, Op = window.devicePixelRatio;
+         pp.width = Math.round(Zp * Op), pp.height = Math.round(zp * Op), gp.setTransform(Op, 0, 0, Op, 0, 0), op(gp, Zp, zp, pp)
+       }), [op]), (0, ip.jsx)("canvas", {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L958-L961` → after: `L130-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L130-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L130-L350) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L958-L961)

```diff
-     function DN(TT, wT, NT) {
-       const dT = TT.Jh(132, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint32(dT + 0, NT, !0), !0
+     function Sp(pp) {
+       let {
+         controller: op,
+         frames: gp,
+         input: Tp,
+         markers: zp,
+         inactiveRanges: Op,
+         videoGaps: Bp,
+         labels: Ip
+       } = pp;
+       const {
+         timeline: bp
+       } = op, Sp = (0, Zp.useRef)(null), [Rp, Fp] = (0, Zp.useState)(0), [Ap, yp] = (0, Zp.useState)(null), sp = (0, Zp.useRef)(null), Jp = Math.max(1, bp.durationMs);
+       ! function(pp, op, gp) {
+         (0, Zp.useEffect)((() => {
+           let Zp = 0,
+ ... (205 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L964-L967` → after: `L364-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L364-L373) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L964-L967)

```diff
-     function MN(TT, wT, NT) {
-       const dT = TT.Jh(133, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint32(dT + 0, NT, !0), !0
+     function mp(pp) {
+       const op = pp.filter((pp => pp.endMs > pp.startMs)).sort(((pp, op) => pp.startMs - op.startMs)),
+         gp = [];
+       for (const Zp of op) {
+         const pp = gp.at(-1);
+         void 0 !== pp && Zp.startMs <= pp.endMs ? pp.endMs = Math.max(pp.endMs, Zp.endMs) : gp.push({
+           ...Zp
+         })
+       }
+       return gp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L969-L973` → after: `L375-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L375-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L375-L412) · [Before (L969-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L969-L973)

```diff
- 
-     function uN(TT, wT, NT) {
-       const dT = TT.Jh(144, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint8(dT + 0, NT), !0
+     class Wp {
+       constructor(pp) {
+         this.tl = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.tl = mp(pp), this.positionStarts = [];
+         let op = 0;
+         for (const gp of this.tl) this.positionStarts.push(op), op += gp.endMs - gp.startMs;
+         this.durationMs = op
+       }
+       get startMs() {
+         var pp, op;
+         return null !== (pp = null === (op = this.tl[0]) || void 0 === op ? void 0 : op.startMs) && void 0 !== pp ? pp : 0
+       }
+       get endMs() {
+         var pp, op;
+         return null !== (pp = null === (op = this.tl.at(-1)) || void 0 === op ? void 0 : op.endMs) && void 0 !== pp ? pp : 0
+       }
+       toPosition(pp) {
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L976-L980` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L415-L416) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L976-L980)

```diff
-     function fN(TT, wT, NT, dT, yT) {
-       const rT = TT.Jh(145, wT, 12);
-       if (rT < 0) return !1;
-       const xT = TT.view;
-       return xT.setInt32(rT + 0, NT, !0), xT.setInt32(rT + 4, dT, !0), xT.setInt32(rT + 8, yT, !0), !0
+     function cp(pp) {
+       return [...pp].sort(((pp, op) => pp.startMs - op.startMs))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L983-L987` → after: `L419-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L419-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L419-L497) · [Before (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L983-L987)

```diff
-     function kN(TT, wT, NT, dT) {
-       const yT = TT.Jh(256, wT, 4 + dT.length);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setUint16(yT + 0, NT, !0), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
+     function Gp(pp, op) {
+       let gp = 1 / 0,
+         Zp = -1 / 0;
+       const Tp = pp => {
+         gp = Math.min(gp, pp), Zp = Math.max(Zp, pp)
+       };
+       for (const zp of [...pp.videoSegments, ...pp.telemetryChunks]) Tp(zp.startMs), Tp(zp.endMs);
+       for (const zp of pp.domEvents) Tp(op.toEpoch(zp.timestamp));
+       return gp < Zp ? {
+         startMs: gp,
+         endMs: Zp
+       } : {
+         startMs: 0,
+         endMs: 0
+       }
+     }
+ ... (63 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L991-L993` → after: `L511-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L511-L535) · [Before (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L991-L993)

```diff
-       const dT = TT.Jh(258, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint8(dT + 0, NT), !0
+       return function(pp, op) {
+         const gp = [];
+         for (const Zp of pp) {
+           let pp = Zp.startMs;
+           for (const Tp of op) Tp.endMs <= pp || Tp.startMs >= Zp.endMs || (Tp.startMs > pp && gp.push({
+             startMs: pp,
+             endMs: Tp.startMs
+           }), pp = Math.max(pp, Tp.endMs));
+           pp < Zp.endMs && gp.push({
+             startMs: pp,
+             endMs: Zp.endMs
+           })
+         }
+         return gp
+       }(function(pp) {
+         const op = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L996-L1003` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L538-L540) · [Before (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L996-L1003)

```diff
-     function UN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
-       const oT = TT.Jh(320, wT, 48 + GT.length);
-       if (oT < 0) return !1;
-       const VT = TT.view;
-       VT.setUint32(oT + 0, NT, !0), VT.setUint16(oT + 4, dT, !0), VT.setUint16(oT + 6, yT, !0), VT.setUint32(oT + 8, rT, !0);
-       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 12 + 8 * hT, xT[hT], !0);
-       for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 36 + 4 * hT, YT[hT], !0);
-       return mN(VT).set(GT, VT.byteOffset + oT + 48), !0
+     function ep(pp) {
+       var op, gp, Zp;
+       return pp.type === Xp.c.IncrementalSnapshot ? Yp.has(null !== (gp = null === (Zp = pp.data) || void 0 === Zp ? void 0 : Zp.source) && void 0 !== gp ? gp : -1) : pp.type === Xp.c.Custom && (null === (op = pp.data) || void 0 === op ? void 0 : op.tag) === xp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1006-L1013` → after: `L552-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L552-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L552-L561) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1006-L1013)

```diff
-     function lN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
-       const oT = TT.Jh(321, wT, 48 + GT.length);
-       if (oT < 0) return !1;
-       const VT = TT.view;
-       VT.setUint32(oT + 0, NT, !0), VT.setInt32(oT + 4, dT, !0), VT.setUint16(oT + 8, yT, !0), VT.setUint16(oT + 10, rT, !0);
-       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 12 + 8 * hT, xT[hT], !0);
-       for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 36 + 4 * hT, YT[hT], !0);
-       return mN(VT).set(GT, VT.byteOffset + oT + 48), !0
+     function Np(pp) {
+       var op, gp;
+       const Zp = pp.data;
+       if (pp.type !== Xp.c.IncrementalSnapshot || (null === Zp || void 0 === Zp ? void 0 : Zp.source) !== Xp.g.MouseInteraction) return null;
+       const Tp = fp[null !== (op = Zp.type) && void 0 !== op ? op : -1],
+         zp = null !== Tp && void 0 !== Tp ? Tp : Kp[null !== (gp = Zp.type) && void 0 !== gp ? gp : -1];
+       return void 0 === zp ? null : {
+         kind: 1 === Zp.pointerType ? "touch" : zp,
+         change: void 0 === Tp ? -1 : 1
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1016-L1023` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L564-L566) · [Before (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1016-L1023)

```diff
-     function bN(TT, wT, NT, dT, yT, rT, xT) {
-       const YT = TT.Jh(322, wT, 44 + xT.length);
-       if (YT < 0) return !1;
-       const GT = TT.view;
-       GT.setUint32(YT + 0, NT, !0), GT.setUint32(YT + 4, dT, !0);
-       for (let oT = 0; oT < 3; oT++) GT.setFloat64(YT + 8 + 8 * oT, yT[oT], !0);
-       for (let oT = 0; oT < 3; oT++) GT.setFloat32(YT + 32 + 4 * oT, rT[oT], !0);
-       return mN(GT).set(xT, GT.byteOffset + YT + 44), !0
+     function po(pp) {
+       var op;
+       return pp.type === Xp.c.IncrementalSnapshot && (null === (op = pp.data) || void 0 === op ? void 0 : op.source) === Xp.g.Scroll
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1027-L1038` → after: `L570-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L570-L601) · [Before (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1027-L1038)

```diff
-       const dT = TT.Jh(323, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint32(dT + 0, NT, !0), !0
-     }
- 
-     function eN(TT, wT, NT, dT, yT, rT) {
-       const xT = TT.Jh(324, wT, 32 + rT.length);
-       if (xT < 0) return !1;
-       const YT = TT.view;
-       YT.setUint32(xT + 0, NT, !0), YT.setUint32(xT + 4, dT, !0);
-       for (let GT = 0; GT < 3; GT++) YT.setFloat64(xT + 8 + 8 * GT, yT[GT], !0);
-       return mN(YT).set(rT, YT.byteOffset + xT + 32), !0
+       const Zp = [],
+         Tp = {},
+         zp = (pp, op) => {
+           const gp = Tp[pp];
+           void 0 !== gp && (Zp.push({
+             startMs: gp.sinceMs,
+             endMs: Math.min(op, gp.sinceMs + 6e4)
+           }), delete Tp[pp])
+         };
+       let Op = 0;
+       const Dp = pp => {
+         for (; Op < gp.length && gp[Op].startMs <= pp; Op++) zp("mouse", gp[Op].startMs), zp("touch", gp[Op].startMs)
+       };
+       for (const ap of pp) {
+         const pp = op.toEpoch(ap.timestamp);
+         Dp(pp);
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1042` → after: `L605-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L605-L623) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1042)

```diff
-       return !(TT.Jh(325, wT, 0) < 0)
+       const gp = [];
+       for (const Op of pp)
+         if (Op.type === Xp.c.Custom) {
+           var Zp;
+           const pp = null === (Zp = Op.data) || void 0 === Zp ? void 0 : Zp.tag,
+             Tp = void 0 === pp ? void 0 : hp[pp];
+           void 0 !== Tp && gp.push({
+             kind: Tp,
+             atMs: op.toEpoch(Op.timestamp)
+           })
+         } else if (Op.type === Xp.c.Plugin) {
+         var Tp, zp;
+         const pp = Op.data;
+         "rrweb/console@1" !== (null === pp || void 0 === pp ? void 0 : pp.plugin) || "error" !== (null === (Tp = pp.payload) || void 0 === Tp ? void 0 : Tp.level) && "assert" !== (null === (zp = pp.payload) || void 0 === zp ? void 0 : zp.level) || gp.push({
+           kind: "error",
+           atMs: op.toEpoch(Op.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1044-L1049` → after: `L625-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L625-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L625-L815) · [Before (L1044-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1044-L1049)

```diff
- 
-     function EN(TT, wT, NT, dT, yT, rT) {
-       const xT = TT.Jh(384, wT, 16);
-       if (xT < 0) return !1;
-       const YT = TT.view;
-       return YT.setUint32(xT + 0, NT, !0), YT.setUint32(xT + 4, dT, !0), YT.setFloat32(xT + 8, yT, !0), YT.setFloat32(xT + 12, rT, !0), !0
+     const Zo = 3e6;
+     class To {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zo;
+         this.fetchUrls = pp, this.onUrls = op, this.wallNowMs = gp, this.refreshableAfterMs = Zp, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = gp()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const pp = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         pp > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (175 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1052-L1058` → after: `L818-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L818-L826) · [Before (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1052-L1058)

```diff
-     function iN(TT, wT, NT, dT, yT, rT, xT) {
-       const YT = TT.Jh(385, wT, 36 + xT.length);
-       if (YT < 0) return !1;
-       const GT = TT.view;
-       GT.setUint32(YT + 0, NT, !0), GT.setUint32(YT + 4, dT, !0);
-       for (let oT = 0; oT < 3; oT++) GT.setFloat64(YT + 8 + 8 * oT, yT[oT], !0);
-       return GT.setUint32(YT + 32, rT, !0), mN(GT).set(xT, GT.byteOffset + YT + 36), !0
+     function Do(pp) {
+       return {
+         inputRecorded: pp.some((pp => pp.keys.length > 0)),
+         frames: pp.flatMap((pp => pp.frames)),
+         states: pp.flatMap((pp => pp.states)),
+         events: pp.flatMap((pp => pp.events)),
+         actions: pp.flatMap((pp => pp.actions)),
+         keys: pp.flatMap((pp => pp.keys))
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1061-L1068` → after: `L829-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L829-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L829-L839) · [Before (L1061-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1061-L1068)

```diff
-     function cN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
-       const oT = TT.Jh(386, wT, 56 + GT.length);
-       if (oT < 0) return !1;
-       const VT = TT.view;
-       VT.setUint32(oT + 0, NT, !0), VT.setUint8(oT + 4, dT);
-       for (let hT = 0; hT < 4; hT++) VT.setFloat32(oT + 8 + 4 * hT, yT[hT], !0);
-       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 24 + 8 * hT, rT[hT], !0);
-       return VT.setUint32(oT + 48, xT, !0), VT.setUint32(oT + 52, YT, !0), mN(VT).set(GT, VT.byteOffset + oT + 56), !0
+     function ao(pp, op) {
+       const {
+         actions: gp
+       } = pp;
+       return !pp.inputRecorded || gp.length > 0 && gp[0].atMs <= op.startMs + 1 ? pp : {
+         ...pp,
+         actions: [{
+           atMs: op.startMs,
+           bits: 0
+         }, ...gp]
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1071-L1080` → after: `L842-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L842-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L842-L850) · [Before (L1071-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1071-L1080)

```diff
-     function KN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
-       const oT = TT.Jh(387, wT, 56);
-       if (oT < 0) return !1;
-       const VT = TT.view;
-       VT.setUint32(oT + 0, NT, !0), VT.setUint16(oT + 4, dT, !0), VT.setUint8(oT + 6, yT);
-       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 8 + 8 * hT, rT[hT], !0);
-       for (let hT = 0; hT < 2; hT++) VT.setFloat32(oT + 32 + 4 * hT, xT[hT], !0);
-       VT.setFloat32(oT + 40, YT, !0);
-       for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 44 + 4 * hT, GT[hT], !0);
-       return !0
+     function Bo(pp, op) {
+       const gp = pp.actions.at(-1);
+       return void 0 === gp || 0 === gp.bits ? pp : {
+         ...pp,
+         actions: [...pp.actions, {
+           atMs: op,
+           bits: 0
+         }]
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1083-L1086` → after: `L853-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L853-L863) · [Before (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1083-L1086)

```diff
-     function jN(TT, wT, NT) {
-       const dT = TT.Jh(388, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint32(dT + 0, NT, !0), !0
+     function Io(pp) {
+       return pp.flatMap((pp => {
+         let {
+           sequence: op,
+           url: gp
+         } = pp;
+         return void 0 === op || void 0 === gp ? [] : [{
+           sequence: op,
+           url: gp
+         }]
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1089-L1093` → after: `L866-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L866-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L866-L961) · [Before (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1089-L1093)

```diff
-     function PN(TT, wT, NT, dT) {
-       const yT = TT.Jh(389, wT, 8);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setInt32(yT + 0, NT, !0), rT.setFloat32(yT + 4, dT, !0), !0
+     function bo(pp, op) {
+       return pp < op.startMs ? op.startMs - pp : pp > op.endMs ? 2 * (pp - op.endMs) : 0
+     }
+     class jo {
+       constructor(pp, op, gp, Zp) {
+         this.data = pp, this.domClock = op, this.timeline = gp, this.options = Zp, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Oo(pp.telemetryChunks, Zp.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), Zp.onTelemetryFailed, Zp.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+ ... (80 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1096-L1100` → after: `L964-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L964-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L964-L1006) · [Before (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1096-L1100)

```diff
-     function qN(TT, wT, NT, dT) {
-       const yT = TT.Jh(390, wT, 8);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setInt32(yT + 0, NT, !0), rT.setFloat32(yT + 4, dT, !0), !0
+     function qo(pp) {
+       return op => pp >= op.startMs && pp < op.endMs
+     }
+     class Co {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (pp, op, gp) => {
+             let {
+               replayer: Zp
+             } = gp;
+             this.record(pp), op && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Zp)
+             })))
+           }
+         }
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1103-L1107` → after: `L1020-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1020-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1020-L1033) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1103-L1107)

```diff
-     function zN(TT, wT, NT, dT, yT, rT) {
-       const xT = TT.Jh(391, wT, 12);
-       if (xT < 0) return !1;
-       const YT = TT.view;
-       return YT.setFloat32(xT + 0, NT, !0), YT.setFloat32(xT + 4, dT, !0), YT.setUint8(xT + 8, yT), YT.setUint8(xT + 9, rT), !0
+     function Jo(pp, op) {
+       let {
+         hosts: gp
+       } = op, Zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Tp = pp.trim();
+       if (/[\\\u0000-\u001f]/.test(Tp)) return !1;
+       if (!Ao.test(Tp)) return !0;
+       let zp;
+       try {
+         zp = new URL(Tp.startsWith("//") ? `https:${Tp}` : Tp)
+       } catch {
+         return !1
+       }
+       return "data:" === zp.protocol ? Zp ? "text/css" !== Tp.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yo.test(Tp) : "blob:" === zp.protocol || ("http:" === zp.protocol || "https:" === zp.protocol) && gp.some((pp => zp.hostname === pp || zp.hostname.endsWith(`.${pp}`)))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1110-L1113` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1036-L1042) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1110-L1113)

```diff
-     function sN(TT, wT, NT) {
-       const dT = TT.Jh(392, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint32(dT + 0, NT, !0), !0
+     function Lo(pp, op) {
+       return pp.replace(vo, (function(pp) {
+         for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
+         if (Jo(Zp.slice(0, 7).find((pp => "string" === typeof pp)), op, !0)) return pp;
+         const zp = pp.slice(0, 4).toLowerCase();
+         return "url(" === zp ? `url("${so}")` : "@imp" === zp ? `@import "${so}"` : `"${so}"`
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1116-L1120` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1045-L1046) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1116-L1120)

```diff
-     function aN(TT, wT, NT, dT, yT) {
-       const rT = TT.Jh(393, wT, 12);
-       if (rT < 0) return !1;
-       const xT = TT.view;
-       return xT.setUint32(rT + 0, NT, !0), xT.setUint16(rT + 4, dT, !0), xT.setFloat32(rT + 8, yT, !0), !0
+     function ko(pp) {
+       return Fo.test(pp.replace(vo, '""'))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1123-L1131` → after: `L1049-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1049-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1049-L1062) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1123-L1131)

```diff
-     function pN(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT, hT) {
-       const mT = TT.Jh(394, wT, 56 + hT.length);
-       if (mT < 0) return !1;
-       const WT = TT.view;
-       WT.setUint32(mT + 0, NT, !0), WT.setUint16(mT + 4, dT, !0), WT.setUint8(mT + 6, yT), WT.setUint8(mT + 7, rT);
-       for (let BT = 0; BT < 3; BT++) WT.setFloat64(mT + 8 + 8 * BT, xT[BT], !0);
-       WT.setFloat32(mT + 32, YT, !0), WT.setInt32(mT + 36, GT, !0);
-       for (let BT = 0; BT < 3; BT++) WT.setFloat32(mT + 40 + 4 * BT, oT[BT], !0);
-       return WT.setFloat32(mT + 52, VT, !0), mN(WT).set(hT, WT.byteOffset + mT + 56), !0
+     function Mo(pp) {
+       let op = "between";
+       for (let gp = 0; gp < pp.length; gp++) {
+         const Zp = pp[gp];
+         if ("/" === Zp && "*" === pp[gp + 1]) {
+           if (gp = pp.indexOf("*/", gp + 2), -1 === gp) return "open";
+           gp++, op = "between"
+         } else if ('"' === Zp || "'" === Zp) {
+           for (gp++; gp < pp.length && pp[gp] !== Zp && !/[\n\r\f]/.test(pp[gp]); gp++) "\\" === pp[gp] && gp++;
+           if (gp >= pp.length) return "open";
+           op = "token"
+         } else "\\" === Zp ? (gp++, op = "token") : ";" === Zp || "{" === Zp || "}" === Zp ? op = "between" : /\s/.test(Zp) || (op = "token")
+       }
+       return op
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1134-L1137` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1065-L1072) · [Before (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1134-L1137)

```diff
-     function nN(TT, wT, NT) {
-       const dT = TT.Jh(398, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setUint32(dT + 0, NT, !0), !0
+     function no(pp, op) {
+       const gp = Lo(pp, op);
+       if (ko(gp) || "open" === Mo(gp)) return "";
+       if (!gp.includes("\\")) return gp;
+       const Zp = function(pp) {
+         return pp.replace(Ro, ((pp, op, gp) => void 0 !== op ? String.fromCodePoint(Math.min(parseInt(op, 16), 1114111)) : null !== gp && void 0 !== gp ? gp : ""))
+       }(gp);
+       return Lo(Zp, op) !== Zp || ko(Zp) ? "" : gp
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1140-L1144` → after: `L1075-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1075-L1077) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1140-L1144)

```diff
-     function vN(TT, wT, NT, dT, yT) {
-       const rT = TT.Jh(399, wT, 12);
-       if (rT < 0) return !1;
-       const xT = TT.view;
-       return xT.setUint32(rT + 0, NT, !0), xT.setUint32(rT + 4, dT, !0), xT.setFloat32(rT + 8, yT, !0), !0
+     function Xo(pp, op) {
+       const gp = So.test(pp) ? no(pp, op) : pp;
+       return gp.split("/* rr_split */").every((pp => "between" === Mo(pp))) ? gp : ""
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1148-L1150` → after: `L1081-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1081-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1081-L1110) · [Before (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1148-L1150)

```diff
-       const dT = TT.Jh(448, wT, 4);
-       if (dT < 0) return !1;
-       return TT.view.setFloat32(dT + 0, NT, !0), !0
+       if ("string" === typeof op) {
+         const Zp = pp.toLowerCase();
+         if (Vo.has(Zp)) return null;
+         if (Uo.has(Zp)) return function(pp, op) {
+           return pp.split(",").every((pp => {
+             const gp = pp.trim().split(/\s+/)[0];
+             return void 0 === gp || "" === gp || Jo(gp, op)
+           }))
+         }(op, gp) ? op : null;
+         if (ro.has(Zp)) {
+           return op.split(";").every((pp => Jo(pp, gp))) ? mo("", op, gp) : null
+         }
+         return io.has(Zp) ? Jo(op, gp) ? op : null : "_csstext" === Zp ? Xo(op, gp) : So.test(op) ? no(op, gp) : op
+       }
+       if (Array.isArray(op)) return op.map((pp => mo("", pp, gp)));
+       if (null !== op && "object" === typeof op) {
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1153-L1158` → after: `L1113-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1113-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1113-L1125) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1153-L1158)

```diff
-     function ON(TT, wT, NT, dT) {
-       const yT = TT.Jh(450, wT, 12);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       for (let xT = 0; xT < 2; xT++) rT.setFloat32(yT + 0 + 4 * xT, NT[xT], !0);
-       return rT.setUint8(yT + 8, dT), !0
+     function Wo(pp, op) {
+       const gp = (pp, Zp) => {
+         if (null === pp || "object" !== typeof pp) return;
+         const Tp = pp;
+         if (op(Tp, Zp), Array.isArray(Tp.childNodes))
+           for (const op of Tp.childNodes) gp(op, Tp.id)
+       };
+       for (const Zp of pp) {
+         const pp = Zp.data;
+         if (Zp.type === Xp.c.FullSnapshot) gp(null === pp || void 0 === pp ? void 0 : pp.node, null);
+         else if (Zp.type === Xp.c.IncrementalSnapshot && Array.isArray(null === pp || void 0 === pp ? void 0 : pp.adds))
+           for (const op of pp.adds) gp(null === op || void 0 === op ? void 0 : op.node, null === op || void 0 === op ? void 0 : op.parentId)
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1161-L1165` → after: `L1128-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1128-L1147) · [Before (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1161-L1165)

```diff
-     function CN(TT, wT, NT, dT) {
-       const yT = TT.Jh(452, wT, 8);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setFloat32(yT + 0, NT, !0), rT.setUint8(yT + 4, dT), !0
+     function co(pp) {
+       const op = new Set,
+         gp = [];
+       Wo(pp, ((pp, Zp) => {
+         let {
+           id: Tp,
+           tagName: zp
+         } = pp;
+         "number" === typeof Tp && ("string" === typeof zp && "style" === zp.toLowerCase() && op.add(Tp), gp.push({
+           id: Tp,
+           parentId: Zp
+         }))
+       }));
+       const Zp = new Set;
+       for (const {
+           id: Tp,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1168-L1172` → after: `L1176-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1176-L1180) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1168-L1172)

```diff
-     function ZN(TT, wT, NT, dT, yT) {
-       const rT = TT.Jh(454, wT, 4);
-       if (rT < 0) return !1;
-       const xT = TT.view;
-       return xT.setUint8(rT + 0, NT), xT.setUint8(rT + 1, dT), xT.setUint8(rT + 2, yT), !0
+     function Eo(pp) {
+       const op = pp.attributes,
+         gp = null === op || void 0 === op ? void 0 : op.rel,
+         Zp = null === op || void 0 === op ? void 0 : op.href;
+       return "link" === pp.tagName && "string" === typeof gp && gp.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Zp ? Zp : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1175-L1180` → after: `L1183-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1183-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1183-L1200) · [Before (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1175-L1180)

```diff
-     function IN(TT, wT, NT, dT) {
-       const yT = TT.Jh(455, wT, 40);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       for (let xT = 0; xT < 9; xT++) rT.setInt32(yT + 0 + 4 * xT, NT[xT], !0);
-       return rT.setUint32(yT + 36, dT, !0), !0
+     function ho(pp) {
+       const op = new Map;
+       Wo(pp, (pp => {
+         const gp = Eo(pp);
+         null !== gp && op.set(pp.id, gp)
+       }));
+       const gp = new Map;
+       for (const Tp of pp) {
+         const pp = Tp.data;
+         if (Tp.type === Xp.c.IncrementalSnapshot && (null === pp || void 0 === pp ? void 0 : pp.source) === Xp.g.Mutation)
+           for (const Tp of null !== (Zp = pp.attributes) && void 0 !== Zp ? Zp : []) {
+             var Zp;
+             const pp = Tp.attributes._cssText,
+               zp = op.get(Tp.id);
+             "string" !== typeof pp || void 0 === zp || gp.has(zp) || gp.set(zp, pp)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1183-L1187` → after: `L1203-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1203-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1203-L1252) · [Before (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1183-L1187)

```diff
-     function tN(TT, wT, NT, dT) {
-       const yT = TT.Jh(456, wT, 8);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setFloat32(yT + 0, NT, !0), rT.setUint8(yT + 4, dT), !0
+     function to(pp, op, gp) {
+       var Zp;
+       if ("string" === typeof pp) {
+         if (!op) return pp;
+         const Zp = function(pp) {
+           return pp.replace(xo, "$1-webkit-mask-clip: $3; $2")
+         }(pp);
+         return null === gp.pointer ? Zp : function(pp, op) {
+           return pp.replace(uo, (pp => pp.replace(Yo, ((pp, gp, Zp) => {
+             const Tp = gp.toLowerCase(),
+               zp = Go[op][Tp];
+             if (void 0 === Zp) return "none" === zp ? Ho : Po;
+             const Op = Zp.toLowerCase();
+             return wo[Tp].includes(Op) ? Op === zp ? Po : Ho : pp
+           }))))
+         }(Zp, gp.pointer)
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1189-L1196` → after: `L1254-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1254-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1254-L1347) · [Before (L1189-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1189-L1196)

```diff
- 
-     function QN(TT, wT, NT, dT, yT) {
-       const rT = TT.Jh(457, wT, 16);
-       if (rT < 0) return !1;
-       const xT = TT.view;
-       for (let YT = 0; YT < 3; YT++) xT.setInt32(rT + 0 + 4 * YT, NT[YT], !0);
-       for (let YT = 0; YT < 3; YT++) xT.setInt8(rT + 12 + 1 * YT, dT[YT]);
-       return xT.setUint8(rT + 15, yT), !0
+     const eo = "brv-styles",
+       fo = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       Ko = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class No {
+       static create(pp, op, gp, Zp, Tp, zp, Op, Dp) {
+         if (!op.some((pp => pp.type === Xp.c.FullSnapshot))) return null;
+         const ap = function(pp, op) {
+           const gp = {
+             sheets: ho(pp),
+             styleTextIds: co(pp),
+             pointer: op
+           };
+           return pp.map((pp => {
+             if (pp.type !== Xp.c.FullSnapshot && pp.type !== Xp.c.IncrementalSnapshot) return pp;
+             const op = to(pp.data, !1, gp);
+             return op === pp.data ? pp : {
+ ... (78 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1198-L1204` → after: `L1349-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1349-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1349-L1374) · [Before (L1198-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1198-L1204)

```diff
- 
-     function HN(TT, wT, NT, dT) {
-       const yT = TT.Jh(458, wT, 16);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       for (let xT = 0; xT < 3; xT++) rT.setFloat32(yT + 0 + 4 * xT, NT[xT], !0);
-       return rT.setFloat32(yT + 12, dT, !0), !0
+     const pg = {
+       width: 1280,
+       height: 720
+     };
+     class og {
+       constructor(pp, op) {
+         this.root = pp, this.onViewportChanged = op, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", pp.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(pp)
+       }
+       setViewport(pp) {
+         var op;
+         null === pp || pp.width <= 0 || pp.height <= 0 || pp.width === (null === (op = this.viewport) || void 0 === op ? void 0 : op.width) && pp.height === this.viewport.height || (this.viewport = pp, this.element.style.width = `${pp.width}px`, this.element.style.height = `${pp. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1206-L1211` → after: `L1376-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1376-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1376-L1424) · [Before (L1206-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1206-L1211)

```diff
- 
-     function Td(TT, wT, NT, dT) {
-       const yT = TT.Jh(530, wT, 4 + dT.length);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setUint8(yT + 0, NT), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
+     class gg {
+       constructor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zo;
+         this.urls = void 0, this.urls = new zo(pp, "video URLs", op, gp)
+       }
+       reset(pp) {
+         this.urls.reset(pp.flatMap((pp => {
+           var op;
+           return null !== (op = function(pp) {
+             return "url" in pp ? null === pp.url ? null : {
+               sequence: pp.sequence,
+               url: pp.url
+             } : void 0 === pp.partUrls ? null : {
+               sequence: pp.sequence,
+               partUrls: pp.partUrls
+ ... (33 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1214-L1218` → after: `L1427-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1427-L1493) · [Before (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1214-L1218)

```diff
-     function wd(TT, wT, NT, dT, yT, rT) {
-       const xT = TT.Jh(531, wT, 12 + rT.length);
-       if (xT < 0) return !1;
-       const YT = TT.view;
-       return YT.setFloat32(xT + 0, NT, !0), YT.setFloat32(xT + 4, dT, !0), YT.setUint32(xT + 8, yT, !0), mN(YT).set(rT, YT.byteOffset + xT + 12), !0
+     function Tg(pp) {
+       const op = [];
+       let gp = 0;
+       for (const Ip of pp) op.push(gp), gp += Ip.byteLength;
+       let Zp = 0;
+       const Tp = gp => {
+           for (; op[Zp] > gp;) Zp--;
+           for (; Zp + 1 < op.length && op[Zp + 1] <= gp;) Zp++;
+           return pp[Zp][gp - op[Zp]]
+         },
+         zp = pp => Tp(pp) * 2 ** 24 + 65536 * Tp(pp + 1) + 256 * Tp(pp + 2) + Tp(pp + 3);
+       let Op = 0,
+         Dp = !1,
+         ap = !1,
+         Bp = 0;
+       for (; Op + 8 <= gp;) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1221-L1225` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1496-L1497) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1221-L1225)

```diff
-     function Nd(TT, wT, NT, dT, yT, rT) {
-       const xT = TT.Jh(532, wT, 12 + rT.length);
-       if (xT < 0) return !1;
-       const YT = TT.view;
-       return YT.setInt32(xT + 0, NT, !0), YT.setInt32(xT + 4, dT, !0), YT.setUint32(xT + 8, yT, !0), mN(YT).set(rT, YT.byteOffset + xT + 12), !0
+     function Dg(pp, op) {
+       return `${pp}/${op}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1228-L1232` → after: `L1500-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1500-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1500-L1510) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1228-L1232)

```diff
-     function dd(TT, wT, NT, dT, yT) {
-       const rT = TT.Jh(533, wT, 8 + yT.length);
-       if (rT < 0) return !1;
-       const xT = TT.view;
-       return xT.setInt32(rT + 0, NT, !0), xT.setInt32(rT + 4, dT, !0), mN(xT).set(yT, xT.byteOffset + rT + 8), !0
+     function ag(pp) {
+       const op = function(pp) {
+         return pp.map(((op, gp) => {
+           const Zp = pp[gp + 1];
+           return void 0 === Zp ? op.endMs : Math.min(op.endMs, Zp.startMs)
+         }))
+       }(pp);
+       return pp.map(((pp, gp) => ({
+         ...pp,
+         endMs: op[gp]
+       }))).filter((pp => pp.endMs > pp.startMs))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1236` → after: `L1514-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1514-L1525) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1236)

```diff
-       return !(TT.Jh(576, wT, 0) < 0)
+       let gp = 0,
+         Zp = pp.length - 1;
+       for (; gp <= Zp;) {
+         const Tp = gp + Zp >> 1,
+           zp = pp[Tp];
+         if (op < zp.startMs) Zp = Tp - 1;
+         else {
+           if (!(op >= zp.endMs)) return zp;
+           gp = Tp + 1
+         }
+       }
+       return null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1239-L1246` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1528-L1529) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1239-L1246)

```diff
-     function rd(TT, wT, NT, dT, yT, rT) {
-       const xT = TT.Jh(577, wT, 36 + rT.length);
-       if (xT < 0) return !1;
-       const YT = TT.view;
-       YT.setUint8(xT + 0, NT);
-       for (let GT = 0; GT < 16; GT++) YT.setUint8(xT + 4 + 1 * GT, dT[GT]);
-       for (let GT = 0; GT < 16; GT++) YT.setUint8(xT + 20 + 1 * GT, yT[GT]);
-       return mN(YT).set(rT, YT.byteOffset + xT + 36), !0
+     function Ig(pp, op) {
+       return (op - pp.startMs) / 1e3
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1249-L1253` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1532-L1533) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1249-L1253)

```diff
-     function xd(TT, wT, NT, dT) {
-       const yT = TT.Jh(578, wT, 4 + dT.length);
-       if (yT < 0) return !1;
-       const rT = TT.view;
-       return rT.setUint8(yT + 0, NT), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
+     function lg(pp) {
+       return Math.max(.4, .1 * pp)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1256-L1260` → after: `L1536-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1536-L1537) · [Before (L1256-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1256-L1260)

```diff
-     function Yd(TT, wT, NT, dT, yT, rT, xT, YT) {
-       const GT = TT.Jh(579, wT, 36);
-       if (GT < 0) return !1;
-       const oT = TT.view;
-       return oT.setFloat64(GT + 0, NT, !0), oT.setFloat64(GT + 8, dT, !0), oT.setFloat64(GT + 16, yT, !0), oT.setFloat64(GT + 24, rT, !0), oT.setUint16(GT + 32, xT, !0), oT.setUint8(GT + 34, YT), !0
+     function bg(pp) {
+       return Math.max(.0625, Math.min(16, pp))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1263-L1264` → after: `L1540-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1540-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1540-L1560) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1263-L1264)

```diff
-       constructor(TT, wT) {
-         this.core = TT, this.afterCall = wT
+       constructor(pp, op, gp, Zp, Tp, zp, Op) {
+         this.still = op, this.clock = gp, this.frameDurationS = Zp, this.wallNowMs = Tp, this.onLoadFailed = Op, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Og, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = ag(pp), this.segmentUrls = new gg(zp), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(pp) {
+         var op, gp;
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1266-L1268` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1562-L1564) · [Before (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1266-L1268)

```diff
-       canModify(TT, wT, NT) {
-         const dT = this.core.eTT(TT, wT, NT);
-         return this.afterCall(), dT
+       failedAt(pp) {
+         const op = Bg(this.segments, pp);
+         return null !== op && this.failed.has(op.sequence)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1270-L1272` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1566-L1568) · [Before (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1270-L1272)

```diff
-       terrainBlocked(TT, wT, NT, dT, yT) {
-         const rT = this.core.OwT(TT, wT, NT, dT, yT);
-         return this.afterCall(), rT
+       replaceSegments(pp, op) {
+         for (const gp of this.slots.values()) this.release(gp);
+         this.slots.clear(), this.failed.clear(), this.segments = ag(pp), this.segmentUrls.reset(this.segments), this.still = op
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1274-L1276` → after: `L1570-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1570-L1590) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1274-L1276)

```diff
-       fm(TT, wT, NT, dT) {
-         const yT = this.core.WF(TT, wT, NT, dT);
-         return this.afterCall(), yT
+       update(pp) {
+         var op, gp;
+         this.segmentUrls.update(this.segments, pp, this.clock.speed);
+         const Zp = Bg(this.segments, pp),
+           Tp = function(pp, op) {
+             const gp = pp.find((pp => pp.startMs > op));
+             return void 0 === gp ? null : gp.startMs - op <= ("parts" in gp ? 15e3 : 8e3) ? gp : null
+           }(this.segments, pp);
+         this.evictExcept([Zp, Tp, null !== (op = null === (gp = this.shown) || void 0 === gp ? void 0 : gp.segment) && void 0 !== op ? op : null]), null !== Tp && this.getSlot(Tp), this.showStill(null === Zp ? function(pp, op, gp) {
+           if (null === op) return null;
+           const Zp = pp.at(-1);
+           return void 0 === Zp ? gp >= op.atMs - 1e4 ? op : null : gp >= Zp.endMs && Math.abs(op.atMs - Zp.endMs) <= 1e4 ? op : null
+         }(this.segments, this.still, pp) : null);
+         const zp = null === Zp ? null : this.getSlot(Zp);
+         if (null !== zp) {
+           this.sync(zp, Ig(zp.segment, pp)), zp.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !zp.video.seeking && this.show(zp);
+ ... (5 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1278-L1280` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1592-L1606) · [Before (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1278-L1280)

```diff
-       blockData(TT, wT, NT) {
-         const dT = this.core.o_(TT, wT, NT);
-         return this.afterCall(), dT
+       getSyncStats() {
+         const {
+           frames: pp,
+           sumAbsDriftMs: op,
+           maxAbsDriftMs: gp,
+           withinOneFrame: Zp,
+           seeks: Tp
+         } = this.stats;
+         return {
+           frames: pp,
+           meanAbsDriftMs: 0 === pp ? 0 : op / pp,
+           maxAbsDriftMs: gp,
+           withinOneFrame: 0 === pp ? 1 : Zp / pp,
+           seeks: Tp
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1282-L1284` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1608-L1615) · [Before (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1282-L1284)

```diff
-       cameraSweep(TT, wT, NT, dT, yT, rT, xT) {
-         const YT = this.core.gTT(TT, wT, NT, dT, yT, rT, xT);
-         return this.afterCall(), YT
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1286-L1288` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1617-L1618) · [Before (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1286-L1288)

```diff
-       hasServerTarget(TT) {
-         const wT = this.core.ITT(TT);
-         return this.afterCall(), wT
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1290-L1292` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1620-L1622) · [Before (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1290-L1292)

```diff
-       entityInteractable(TT) {
-         const wT = this.core.vTT(TT);
-         return this.afterCall(), wT
+       destroy() {
+         for (const pp of this.slots.values()) this.release(pp);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1294-L1296` → after: `L1624-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1624-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1624-L1674) · [Before (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1294-L1296)

```diff
-       entityCrouching(TT) {
-         const wT = this.core.aTT(TT);
-         return this.afterCall(), wT
+       sync(pp, op) {
+         const {
+           video: gp
+         } = pp;
+         if (gp.seeking) return;
+         const {
+           playing: Zp,
+           speed: Tp
+         } = this.clock, zp = Zp && Tp < 16, Op = function(pp) {
+           let {
+             targetS: op,
+             currentS: gp,
+             playing: Zp,
+             speed: Tp,
+             frameDurationS: zp
+           } = pp;
+ ... (35 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1298-L1300` → after: `L1676-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1676-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1676-L1701) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1298-L1300)

```diff
-       entityDrawn(TT) {
-         const wT = this.core.pTT(TT);
-         return this.afterCall(), wT
+       getSlot(pp) {
+         const op = this.slots.get(pp.sequence);
+         if (void 0 !== op) return op;
+         const gp = "parts" in pp ? this.blobs.get(pp.sequence, pp.parts) : null,
+           Zp = null === gp ? this.segmentUrls.get(pp.sequence) : null;
+         if ("pending" === Zp) return null;
+         if ("failed" === Zp) return this.failed.has(pp.sequence) || (console.error(`Replay video segment ${pp.sequence} has no URLs to load.`), this.markFailed(pp)), null;
+         const Tp = document.createElement("video");
+         Tp.className = "brv-video", Tp.muted = !0, Tp.playsInline = !0, Tp.preload = "auto", Tp.disablePictureInPicture = !0;
+         const zp = {
+           segment: pp,
+           video: Tp,
+           seekStartedWallMs: null,
+           objectUrl: null,
+           abort: new AbortController
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1302-L1304` → after: `L1703-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1703-L1708) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1302-L1304)

```diff
-       predictServerPosition(TT, wT, NT, dT) {
-         const yT = this.core.WwT(TT, wT, NT, dT);
-         return this.afterCall(), yT
+       loadParts(pp, op) {
+         this.blobs.load(pp.segment.sequence, op, pp.abort.signal).then((op => {
+           if (this.slots.get(pp.segment.sequence) === pp) return null === op ? (console.error(`Replay video segment ${pp.segment.sequence} has no playable parts.`), void this.markFailed(pp.segment)) : void this.playBlob(pp, op)
+         }), (op => {
+           this.slots.get(pp.segment.sequence) === pp && (console.error(`Replay video segment ${pp.segment.sequence} failed to load.`, op), this.markFailed(pp.segment))
+         }))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1306-L1308` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1710-L1711) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1306-L1308)

```diff
-       setOtherEntitySetting(TT, wT, NT) {
-         const dT = this.core.KwT(TT, wT, NT);
-         return this.afterCall(), dT
+       playBlob(pp, op) {
+         pp.objectUrl = URL.createObjectURL(op), pp.video.src = pp.objectUrl
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1310-L1312` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1713-L1714) · [Before (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1310-L1312)

```diff
-       entityInfoBatch(TT) {
-         const wT = this.core.nTT(TT);
-         return this.afterCall(), wT
+       markFailed(pp) {
+         this.failed.add(pp.sequence), this.onLoadFailed()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1314-L1316` → after: `L1716-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1716-L1720) · [Before (L1314-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1314-L1316)

```diff
-       entityName(TT) {
-         const wT = this.core.y_(TT);
-         return this.afterCall(), wT
+       showStill(pp) {
+         const op = null !== pp && pp.url !== this.failedStillUrl ? pp : null;
+         null !== op && this.stillImage.getAttribute("src") !== op.url && (this.stillImage.src = op.url);
+         const gp = null !== op && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         gp !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", gp), this.stillShown = gp)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1318-L1320` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1722-L1724) · [Before (L1318-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1318-L1320)

```diff
-       hasEffect(TT, wT) {
-         const NT = this.core.x_(TT, wT);
-         return this.afterCall(), NT
+       show(pp) {
+         var op;
+         this.shown !== pp && (null === (op = this.shown) || void 0 === op || op.video.classList.remove("brv-video-shown"), null === pp || void 0 === pp || pp.video.classList.add("brv-video-shown"), this.shown = pp)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1322-L1324` → after: `L1726-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1726-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1726-L1795) · [Before (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1322-L1324)

```diff
-       scratchPtr() {
-         const TT = this.core.UwT();
-         return this.afterCall(), TT
+       evictExcept(pp) {
+         for (const [op, gp] of this.slots) pp.includes(gp.segment) || (this.release(gp), this.slots.delete(op))
+       }
+       release(pp) {
+         this.shown === pp && (this.shown = null), pp.abort.abort(), pp.video.pause(), pp.video.removeAttribute("src"), pp.video.load(), pp.video.remove(), null !== pp.objectUrl && URL.revokeObjectURL(pp.objectUrl)
+       }
+       watchFrames(pp) {
+         const {
+           video: op
+         } = pp;
+         if ("function" !== typeof op.requestVideoFrameCallback) return;
+         const gp = (Zp, Tp) => {
+           if (!this.slots.has(pp.segment.sequence)) return;
+           const zp = op.ownerDocument.defaultView,
+             Op = null === zp ? 0 : zp.performance.timeOrigin - performance.timeOrigin,
+             Dp = Ig(pp.segment, this.clock.timeAtWall(Tp.expectedDisplayTime + Op)),
+ ... (54 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1326-L1328` → after: `L1797-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1797-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1797-L1798) · [Before (L1326-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1326-L1328)

```diff
-       invSwap(TT, wT) {
-         const NT = this.core.NwT(TT, wT);
-         return this.afterCall(), NT
+       get markers() {
+         return this.annotations.markers
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1330-L1332` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1800-L1801) · [Before (L1330-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1330-L1332)

```diff
-       invMove(TT, wT, NT) {
-         const dT = this.core.HTT(TT, wT, NT);
-         return this.afterCall(), dT
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1334-L1336` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1803-L1804) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1334-L1336)

```diff
-       invQuickMove(TT, wT, NT, dT) {
-         const yT = this.core.TwT(TT, wT, NT, dT);
-         return this.afterCall(), yT
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1338-L1340` → after: `L1806-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1806-L1807) · [Before (L1338-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1338-L1340)

```diff
-       invRemove(TT, wT, NT) {
-         const dT = this.core.wwT(TT, wT, NT);
-         return this.afterCall(), dT
+       get frames() {
+         return this.annotations.frames
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1342-L1344` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1809-L1810) · [Before (L1342-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1342-L1344)

```diff
-       invEnchant(TT, wT, NT, dT, yT) {
-         const rT = this.core.QTT(TT, wT, NT, dT, yT);
-         return this.afterCall(), rT
+       get input() {
+         return this.annotations.input
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1346-L1348` → after: `L1812-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1812-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1812-L1815) · [Before (L1346-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1346-L1348)

```diff
-       craft(TT, wT, NT) {
-         const dT = this.core.craft(TT, wT, NT);
-         return this.afterCall(), dT
+       subscribe(pp) {
+         return this.listeners.add(pp), pp(this.getState()), () => {
+           this.listeners.delete(pp)
+         }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1350-L1352` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1817-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1817-L1828) · [Before (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1350-L1352)

```diff
-       salvage(TT, wT, NT) {
-         const dT = this.core.salvage(TT, wT, NT);
-         return this.afterCall(), dT
+       getState() {
+         const pp = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(pp),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(pp),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1354-L1356` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1830-L1831) · [Before (L1354-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1354-L1356)

```diff
-       selectSlot(TT) {
-         const wT = this.core.bwT(TT);
-         return this.afterCall(), wT
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1358-L1360` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1833-L1834) · [Before (L1358-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1358-L1360)

```diff
-       closeChest() {
-         const TT = this.core.LTT();
-         return this.afterCall(), TT
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1362-L1364` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1836-L1837) · [Before (L1362-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1362-L1364)

```diff
-       itemAttributesBatch(TT) {
-         const wT = this.core.dwT(TT);
-         return this.afterCall(), wT
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1366-L1368` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1839-L1840) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1366-L1368)

```diff
-       itemNames() {
-         const TT = this.core.Qv();
-         return this.afterCall(), TT
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1370-L1372` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1842-L1843) · [Before (L1370-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1370-L1372)

```diff
-       blockProps() {
-         const TT = this.core.bTT();
-         return this.afterCall(), TT
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1374-L1376` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1845-L1846) · [Before (L1374-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1374-L1376)

```diff
-       itemProps() {
-         const TT = this.core.rwT();
-         return this.afterCall(), TT
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1378-L1380` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1848-L1849) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1378-L1380)

```diff
-       salvageRecipe(TT) {
-         const wT = this.core.XwT(TT);
-         return this.afterCall(), wT
+       seekToPosition(pp) {
+         this.seekToTime(this.timeline.toTime(pp))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1382-L1384` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1851-L1852) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1382-L1384)

```diff
-       craftingView(TT, wT, NT) {
-         const dT = this.core.KTT(TT, wT, NT);
-         return this.afterCall(), dT
+       seekBy(pp) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + pp)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1386-L1388` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1854-L1855) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1386-L1388)

```diff
-       directorView() {
-         const TT = this.core.zTT();
-         return this.afterCall(), TT
+       stepFrame(pp) {
+         this.clock.pause(), this.seekBy(pp * qg * 1e3)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1390-L1392` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1857-L1859) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1390-L1392)

```diff
-       directorDefaultPose() {
-         const TT = this.core.jTT();
-         return this.afterCall(), TT
+       setSpeed(pp) {
+         var op;
+         this.clock.setSpeed(pp), null === (op = this.domLayer) || void 0 === op || op.setSpeed(pp), this.emit()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1394-L1396` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1861-L1862) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1394-L1396)

```diff
-       directorEntity(TT) {
-         const wT = this.core.PTT(TT);
-         return this.afterCall(), wT
+       setSkipInactive(pp) {
+         this.skipInactive = pp, this.emit()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1398-L1400` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1864-L1867) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1398-L1400)

```diff
-       directorPose(TT, wT, NT, dT, yT, rT) {
-         const xT = this.core.qTT(TT, wT, NT, dT, yT, rT);
-         return this.afterCall(), xT
+       goToChapter(pp) {
+         const op = this.clock.timeMs(),
+           gp = 1 === pp ? this.chapters.find((pp => pp.startMs > op + 500)) : this.chapters.findLast((pp => pp.startMs < op - 2e3));
+         void 0 !== gp && this.seekToTime(gp.startMs)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1402-L1404` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1869-L1871) · [Before (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1402-L1404)

```diff
-       passTimings(TT) {
-         const wT = this.core.owT(TT);
-         return this.afterCall(), wT
+       destroy() {
+         var pp;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (pp = this.domLayer) || void 0 === pp || pp.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1406-L1408` → after: `L1873-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1873-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/322.js#L1873-L2613) · [Before (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/322.js#L1406-L1408)

```diff
-       drawCensus() {
-         const TT = this.core.sTT();
-         return this.afterCall(), TT
+       getNotice(pp) {
+         return this.annotations.isHiddenAt(pp) ? "tabHidden" : this.videoLayer.failedAt(pp) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(pp) ? "videoGap" : null : "nothingToShow"
+       }
+       applySkips() {
+         var pp;
+         if (!this.clock.playing) return;
+         const op = this.clock.timeMs(),
+           gp = this.timeline.nextPlayableTime(op);
+         if (null === gp) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const Zp = this.skipInactive ? this.annotations.inactiveRanges.find((pp => gp >= pp.startMs && gp < pp.endMs - 500)) : void 0,
+           Tp = null !== (pp = null === Zp || void 0 === Zp ? void 0 : Zp.endMs) && void 0 !== pp ? pp : gp;
+         Tp !== op && this.seekToTime(Tp)
+       }
+       seekToTime(pp) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, pp))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+ ... (725 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (111 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   41867: (TT, wT, NT) => {
+   42826: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L7-L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8-L10) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L7-L8)

```diff
-       d: () => YT,
-       g: () => xT
+       g: () => MO,
+       h: () => nO,
+       j: () => Ia
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L10-L12` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L12-L40) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L10-L12)

```diff
-     var dT = NT(41871),
-       yT = NT(7249),
-       rT = NT(41875);
+     var Zp, Tp = Object.defineProperty,
+       zp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Tp(pp, op, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: gp
+       }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
+       Op = Object.defineProperty,
+       Dp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Op(pp, op, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: gp
+       }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
+       ap = (pp => (pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp))(ap || {});
+     const Bp = {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L15` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L43-L68) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L15)

```diff
-       return TT.payloadKind === yT.tc.Msgpack ? (0, dT.b)(TT.payload) : void 0
+       if (lp[pp]) return lp[pp];
+       const op = globalThis[pp],
+         gp = op.prototype,
+         Zp = pp in Bp ? Bp[pp] : void 0,
+         Tp = Boolean(Zp && Zp.every((pp => {
+           var op, Zp;
+           return Boolean(null == (Zp = null == (op = Object.getOwnPropertyDescriptor(gp, pp)) ? void 0 : op.get) ? void 0 : Zp.toString().includes("[native code]"))
+         }))),
+         zp = pp in Ip ? Ip[pp] : void 0,
+         Op = Boolean(zp && zp.every((pp => {
+           var op;
+           return "function" === typeof gp[pp] && (null == (op = gp[pp]) ? void 0 : op.toString().includes("[native code]"))
+         })));
+       if (Tp && Op && !globalThis.Zone) return lp[pp] = op.prototype, op.prototype;
+       try {
+         const Zp = document.createElement("iframe");
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L18-L19` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L72-L78) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L18-L19)

```diff
-     function YT(TT, wT) {
-       if (wT.payloadKind === yT.tc.Bytes || wT.payloadKind === yT.tc.MsgpackBin) return (0, rT.d)(TT, wT.payload)
+     function Cp(pp, op, gp) {
+       var Zp, Tp;
+       const zp = null == (Zp = qp[pp]) ? void 0 : Zp[gp];
+       if (zp) return zp.call(op);
+       const Op = jp(pp),
+         Dp = null == (Tp = Object.getOwnPropertyDescriptor(Op, gp)) ? void 0 : Tp.get;
+       return Dp ? ((qp[pp] || (qp[pp] = {}))[gp] = Dp, Dp.call(op)) : op[gp]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L22-L23` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L82-L86) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L22-L23)

```diff
-     function GT(TT) {
-       return null !== TT && "object" === typeof TT
+     function Up(pp, op, gp) {
+       const Zp = `${pp}.${String(gp)}`;
+       if (ip[Zp]) return ip[Zp].bind(op);
+       const Tp = jp(pp)[gp];
+       return "function" !== typeof Tp ? op[gp] : (ip[Zp] = Tp, Tp.bind(op))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L25-L45` → after: `L88-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L88-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L88-L158) · [Before (L25-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L25-L45)

```diff
-   },
-   41879: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => hT,
-       g: () => mT,
-       h: () => WT,
-       l: () => VT,
-       p: () => RT
-     });
-     var dT = NT(7249),
-       yT = NT(39863);
-     const rT = new Map,
-       xT = new Set,
-       YT = new Set;
-     let GT = 0,
-       oT = 0;
- ... (5 more removed lines; see GitHub link above)
+     let rp = Date.now;
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (rp = () => (new Date).getTime());
+     const dp = {
+       ownerDocument: function(pp) {
+         return Cp("Node", pp, "ownerDocument")
+       },
+       childNodes: function(pp) {
+         return Cp("Node", pp, "childNodes")
+       },
+       parentNode: function(pp) {
+         return Cp("Node", pp, "parentNode")
+       },
+       parentElement: function(pp) {
+         return Cp("Node", pp, "parentElement")
+       },
+       textContent: function(pp) {
+ ... (55 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L47` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L160) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L47)

```diff
-     }
+     };
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L49-L50` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L162-L163) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L49-L50)

```diff
-     function hT() {
-       return 0 !== GT
+     function Vp(pp) {
+       return pp.nodeType === pp.ELEMENT_NODE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L54-L56` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L167-L168) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L54-L56)

```diff
-       return xT.add(TT), () => {
-         xT.delete(TT)
-       }
+       const op = pp && "host" in pp && "mode" in pp && dp.host(pp) || null;
+       return Boolean(op && "shadowRoot" in op && dp.shadowRoot(op) === pp)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L60-L62` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L172) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L60-L62)

```diff
-       return YT.add(TT), () => {
-         YT.delete(TT)
-       }
+       return "[object ShadowRoot]" === Object.prototype.toString.call(pp)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L67-L69` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L176-L182) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L67-L69)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT;
-       for (const dT of wT) try {
-         dT()
+       try {
+         const gp = pp.rules || pp.cssRules;
+         if (!gp) return null;
+         let Zp = pp.href;
+         !Zp && pp.ownerNode && (Zp = pp.ownerNode.baseURI);
+         const Tp = Array.from(gp, (pp => Fp(pp, Zp))).join("");
+         return (op = Tp).includes(" background-clip: text;") && !op.includes(" -webkit-background-clip: text;") && (op = op.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), op
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L71-L90` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L184) · [Before (L71-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L71-L90)

```diff
-         TT ? (0, yT.m)(NT, BT) : console.error(BT, NT)
-       }
-     }
-     const RT = {
-       fire: function(TT) {
-         if ("connection" === TT.type) {
-           const wT = TT.phase === dT.z.Activated && TT.conn !== GT && TT.conn > oT,
-             NT = (TT.phase === dT.z.Left || TT.phase === dT.z.Closed) && TT.conn === GT;
-           return void(wT || NT ? (GT = wT ? TT.conn : 0, FT(!0)) : TT.phase === dT.z.Resumed && 0 !== GT && TT.conn > oT && (GT = TT.conn, FT(!0, YT)))
-         }
-         const wT = rT.get(TT.BV);
-         if (wT && TT.conn === GT && 0 !== GT)
-           for (const dT of wT) try {
-             dT(TT)
-           } catch (NT) {
-             (0, yT.m)(NT, BT)
- ... (4 more removed lines; see GitHub link above)
+         return null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L101-L182` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L189-L204) · [Before (L101-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L101-L182)

```diff
-     function yT(TT) {
-       const wT = new rT(TT),
-         NT = wT.value();
-       if (wT.at !== TT.length) throw new Error(`msgpack: ${TT.length-wT.at} bytes after the value`);
-       return NT
-     }
-     class rT {
-       constructor(TT) {
-         this.bytes = TT, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(TT.buffer, TT.byteOffset, TT.byteLength)
-       }
-       value() {
-         const TT = this.u8();
-         if (TT <= 127) return TT;
-         if (TT >= 224) return TT - 256;
-         if (TT >= 128 && TT <= 143) return this.map(15 & TT);
-         if (TT >= 144 && TT <= 159) return this.array(15 & TT);
- ... (66 more removed lines; see GitHub link above)
+     function Fp(pp, op) {
+       if (function(pp) {
+           return "styleSheet" in pp
+         }(pp)) {
+         let op;
+         try {
+           op = Rp(pp.styleSheet) || function(pp) {
+             const {
+               cssText: op
+             } = pp;
+             if (op.split('"').length < 3) return op;
+             const gp = ["@import", `url(${JSON.stringify(pp.href)})`];
+             return "" === pp.layerName ? gp.push("layer") : pp.layerName && gp.push(`layer(${pp.layerName})`), pp.supportsText && gp.push(`supports(${pp.supportsText})`), pp.media.length && gp.push(pp.media.mediaText), gp.join(" ") + ";"
+           }(pp)
+         } catch (gp) {
+           op = pp.cssText
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L185-L188` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L216-L219) · [Before (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L185-L188)

```diff
-       take(TT) {
-         const wT = this.at;
-         if (wT + TT > this.bytes.length) throw new Error(`msgpack: ${TT} bytes past the end at ${wT}`);
-         return this.at = wT + TT, wT
+     }
+     class Ap {
+       constructor() {
+         Dp(this, "idNodeMap", new Map), Dp(this, "nodeMetaMap", new WeakMap)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L190-L191` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L221-L224) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L190-L191)

```diff
-       u8() {
-         return this.view.getUint8(this.take(1))
+       getId(pp) {
+         var op;
+         if (!pp) return -1;
+         return (null == (op = this.getMeta(pp)) ? void 0 : op.id) ?? -1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L193-L194` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L226-L227) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L193-L194)

```diff
-       u16() {
-         return this.view.getUint16(this.take(2), !1)
+       iG(pp) {
+         return this.idNodeMap.get(pp) || null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L196-L197` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L229-L230) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L196-L197)

```diff
-       u32() {
-         return this.view.getUint32(this.take(4), !1)
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L199-L201` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L232-L233) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L199-L201)

```diff
-       int64(TT) {
-         const wT = this.take(8);
-         return TT ? this.view.getBigInt64(wT, !1) : this.view.getBigUint64(wT, !1)
+       getMeta(pp) {
+         return this.nodeMetaMap.get(pp) || null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L203-L215` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L235-L237) · [Before (L203-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L203-L215)

```diff
-       str(TT) {
-         const wT = this.take(TT),
-           NT = this.bytes;
-         if (TT < 16) {
-           let yT = "";
-           for (let rT = wT; rT < wT + TT; rT++) {
-             const xT = NT[rT];
-             if (xT >= 128) return dT.decode(NT.subarray(wT, wT + TT));
-             yT += String.fromCharCode(xT)
-           }
-           return yT
-         }
-         return dT.decode(NT.subarray(wT, wT + TT))
+       removeNodeFromMap(pp) {
+         const op = this.getId(pp);
+         this.idNodeMap.delete(op), pp.childNodes && pp.childNodes.forEach((pp => this.removeNodeFromMap(pp)))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L217-L219` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L239-L240) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L217-L219)

```diff
-       bin(TT) {
-         const wT = this.take(TT);
-         return this.bytes.subarray(wT, wT + TT)
+       has(pp) {
+         return this.idNodeMap.has(pp)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L221-L222` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L242-L243) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L221-L222)

```diff
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       hasNode(pp) {
+         return this.nodeMetaMap.has(pp)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L224-L228` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L245-L247) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L224-L228)

```diff
-       array(TT) {
-         this.enter();
-         const wT = [];
-         for (let NT = 0; NT < TT; NT++) wT.push(this.value());
-         return this.depth--, wT
+       add(pp, op) {
+         const gp = op.id;
+         this.idNodeMap.set(gp, pp), this.nodeMetaMap.set(pp, op)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L230-L236` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L249-L253) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L230-L236)

```diff
-       map(TT) {
-         this.enter();
-         const wT = {};
-         for (let NT = 0; NT < TT; NT++) {
-           const TT = this.value(),
-             NT = this.value();
-           wT["__proto__" === TT ? "__proto_" : String(TT)] = NT
+       replace(pp, op) {
+         const gp = this.iG(pp);
+         if (gp) {
+           const pp = this.nodeMetaMap.get(gp);
+           pp && this.nodeMetaMap.set(op, pp)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L238` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L255) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L238)

```diff
-         return this.depth--, wT
+         this.idNodeMap.set(pp, op)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L240-L260` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L257-L258) · [Before (L240-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L240-L260)

```diff
-       ext(TT) {
-         const wT = this.view.getInt8(this.take(1)),
-           NT = this.take(TT);
-         if (0 !== wT) {
-           if (-1 === wT) {
-             if (1 === TT) return new Date(NaN);
-             if (4 === TT) return new Date(1e3 * this.view.getUint32(NT, !1));
-             if (8 === TT) {
-               const TT = this.view.getUint32(NT, !1),
-                 wT = TT >>> 2,
-                 dT = 4294967296 * (3 & TT) + this.view.getUint32(NT + 4, !1);
-               return new Date(1e3 * dT + wT / 1e6)
-             }
-             if (12 === TT) {
-               const TT = this.view.getUint32(NT, !1),
-                 wT = 4294967296 * this.view.getInt32(NT + 4, !1) + this.view.getUint32(NT + 8, !1);
- ... (5 more removed lines; see GitHub link above)
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L263-L266` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L261-L264) · [Before (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L263-L266)

```diff
-     const xT = new TextEncoder,
-       YT = -(2n ** 63n),
-       GT = 2n ** 63n - 1n,
-       oT = 2n ** 64n - 1n;
+ 
+     function yp() {
+       return new Ap
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L269-L270` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L267-L276) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L269-L270)

```diff
-       const wT = new hT;
-       return wT.value(TT, 0), wT.bytes()
+       let {
+         element: op,
+         maskInputOptions: gp,
+         tagName: Zp,
+         type: Tp,
+         value: zp,
+         maskInputFn: Op
+       } = pp, Dp = zp || "";
+       const ap = Tp && Jp(Tp);
+       return (gp[Zp.toLowerCase()] || ap && gp[ap]) && (Dp = Op ? Op(Dp, op) : "*".repeat(Dp.length)), Dp
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L272-L304` → after: `L278-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L278-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L278-L373) · [Before (L272-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L272-L304)

```diff
-     class hT {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
-       }
-       value(TT, wT) {
-         if (wT > 512) throw new Error("msgpack: nested too deep");
-         switch (typeof TT) {
-           case "undefined":
-             return this.u8(212), this.u8(0), void this.u8(0);
-           case "boolean":
-             return void this.u8(TT ? 195 : 194);
-           case "number":
-             return void this.number(TT);
- ... (17 more removed lines; see GitHub link above)
+ 
+     function Jp(pp) {
+       return pp.toLowerCase()
+     }
+     const Lp = "__rrweb_original__";
+ 
+     function kp(pp) {
+       const op = pp.type;
+       return pp.hasAttribute("data-rr-is-password") ? "password" : op ? Jp(op) : null
+     }
+ 
+     function Mp(pp, op) {
+       let gp;
+       try {
+         gp = new URL(pp, op ?? window.location.href)
+       } catch (Tp) {
+ ... (80 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L311-L342` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L377-L378) · [Before (L311-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L311-L342)

```diff
-       }
-       number(TT) {
-         Number.isInteger(TT) && TT >= -2147483648 && TT <= 4294967295 ? TT >= 0 ? TT < 128 ? this.u8(TT) : TT < 256 ? (this.u8(204), this.u8(TT)) : TT < 65536 ? (this.u8(205), this.u16(TT)) : (this.u8(206), this.u32(TT)) : TT >= -32 ? this.u8(TT + 256) : TT >= -128 ? (this.u8(208 … [truncated]
-       }
-       bigint(TT) {
-         const wT = TT >= YT && TT <= GT;
-         if (!wT && (TT < 0n || TT > oT)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(wT ? 211 : 207), this.room(8), wT ? this.view.setBigInt64(this.at, TT, !1) : this.view.setBigUint64(this.at, TT, !1), this.at += 8
-       }
-       string(TT) {
-         const wT = xT.encode(TT);
-         this.head(wT.length, 217, 160, 218, 219), this.room(wT.length), this.buf.set(wT, this.at), this.at += wT.length
-       }
-       head(TT, wT, NT, dT, yT) {
-         NT >= 0 && TT < (160 === NT ? 32 : 16) ? this.u8(NT | TT) : wT !== dT && TT < 256 ? (this.u8(wT), this.u8(TT)) : TT < 65536 ? (this.u8(dT), this.u16(TT)) : (this.u8(yT), this.u32(TT))
-       }
- ... (16 more removed lines; see GitHub link above)
+         return Tp.push(pp), Tp
+       }(pp, op).join("/* rr_split */")
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L344-L389` → after: `L380-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L380-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L380-L415) · [Before (L344-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L344-L389)

```diff
-   },
-   41875: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT
-     });
-     var dT = NT(41860);
-     const yT = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class rT {
-       constructor(TT) {
-         this.buf = TT, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
- ... (30 more removed lines; see GitHub link above)
+     let xp = 1;
+     const Qp = new RegExp("[^a-z0-9-_:]");
+ 
+     function Ep() {
+       return xp++
+     }
+     let hp, tp;
+     const ep = /^[^ \t\n\r\u000c]+/,
+       fp = /^[, \t\n\r\u000c]+/;
+     const Kp = new WeakMap;
+ 
+     function Np(pp, op) {
+       return op && "" !== op.trim() ? oo(pp, op) : op
+     }
+ 
+     function po(pp) {
+ ... (20 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L407-L418` → after: `L418-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L418-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L418-L440) · [Before (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L407-L418)

```diff
-         for (let NT = this.long(); 0 !== NT; NT = this.long()) {
-           NT = this.block(NT);
-           for (let dT = 0; dT < NT; dT++) wT.push(TT(this))
-         }
-         return wT
-       }
-       map(TT) {
-         const wT = {};
-         for (let NT = this.long(); 0 !== NT; NT = this.long()) {
-           NT = this.block(NT);
-           for (let dT = 0; dT < NT; dT++) {
-             wT[this.str()] = TT(this)
+         for (; Zp(fp), !(gp >= op.length);) {
+           let zp = Zp(ep);
+           if ("," === zp.slice(-1)) zp = Np(pp, zp.substring(0, zp.length - 1)), Tp.push(zp);
+           else {
+             let Zp = "";
+             zp = Np(pp, zp);
+             let Op = !1;
+             for (;;) {
+               const pp = op.charAt(gp);
+               if ("" === pp) {
+                 Tp.push((zp + Zp).trim());
+                 break
+               }
+               if (Op) ")" === pp && (Op = !1);
+               else {
+                 if ("," === pp) {
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L421-L447` → after: `L443-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L443-L456) · [Before (L421-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L421-L447)

```diff
-         return wT
-       }
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
-       }
-       block(TT) {
-         let wT = TT;
-         if (wT < 0 && (wT = -wT, this.long()), wT > this.buf.length - this.at) throw new RangeError(`avro: block of ${wT} items in ${this.buf.length-this.at} bytes`);
-         return wT
-       }
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
-       }
-       size() {
-         const TT = this.long();
-         if (TT < 0) throw new RangeError(`avro: length ${TT}`);
- ... (11 more removed lines; see GitHub link above)
+         return Tp.join(", ")
+       }(pp, Zp) : "style" === gp ? cp(Zp, oo(pp)) : "object" === op && "data" === gp ? Np(pp, Zp) : Zp : Zp
+     }
+ 
+     function Zo(pp, op, gp) {
+       return ["video", "audio"].includes(pp) && "autoplay" === Jp(op)
+     }
+ 
+     function To(pp, op, gp) {
+       if (!pp) return !1;
+       if (pp.nodeType !== pp.ELEMENT_NODE) return !!gp && To(dp.parentNode(pp), op, gp);
+       for (let Zp = pp.classList.length; Zp--;) {
+         const gp = pp.classList[Zp];
+         if (op.test(gp)) return !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L451-L454` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L461-L480) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L451-L454)

```diff
-     function xT(TT, wT) {
-       const NT = new rT(wT),
-         yT = (0, dT.kb)(TT, NT);
-       return NT.end(), yT
+     function zo(pp, op, gp, Zp) {
+       let Tp;
+       if (Vp(pp)) {
+         if (Tp = pp, !dp.childNodes(Tp).length) return !1
+       } else {
+         if (null === dp.parentElement(pp)) return !1;
+         Tp = dp.parentElement(pp)
+       }
+       try {
+         if ("string" === typeof op) {
+           if (Zp) {
+             if (Tp.closest(`.${op}`)) return !0
+           } else if (Tp.classList.contains(op)) return !0
+         } else if (To(Tp, op, Zp)) return !0;
+         if (gp)
+           if (Zp) {
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L513-L581` → after: `L484-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L484-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L484-L555) · [Before (L513-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L513-L581)

```diff
-       switch (TT) {
-         case dT:
-           return function(TT) {
-             return {
-               FT: ZT(TT),
-               AT: TT.float(),
-               DT: TT.long()
-             }
-           }(wT);
-         case yT:
-           return function(TT) {
-             return {
-               BN: cT(TT),
-               FN: cT(TT)
-             }
-           }(wT);
- ... (53 more removed lines; see GitHub link above)
+       const {
+         doc: gp,
+         mirror: Zp,
+         blockClass: Tp,
+         blockSelector: zp,
+         needsMask: Op,
+         inlineStylesheet: Dp,
+         maskInputOptions: Bp = {},
+         maskTextFn: Ip,
+         maskInputFn: lp,
+         dataURLOptions: bp = {},
+         inlineImages: jp,
+         recordCanvas: qp,
+         keepIframeSrcFn: Cp,
+         newlyAddedElement: ip = !1,
+         cssCaptured: Up = !1
+ ... (56 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L583-L587` → after: `L557-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L557-L560) · [Before (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L583-L587)

```diff
-           }(wT);
-         case RT:
-           return function(TT) {
-             return {
-               id: cT(TT)
+             if ("link" === ip && zp) {
+               const op = Array.from(gp.styleSheets).find((op => op.href === pp.href));
+               let Zp = null;
+               op && (Zp = Rp(op)), Zp && (delete Up.rel, delete Up.href, Up._cssText = Zp)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L589-L606` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L562-L564) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L589-L606)

```diff
-           }(wT);
-         case ST:
-           return function(TT) {
-             return {
-               CT: TT.long(),
-               ZT: TT.str(),
-               IT: yw(TT),
-               tT: yw(TT),
-               QT: cT(TT),
-               HT: cT(TT),
-               Tw: cT(TT),
-               ww: cT(TT),
-               Nw: cT(TT),
-               dw: yw(TT),
-               yw: yw(TT),
-               rw: cT(TT),
- ... (2 more removed lines; see GitHub link above)
+             if ("style" === ip && pp.sheet) {
+               let op = Rp(pp.sheet);
+               op && (pp.childNodes.length > 1 && (op = Yp(op, pp)), Up._cssText = op)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L608-L618` → after: `L566-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L566-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L566-L576) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L608-L618)

```diff
-           }(wT);
-         case AT:
-           return wT.str();
-         case DT:
-           return wT.long();
-         case MT:
-           return function(TT) {
-             return {
-               Bd: TT.long(),
-               Fd: TT.str(),
-               Rd: TT.float()
+             if (["input", "textarea", "select"].includes(ip)) {
+               const op = pp.value,
+                 gp = pp.checked;
+               "radio" !== Up.type && "checkbox" !== Up.type && "submit" !== Up.type && "button" !== Up.type && op ? Up.value = sp({
+                 element: pp,
+                 type: kp(pp),
+                 tagName: ip,
+                 value: op,
+                 maskInputOptions: Op,
+                 maskInputFn: Dp
+               }) : gp && (Up.checked = gp)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L620-L631` → after: `L578-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L578-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L578-L596) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L620-L631)

```diff
-           }(wT);
-         case uT:
-           return function(TT) {
-             return {
-               wN: TT.bool(),
-               NN: cT(TT),
-               dN: TT.str(),
-               yN: Bw(TT),
-               rN: Bw(TT),
-               xN: TT.bool(),
-               YN: TT.long(),
-               GN: Fw(TT)
+             "option" === ip && (pp.selected && !Op.select ? Up.selected = !0 : delete Up.selected);
+             "dialog" === ip && pp.open && (Up.rr_open_mode = pp.matches("dialog:modal") ? "modal" : "non-modal");
+             if ("canvas" === ip && lp)
+               if ("2d" === pp.__context)(function(pp) {
+                 const op = pp.getContext("2d");
+                 if (!op) return !0;
+                 for (let gp = 0; gp < pp.width; gp += 50)
+                   for (let Zp = 0; Zp < pp.height; Zp += 50) {
+                     const Tp = op.getImageData,
+                       zp = Lp in Tp ? Tp[Lp] : Tp;
+                     if (new Uint32Array(zp.call(op, gp, Zp, Math.min(50, pp.width - gp), Math.min(50, pp.height - Zp)).data.buffer).some((pp => 0 !== pp))) return !1
+                   }
+                 return !0
+               })(pp) || (Up.rr_dataURL = pp.toDataURL(Bp.type, Bp.quality));
+               else if (!("__context" in pp)) {
+               const op = pp.toDataURL(Bp.type, Bp.quality),
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L633-L637` → after: `L598-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L598-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L598-L613) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L633-L637)

```diff
-           }(wT);
-         case fT:
-           return function(TT) {
-             return {
-               Sd: cT(TT)
+             if ("img" === ip && Ip) {
+               hp || (hp = gp.createElement("canvas"), tp = hp.getContext("2d"));
+               const op = pp,
+                 Zp = op.currentSrc || op.getAttribute("src") || "<unknown-src>",
+                 Tp = op.crossOrigin,
+                 zp = () => {
+                   op.removeEventListener("load", zp);
+                   try {
+                     hp.width = op.naturalWidth, hp.height = op.naturalHeight, tp.drawImage(op, 0, 0), Up.rr_dataURL = hp.toDataURL(Bp.type, Bp.quality)
+                   } catch (pp) {
+                     if ("anonymous" !== op.crossOrigin) return op.crossOrigin = "anonymous", void(op.complete && 0 !== op.naturalWidth ? zp() : op.addEventListener("load", zp));
+                     console.warn(`Cannot inline img src=${Zp}! Error: ${pp}`)
+                   }
+                   "anonymous" === op.crossOrigin && (Tp ? Up.crossOrigin = Tp : op.removeAttribute("crossorigin"))
+                 };
+               op.complete && 0 !== op.naturalWidth ? zp() : op.addEventListener("load", zp)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L639-L648` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L615-L617) · [Before (L639-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L639-L648)

```diff
-           }(wT);
-         case kT:
-           return function(TT) {
-             return {
-               uw: TT.str(),
-               fw: TT.str(),
-               kw: Rw(TT),
-               Xw: TT.str(),
-               Uw: QT(TT),
-               lw: TT.float()
+             if (["audio", "video"].includes(ip)) {
+               const op = Up;
+               op.rr_mediaState = pp.paused ? "paused" : "played", op.rr_mediaCurrentTime = pp.currentTime, op.rr_mediaPlaybackRate = pp.playbackRate, op.rr_mediaMuted = pp.muted, op.rr_mediaLoop = pp.loop, op.rr_mediaVolume = pp.volume
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L650-L656` → after: `L619-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L619-L629) · [Before (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L650-L656)

```diff
-           }(wT);
-         case XT:
-           return function(TT) {
-             return {
-               uw: TT.str(),
-               fw: TT.str(),
-               kw: Rw(TT)
+             jp || (pp.scrollLeft && (Up.rr_scrollLeft = pp.scrollLeft), pp.scrollTop && (Up.rr_scrollTop = pp.scrollTop));
+             if (Cp) {
+               const {
+                 width: op,
+                 height: gp
+               } = pp.getBoundingClientRect();
+               Up = {
+                 class: Up.class,
+                 rr_width: `${op}px`,
+                 rr_height: `${gp}px`
+               }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L658-L664` → after: `L631-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L631-L635) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L658-L664)

```diff
-           }(wT);
-         case UT:
-           return function(TT) {
-             return TT.Eh(Sw)
-           }(wT);
-         case lT:
-           return function(TT) {
+             "iframe" !== ip || bp(Up.src) || (pp.contentDocument || (Up.rr_src = Up.src), delete Up.src);
+             let dp;
+             try {
+               customElements.get(ip) && (dp = !0)
+             } catch (Vp) {}
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L666-L667` → after: `L637-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L637-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L637-L644) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L666-L667)

```diff
-               Zw: Dw(TT),
-               TN: nT(TT)
+               type: ap.Element,
+               tagName: ip,
+               attributes: Up,
+               childNodes: [],
+               isSVG: po(pp) || void 0,
+               needBlock: Cp,
+               rootId: qp,
+               isCustom: dp
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L669-L671` → after: `L646-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L646-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L646-L672) · [Before (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L669-L671)

```diff
-           }(wT);
-         case bT:
-           return function(TT) {
+           }(pp, {
+             doc: gp,
+             blockClass: Tp,
+             blockSelector: zp,
+             inlineStylesheet: Dp,
+             maskInputOptions: Bp,
+             maskInputFn: lp,
+             dataURLOptions: bp,
+             inlineImages: jp,
+             recordCanvas: qp,
+             keepIframeSrcFn: Cp,
+             newlyAddedElement: ip,
+             rootId: rp
+           });
+         case pp.TEXT_NODE:
+           return function(pp, op) {
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L673-L676` → after: `L674-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L674-L676) · [Before (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L673-L676)

```diff
-               kd: TT.bool(),
-               Xd: cT(TT),
-               Ud: uw(TT),
-               bd: qw(TT)
+               type: ap.Text,
+               textContent: Bp || "",
+               rootId: Tp
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L678` → after: `L678-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L678-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L678-L692) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L678)

```diff
-           }(wT);
+           }(pp, {
+             doc: gp,
+             needsMask: Op,
+             maskTextFn: Ip,
+             rootId: rp,
+             cssCaptured: Up
+           });
+         case pp.CDATA_SECTION_NODE:
+           return {
+             type: ap.CDATA, textContent: "", rootId: rp
+           };
+         case pp.COMMENT_NODE:
+           return {
+             type: ap.Comment, textContent: dp.textContent(pp) || "", rootId: rp
+           };
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L680` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L694) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L680)

```diff
-           throw new Error(`no reader for to-client message ${TT}`)
+           return !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L685-L687` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L699) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L685-L687)

```diff
-       return {
-         entityName: TT.str()
-       }
+       return void 0 === pp || null === pp ? "" : pp.toLowerCase()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L691-L692` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L703-L715) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L691-L692)

```diff
-       const wT = TT.index(4);
-       return 0 === wT ? TT.str() : 1 === wT ? TT.long() : 2 === wT ? TT.bool() : eT(TT)
+       return !0 === pp || "all" === pp ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === pp,
+         headMetaDescKeywords: "all" === pp,
+         headTitleMutations: "all" === pp
+       } : pp || {}
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L695-L698` → after: `L718-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L718-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L718-L935) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L695-L698)

```diff
-     function ET(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
-         return TT.map(LT)
-       }(TT)
+     function Bo(pp, op) {
+       const {
+         doc: gp,
+         mirror: Zp,
+         blockClass: Tp,
+         blockSelector: zp,
+         maskTextClass: Op,
+         maskTextSelector: Dp,
+         skipChild: Bp = !1,
+         inlineStylesheet: Ip = !0,
+         maskInputOptions: lp = {},
+         maskTextFn: bp,
+         maskInputFn: jp,
+         slimDOMOptions: qp,
+         dataURLOptions: Cp = {},
+         inlineImages: ip = !1,
+ ... (202 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L702-L705` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L962) · [Before (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L702-L705)

```diff
-       return {
-         translationKey: TT.str(),
-         params: ET(TT)
-       }
+       return pp && pp.__esModule && Object.prototype.hasOwnProperty.call(pp, "default") ? pp.default : pp
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L709` → after: `L966-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L966-L984) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L709)

```diff
-       return 0 === TT.index(2) ? null : TT.str()
+       if (pp.__esModule) return pp;
+       var op = pp.default;
+       if ("function" == typeof op) {
+         var gp = function pp() {
+           return this instanceof pp ? Reflect.construct(op, arguments, this.constructor) : op.apply(this, arguments)
+         };
+         gp.prototype = op.prototype
+       } else gp = {};
+       return Object.defineProperty(gp, "__esModule", {
+         value: !0
+       }), Object.keys(pp).forEach((function(op) {
+         var Zp = Object.getOwnPropertyDescriptor(pp, op);
+         Object.defineProperty(gp, op, Zp.get ? Zp : {
+           enumerable: !0,
+           get: function() {
+             return pp[op]
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L712-L719` → after: `L990-L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L990-L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L990-L7110) · [Before (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L712-L719)

```diff
-     function KT(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           color: cT(TT),
-           colour: cT(TT),
-           fontSize: cT(TT)
-         }
-       }(TT)
+     function ro() {
+       if (io) return Uo.exports;
+       io = 1;
+       var pp = String,
+         op = function() {
+           return {
+             isColorSupported: !1,
+             reset: pp,
+             bold: pp,
+             dim: pp,
+             italic: pp,
+             underline: pp,
+             inverse: pp,
+             hidden: pp,
+             strikethrough: pp,
+             black: pp,
+ ... (6105 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L724-L725` → after: `L7126-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7126-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7126-L7127) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L724-L725)

```diff
-         icon: TT.str(),
-         style: KT(TT)
+         positions: op,
+         index: gp
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L730-L736` → after: `L7132-L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7132-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7132-L7165) · [Before (L730-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L730-L736)

```diff
-       const wT = TT.index(3);
-       return 0 === wT ? {
-         string: TT.str()
-       } : 1 === wT ? {
-         styledEntityName: eT(TT)
-       } : {
-         styledTranslatedText: iT(TT)
+       const op = new Set,
+         gp = [];
+       for (let Zp = pp.length; Zp--;) {
+         const Tp = pp[Zp];
+         op.has(Tp.id) || (gp.push(Tp), op.add(Tp.id))
+       }
+       return gp
+     }
+     "undefined" !== typeof window && window.Proxy && window.Reflect && (ZO = new Proxy(ZO, {
+       get: (pp, op, gp) => ("map" === op && console.error(gO), Reflect.get(pp, op, gp))
+     }));
+     class AO {
+       constructor() {
+         zp(this, "id", 1), zp(this, "styleIDMap", new WeakMap), zp(this, "idStyleMap", new Map)
+       }
+       getId(pp) {
+ ... (18 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L741-L742` → after: `L7170-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7170-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7170-L7172) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L741-L742)

```diff
-       const wT = TT.index(3);
-       return 0 === wT ? null : 1 === wT ? TT.str() : TT.long()
+       var op;
+       let gp = null;
+       return "getRootNode" in pp && (null == (op = pO.getRootNode(pp)) ? void 0 : op.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pO.host(pO.getRootNode(pp)) && (gp = pO.host(pO.getRootNode(pp))), gp
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L746` → after: `L7176-L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7176-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7176-L7178) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L746)

```diff
-       return 0 === TT.index(2) ? null : TT.float()
+       let op, gp = pp;
+       for (; op = yO(gp);) gp = op;
+       return gp
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L750-L759` → after: `L7182-L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7182-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7182-L7185) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L750-L759)

```diff
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           color: cT(TT),
-           colour: cT(TT),
-           fontWeight: qT(TT),
-           fontStyle: cT(TT),
-           fontSize: cT(TT),
-           opacity: zT(TT)
-         }
-       }(TT)
+       const op = pO.ownerDocument(pp);
+       if (!op) return !1;
+       const gp = sO(pp);
+       return pO.contains(op, gp)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L763-L766` → after: `L7189-L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7189-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7189-L7445) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L763-L766)

```diff
-       return {
-         str: PT(TT),
-         style: sT(TT),
-         clickableUrl: cT(TT)
+       const op = pO.ownerDocument(pp);
+       return !!op && (pO.contains(op, pp) || JO(pp))
+     }
+     Symbol.toStringTag;
+     var kO = (pp => (pp[pp.DomContentLoaded = 0] = "DomContentLoaded", pp[pp.Load = 1] = "Load", pp[pp.FullSnapshot = 2] = "FullSnapshot", pp[pp.IncrementalSnapshot = 3] = "IncrementalSnapshot", pp[pp.Meta = 4] = "Meta", pp[pp.Custom = 5] = "Custom", pp[pp.Plugin = 6] = "Plugin", … [truncated]
+       MO = (pp => (pp[pp.Mutation = 0] = "Mutation", pp[pp.MouseMove = 1] = "MouseMove", pp[pp.MouseInteraction = 2] = "MouseInteraction", pp[pp.Scroll = 3] = "Scroll", pp[pp.ViewportResize = 4] = "ViewportResize", pp[pp.Input = 5] = "Input", pp[pp.TouchMove = 6] = "TouchMove", p … [truncated]
+       nO = (pp => (pp[pp.MouseUp = 0] = "MouseUp", pp[pp.MouseDown = 1] = "MouseDown", pp[pp.Click = 2] = "Click", pp[pp.ContextMenu = 3] = "ContextMenu", pp[pp.DblClick = 4] = "DblClick", pp[pp.Focus = 5] = "Focus", pp[pp.Blur = 6] = "Blur", pp[pp.TouchStart = 7] = "TouchStart", … [truncated]
+       XO = (pp => (pp[pp.Mouse = 0] = "Mouse", pp[pp.Pen = 1] = "Pen", pp[pp.Touch = 2] = "Touch", pp))(XO || {}),
+       mO = (pp => (pp[pp["2D"] = 0] = "2D", pp[pp.WebGL = 1] = "WebGL", pp[pp.WebGL2 = 2] = "WebGL2", pp))(mO || {}),
+       WO = (pp => (pp[pp.Play = 0] = "Play", pp[pp.Pause = 1] = "Pause", pp[pp.Seeked = 2] = "Seeked", pp[pp.VolumeChange = 3] = "VolumeChange", pp[pp.RateChange = 4] = "RateChange", pp))(WO || {}),
+       cO = (pp => (pp.Start = "start", pp.Pause = "pause", pp.Resume = "resume", pp.Resize = "resize", pp.Finish = "finish", pp.FullsnapshotRebuilded = "fullsnapshot-rebuilded", pp.LoadStylesheetStart = "load-stylesheet-start", pp.LoadStylesheetEnd = "load-stylesheet-end", pp.Ski … [truncated]
+       GO = (pp => (pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp))(GO || {});
+     const wO = (pp, op) => `${pp}@${op}`;
+     class PO {
+       constructor() {
+         zp(this, "frozen", !1), zp(this, "locked", !1), zp(this, "texts", []), zp(this, "attributes", []), zp(this, "attributeMap", new WeakMap), zp(this, "removes", []), zp(this, "mapRemoves", []), zp(this, "movedMap", {}), zp(this, "addedSet", new Set), zp(this, "movedSet", new … [truncated]
+ ... (241 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L770-L771` → after: `L7449-L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7449-L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7449-L7450) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L770-L771)

```diff
-     function pT(TT) {
-       return TT.str()
+     function HO(pp, op) {
+       pp.delete(op), pO.childNodes(op).forEach((op => HO(pp, op)))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L774-L775` → after: `L7453-L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7453-L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7453-L7454) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L774-L775)

```diff
-     function nT(TT) {
-       return TT.Eh(pT)
+     function uO(pp, op) {
+       return 0 !== pp.size && YO(pp, op)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L778-L779` → after: `L7457-L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7457-L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7457-L7460) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L778-L779)

```diff
-     function vT(TT) {
-       return 0 === TT.index(2) ? null : nT(TT)
+     function YO(pp, op) {
+       if (pp.has(op)) return !0;
+       const gp = pO.parentNode(op);
+       return !!gp && YO(pp, gp)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L783-L790` → after: `L7477-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7477-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7477-L7483) · [Before (L783-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L783-L790)

```diff
-       return {
-         type: TT.str(),
-         progress: TT.float(),
-         width: cT(TT),
-         height: cT(TT),
-         colours: vT(TT),
-         backgroundColour: cT(TT)
-       }
+       try {
+         if ("composedPath" in pp) {
+           const op = pp.composedPath();
+           if (op.length) return op[0]
+         } else if ("path" in pp && pp.path.length) return pp.path[0]
+       } catch {}
+       return pp && pp.target
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L793-L798` → after: `L7486-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7486-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7486-L7497) · [Before (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L793-L798)

```diff
-     function OT(TT) {
-       return {
-         type: TT.str(),
-         action: TT.str(),
-         style: sT(TT)
-       }
+     function tO(pp, op) {
+       const gp = new PO;
+       EO.push(gp), gp.init(pp);
+       const [Zp, Tp] = fz(), zp = new Zp(QO(gp.processMutations.bind(gp)));
+       return zp.observe(op, {
+         attributes: !0,
+         attributeOldValue: !0,
+         characterData: !0,
+         characterDataOldValue: !0,
+         childList: !0,
+         subtree: !0
+       }), [zp, Tp]
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L802-L817` → after: `L7501-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7501-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7501-L7563) · [Before (L802-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L802-L817)

```diff
-       const wT = TT.index(7);
-       return 0 === wT ? {
-         string: TT.str()
-       } : 1 === wT ? {
-         entityName: eT(TT)
-       } : 2 === wT ? {
-         translatedText: iT(TT)
-       } : 3 === wT ? {
-         styledIcon: jT(TT)
-       } : 4 === wT ? {
-         RT: aT(TT)
-       } : 5 === wT ? {
-         styledProgressBar: JT(TT)
-       } : {
-         styledKeyBinding: OT(TT)
-       }
+       let {
+         mouseInteractionCb: op,
+         doc: gp,
+         mirror: Zp,
+         blockClass: Tp,
+         blockSelector: zp,
+         sampling: Op
+       } = pp;
+       if (!1 === Op.mouseInteraction) return () => {};
+       const Dp = !0 === Op.mouseInteraction || void 0 === Op.mouseInteraction ? {} : Op.mouseInteraction,
+         ap = [];
+       let Bp = null;
+       return Object.keys(nO).filter((pp => Number.isNaN(Number(pp)) && !pp.endsWith("_Departed") && !1 !== Dp[pp])).forEach((pp => {
+         let Op = Jp(pp);
+         const Dp = (pp => gp => {
+           const Op = hO(gp);
+ ... (47 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L821` → after: `L7567-L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7567-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7567-L7592) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L821)

```diff
-       return TT.Eh(CT)
+       let {
+         scrollCb: op,
+         doc: gp,
+         mirror: Zp,
+         blockClass: Tp,
+         blockSelector: zp,
+         sampling: Op
+       } = pp;
+       const Dp = QO(TO(QO((pp => {
+         const Op = hO(pp);
+         if (!Op || IO(Op, Tp, zp, !0)) return;
+         const Dp = Zp.getId(Op);
+         if (Op === gp && gp.defaultView) {
+           const pp = OO(gp.defaultView);
+           op({
+             id: Dp,
+ ... (10 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L823` → after: `L7594-L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7594-L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7594-L7595) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L823)

```diff
-     const IT = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
+     const KO = ["INPUT", "TEXTAREA", "SELECT"],
+       NO = new WeakMap;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L826` → after: `L7598-L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7598-L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7598-L7608) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L826)

```diff
-       return IT[TT.index(5)]
+       return function pp(op, gp) {
+         if (TD("CSSGroupingRule") && op.parentRule instanceof CSSGroupingRule || TD("CSSMediaRule") && op.parentRule instanceof CSSMediaRule || TD("CSSSupportsRule") && op.parentRule instanceof CSSSupportsRule || TD("CSSConditionRule") && op.parentRule instanceof CSSConditionRule … [truncated]
+           const Zp = Array.from(op.parentRule.cssRules).indexOf(op);
+           return gp.unshift(Zp), pp(op.parentRule, gp)
+         }
+         if (op.parentStyleSheet) {
+           const pp = Array.from(op.parentStyleSheet.cssRules).indexOf(op);
+           gp.unshift(pp)
+         }
+         return gp
+       }(pp, [])
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L829-L830` → after: `L7611-L7651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7611-L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7611-L7651) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L829-L830)

```diff
-     function QT(TT) {
-       return 0 === TT.index(2) ? null : TT.double()
+     function oD(pp, op, gp) {
+       let Zp, Tp;
+       return pp ? (pp.ownerNode ? Zp = op.getId(pp.ownerNode) : Tp = gp.getId(pp), {
+         styleId: Tp,
+         id: Zp
+       }) : {}
+     }
+ 
+     function gD(pp, op) {
+       let {
+         mirror: gp,
+         stylesheetManager: Zp
+       } = pp;
+       var Tp, zp, Op;
+       let Dp = null;
+       Dp = "#document" === op.nodeName ? gp.getId(op) : gp.getId(pO.host(op));
+ ... (25 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L834-L843` → after: `L7655-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7655-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7655-L7700) · [Before (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L834-L843)

```diff
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           Tr: QT(TT),
-           wr: TT.double(),
-           Nr: TT.double(),
-           dr: TT.bool(),
-           description: ZT(TT),
-           yr: TT.str(),
-           scale: QT(TT),
-           rotation: QT(TT)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const gp = pp.doc.defaultView;
+       if (!gp) return () => {};
+       let Zp;
+       ! function(pp, op) {
+         const {
+           mutationCb: gp,
+           mousemoveCb: Zp,
+           mouseInteractionCb: Tp,
+           scrollCb: zp,
+           viewportResizeCb: Op,
+           inputCb: Dp,
+           mediaInteractionCb: ap,
+           styleSheetRuleCb: Bp,
+           styleDeclarationCb: Ip,
+           canvasMutationCb: lp,
+ ... (30 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L845` → after: `L7702-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7702-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L7702-L8156) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L845)

```diff
-       }(TT)
+       }(pp, op);
+       let Tp = () => {};
+       pp.recordDOM && ([Zp, Tp] = tO(pp, pp.doc));
+       const zp = function(pp) {
+           let {
+             mousemoveCb: op,
+             sampling: gp,
+             doc: Zp,
+             mirror: Tp
+           } = pp;
+           if (!1 === gp.mousemove) return () => {};
+           const zp = "number" === typeof gp.mousemove ? gp.mousemove : 50,
+             Op = "number" === typeof gp.mousemoveCallback ? gp.mousemoveCallback : 500;
+           let Dp, ap = [];
+           const Bp = TO(QO((pp => {
+               const gp = Date.now() - Dp;
+ ... (439 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L849` → after: `L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8160) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L849)

```diff
-       return 0 === TT.index(2) ? null : TT.bool()
+       return "undefined" !== typeof window[pp]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L853-L861` → after: `L8164-L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8164-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8164-L8309) · [Before (L853-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L853-L861)

```diff
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           Yr: TT.double(),
-           icon: TT.str(),
-           label: ZT(TT),
-           Gr: TT.bool(),
-           scale: QT(TT),
-           rotation: QT(TT),
-           Vr: Tw(TT)
+       return Boolean("undefined" !== typeof window[pp] && window[pp].prototype && "insertRule" in window[pp].prototype && "deleteRule" in window[pp].prototype)
+     }
+     class OD {
+       constructor(pp) {
+         zp(this, "iframeIdToRemoteIdMap", new WeakMap), zp(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = pp
+       }
+       getId(pp, op, gp, Zp) {
+         const Tp = gp || this.getIdToRemoteIdMap(pp),
+           zp = Zp || this.getRemoteIdToIdMap(pp);
+         let Op = Tp.get(op);
+         return Op || (Op = this.generateIdFn(), Tp.set(op, Op), zp.set(Op, op)), Op
+       }
+       getIds(pp, op) {
+         const gp = this.getIdToRemoteIdMap(pp),
+           Zp = this.getRemoteIdToIdMap(pp);
+         return op.map((op => this.getId(pp, op, gp, Zp)))
+ ... (130 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L863` → after: `L8311-L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8311-L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8311-L8383) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L863)

```diff
-       }(TT)
+         return !1
+       }
+       replace(pp, op, gp, Zp) {
+         for (const Tp of Zp)(Array.isArray(op[Tp]) || "number" === typeof op[Tp]) && (Array.isArray(op[Tp]) ? op[Tp] = pp.getIds(gp, op[Tp]) : op[Tp] = pp.getId(gp, op[Tp]));
+         return op
+       }
+       replaceIds(pp, op, gp) {
+         return this.replace(this.crossOriginIframeMirror, pp, op, gp)
+       }
+       replaceStyleIds(pp, op, gp) {
+         return this.replace(this.crossOriginIframeStyleMirror, pp, op, gp)
+       }
+       replaceIdOnNode(pp, op) {
+         this.replaceIds(pp, op, ["id", "rootId"]), "childNodes" in pp && pp.childNodes.forEach((pp => {
+           this.replaceIdOnNode(pp, op)
+         }))
+ ... (57 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L866-L867` → after: `L8397-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8397-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8397-L8440) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L866-L867)

```diff
-     function Nw(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
+     function qD(pp, op, gp) {
+       if (pp instanceof Array) return pp.map((pp => qD(pp, op, gp)));
+       if (null === pp) return pp;
+       if (pp instanceof Float32Array || pp instanceof Float64Array || pp instanceof Int32Array || pp instanceof Uint32Array || pp instanceof Uint8Array || pp instanceof Uint16Array || pp instanceof Int16Array || pp instanceof Int8Array || pp instanceof Uint8ClampedArray) {
+         return {
+           rr_type: pp.constructor.name,
+           args: [Object.values(pp)]
+         }
+       }
+       if (pp instanceof ArrayBuffer) {
+         return {
+           rr_type: pp.constructor.name,
+           base64: function(pp) {
+             var op, gp = new Uint8Array(pp),
+               Zp = gp.length,
+               Tp = "";
+ ... (28 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L869-L879` → after: `L8442-L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8442-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8442-L8524) · [Before (L869-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L869-L879)

```diff
-           Tr: QT(TT),
-           mr: TT.double(),
-           Wr: TT.double(),
-           Br: TT.double(),
-           gravity: TT.double(),
-           Fr: TT.double(),
-           Rr: TT.double(),
-           Sr: TT.double(),
-           dr: TT.bool(),
-           description: ZT(TT),
-           icon: cT(TT)
+           rr_type: pp.constructor.name,
+           args: [qD(pp.data, op, gp), pp.width, pp.height]
+         }
+       }
+       if (iD(pp, op) || "object" === typeof pp) {
+         return {
+           rr_type: pp.constructor.name,
+           index: jD(pp, op, gp)
+         }
+       }
+       return pp
+     }
+     const CD = (pp, op, gp) => pp.map((pp => qD(pp, op, gp))),
+       iD = (pp, op) => {
+         const gp = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((pp => "function" ===  … [truncated]
+         return Boolean(gp.find((gp => pp instanceof op[gp])))
+ ... (67 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L881` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8526) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L881)

```diff
-       }(TT)
+       return Op
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L885-L892` → after: `L8534-L9375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8534-L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L8534-L9375) · [Before (L885-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L885-L892)

```diff
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           speed: TT.double(),
-           Dr: TT.double(),
-           label: ZT(TT),
-           icon: cT(TT),
-           scale: QT(TT),
-           rotation: QT(TT)
+       let op;
+       try {
+         if (op = VD && (self.URL || self.webkitURL).createObjectURL(VD), !op) throw "";
+         const gp = new Worker(op, {
+           name: null == pp ? void 0 : pp.name
+         });
+         return gp.addEventListener("error", (() => {
+           (self.URL || self.webkitURL).revokeObjectURL(op)
+         })), gp
+       } catch (gp) {
+         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(dD), {
+           name: null == pp ? void 0 : pp.name
+         })
+       } finally {
+         op && (self.URL || self.webkitURL).revokeObjectURL(op)
+       }
+ ... (826 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L894` → after: `L9377-L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9377-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9377-L9424) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L894)

```diff
-       }(TT)
+         op && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+       }
+       start() {
+         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       }
+       updateLiveTime() {
+         !0 === this.raf && this.rafCheck()
+       }
+       rafCheck() {
+         const pp = performance.now();
+         for (this.timeOffset += (pp - this.lastTimestamp) * this.speed, this.lastTimestamp = pp; this.actions.length;) {
+           const pp = this.actions[0];
+           if (!(this.timeOffset >= pp.delay)) break;
+           this.actions.shift(), pp.doAction()
+         }
+         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
+ ... (32 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L897-L898` → after: `L9427-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9427-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9427-L9446) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L897-L898)

```diff
-     function yw(TT) {
-       return 0 === TT.index(2) ? null : TT.long()
+     function mD(pp, op) {
+       var gp = "function" == typeof Symbol && pp[Symbol.iterator];
+       if (!gp) return pp;
+       var Zp, Tp, zp = gp.call(pp),
+         Op = [];
+       try {
+         for (;
+           (void 0 === op || op-- > 0) && !(Zp = zp.next()).done;) Op.push(Zp.value)
+       } catch (Dp) {
+         Tp = {
+           error: Dp
+         }
+       } finally {
+         try {
+           Zp && !Zp.done && (gp = zp.return) && gp.call(zp)
+         } finally {
+ ... (4 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L902-L911` → after: `L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9455) · [Before (L902-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L902-L911)

```diff
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           ur: TT.long(),
-           kr: TT.double(),
-           Xr: TT.double(),
-           Ur: yw(TT),
-           label: ZT(TT),
-           icon: cT(TT)
-         }
-       }(TT)
+       return void 0 === pp ? [] : [].concat(pp)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L916-L921` → after: `L9460-L9461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9460-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9460-L9461) · [Before (L916-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L916-L921)

```diff
-         type: tT(TT),
-         progressBar: HT(TT),
-         timedClick: ww(TT),
-         gravityBar: Nw(TT),
-         precisionBar: dw(TT),
-         rhythmClick: rw(TT)
+         type: "xstate.assign",
+         assignment: pp
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L926-L929` → after: `L9465-L9471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9465-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9465-L9471) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L926-L929)

```diff
-     function Gw(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
-         return Yw[TT.index(2)]
-       }(TT)
+     function HD(pp, op) {
+       return "string" == typeof(pp = "string" == typeof pp && op && op[pp] ? op[pp] : pp) ? {
+         type: pp
+       } : "function" == typeof pp ? {
+         type: pp.name,
+         exec: pp
+       } : pp
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L933` → after: `L9475-L9477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9475-L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9475-L9477) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L933)

```diff
-       return TT.float()
+       return function(op) {
+         return pp === op
+       }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L937` → after: `L9481-L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9481-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9481-L9483) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L937)

```diff
-       return TT.Eh(ow)
+       return "string" == typeof pp ? {
+         type: pp
+       } : pp
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L940-L941` → after: `L9486-L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9486-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9486-L9493) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L940-L941)

```diff
-     function hw(TT) {
-       return 0 === TT.index(2) ? null : Vw(TT)
+     function xD(pp, op) {
+       return {
+         value: pp,
+         context: op,
+         actions: [],
+         changed: !1,
+         matches: uD(pp)
+       }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L944-L945` → after: `L9496-L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9496-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9496-L9508) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L944-L945)

```diff
-     function mw(TT) {
-       return 0 === TT.index(2) ? null : ZT(TT)
+     function QD(pp, op, gp) {
+       var Zp = op,
+         Tp = !1;
+       return [pp.filter((function(pp) {
+         if ("xstate.assign" === pp.type) {
+           Tp = !0;
+           var op = Object.assign({}, Zp);
+           return "function" == typeof pp.assignment ? op = pp.assignment(Zp, gp) : Object.keys(pp.assignment).forEach((function(Tp) {
+             op[Tp] = "function" == typeof pp.assignment[Tp] ? pp.assignment[Tp](Zp, gp) : pp.assignment[Tp]
+           })), Zp = op, !1
+         }
+         return !0
+       })), Zp, Tp]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L948-L949` → after: `L9511-L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9511-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9511-L9603) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L948-L949)

```diff
-     function Ww(TT) {
-       return TT.long()
+     function ED(pp, op) {
+       void 0 === op && (op = {});
+       var gp = mD(QD(wD(pp.states[pp.initial].entry).map((function(pp) {
+           return HD(pp, op.actions)
+         })), pp.context, GD), 2),
+         Zp = gp[0],
+         Tp = gp[1],
+         zp = {
+           config: pp,
+           _options: op,
+           initialState: {
+             value: pp.initial,
+             actions: Zp,
+             context: Tp,
+             matches: uD(pp.initial)
+           },
+ ... (77 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L953-L955` → after: `L9613-L9655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9613-L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9613-L9655) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L953-L955)

```diff
-       return 0 === TT.index(2) ? null : function(TT) {
-         return TT.Eh(Ww)
-       }(TT)
+       var op = pp.initialState,
+         gp = WD.NotStarted,
+         Zp = new Set,
+         Tp = {
+           _machine: pp,
+           send: function(Tp) {
+             gp === WD.Running && (op = pp.transition(op, Tp), hD(op, YD(Tp)), Zp.forEach((function(pp) {
+               return pp(op)
+             })))
+           },
+           subscribe: function(pp) {
+             return Zp.add(pp), pp(op), {
+               unsubscribe: function() {
+                 return Zp.delete(pp)
+               }
+             }
+ ... (27 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L958-L962` → after: `L9658-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9658-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9658-L9720) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L958-L962)

```diff
-     function Fw(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           VN: TT.str(),
-           hN: TT.long()
+     function eD(pp, op) {
+       let {
+         getCastFn: gp,
+         applyEventsSynchronously: Zp,
+         emitter: Tp
+       } = op;
+       return tD(ED({
+         id: "player",
+         context: pp,
+         initial: "paused",
+         states: {
+           playing: {
+             on: {
+               PAUSE: {
+                 target: "paused",
+                 actions: ["pause"]
+ ... (47 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L964` → after: `L9722-L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9722-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9722-L9814) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L964)

```diff
-       }(TT)
+       }, {
+         actions: {
+           castEvent: PD({
+             lastPlayedEvent: (pp, op) => "CAST_EVENT" === op.type ? op.payload.event : pp.lastPlayedEvent
+           }),
+           recordTimeOffset: PD(((pp, op) => {
+             let gp = pp.timeOffset;
+             return "payload" in op && "timeOffset" in op.payload && (gp = op.payload.timeOffset), {
+               ...pp,
+               timeOffset: gp,
+               baselineTime: pp.events[0].timestamp + gp
+             }
+           })),
+           play(pp) {
+             var op;
+             const {
+ ... (77 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L967-L969` → after: `L9818-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9818-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9818-L9820) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L967-L969)

```diff
-     function Rw(TT) {
-       const wT = TT.index(3);
-       return 0 === wT ? null : 1 === wT ? TT.str() : iT(TT)
+     function KD(pp, op) {
+       let gp = fD.get(pp);
+       return gp || (gp = new Map, fD.set(pp, gp)), gp.has(op) || gp.set(op, []), gp.get(op)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L972-L976` → after: `L9823-L9872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9823-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9823-L9872) · [Before (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L972-L976)

```diff
-     function Sw(TT) {
-       return {
-         MN: TT.str(),
-         uN: TT.str(),
-         fN: TT.str()
+     function ND(pp, op, gp) {
+       return async Zp => {
+         if (Zp && "object" === typeof Zp && "rr_type" in Zp) {
+           if (gp && (gp.isUnchanged = !1), "ImageBitmap" === Zp.rr_type && "args" in Zp) {
+             const Tp = await ND(pp, op, gp)(Zp.args);
+             return await createImageBitmap.apply(null, Tp)
+           }
+           if ("index" in Zp) {
+             if (gp || null === op) return Zp;
+             const {
+               rr_type: pp,
+               index: Tp
+             } = Zp;
+             return KD(op, pp)[Tp]
+           }
+           if ("args" in Zp) {
+ ... (34 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L979-L985` → after: `L9875-L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9875-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9875-L9906) · [Before (L979-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L979-L985)

```diff
- 
-     function Aw(TT) {
-       return {
-         Iw: TT.str(),
-         tw: cT(TT),
-         Qw: cT(TT),
-         Hw: nT(TT)
+     const pa = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
+     async function oa(pp) {
+       let {
+         mutation: op,
+         target: gp,
+         type: Zp,
+         imageMap: Tp,
+         errorHandler: zp
+       } = pp;
+       try {
+         const pp = function(pp, op) {
+           try {
+             return op === mO.WebGL ? pp.getContext("webgl") || pp.getContext("experimental-webgl") : pp.getContext("webgl2")
+           } catch (gp) {
+             return null
+           }
+ ... (16 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L988-L998` → after: `L9909-L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9909-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9909-L9963) · [Before (L988-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L988-L998)

```diff
- 
-     function Dw(TT) {
-       return TT.Eh(Aw)
-     }
- 
-     function Mw(TT) {
-       return {
-         ld: TT.str(),
-         x: TT.long(),
-         y: TT.long(),
-         z: TT.long()
+     async function ga(pp) {
+       let {
+         event: op,
+         mutation: gp,
+         target: Zp,
+         imageMap: Tp,
+         canvasEventMap: zp,
+         errorHandler: Op
+       } = pp;
+       try {
+         const pp = zp.get(op) || gp,
+           Dp = "commands" in pp ? pp.commands : [pp];
+         if ([mO.WebGL, mO.WebGL2].includes(gp.type)) {
+           for (let pp = 0; pp < Dp.length; pp++) {
+             const op = Dp[pp];
+             await oa({
+ ... (39 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1001-L1007` → after: `L9966-L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9966-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L9966-L10032) · [Before (L1001-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1001-L1007)

```diff
- 
-     function uw(TT) {
-       return TT.Eh(Mw)
-     }
- 
-     function fw(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
+     class Za {
+       constructor(pp) {
+         zp(this, "mediaMap", new Map), zp(this, "warn"), zp(this, "service"), zp(this, "speedService"), zp(this, "emitter"), zp(this, "getCurrentTime"), zp(this, "metadataCallbackMap", new Map), this.warn = pp.warn, this.service = pp.service, this.speedService = pp.speedService,  … [truncated]
+           this.syncAllMediaElements()
+         }))
+       }
+       syncAllMediaElements() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           pause: !1
+         };
+         this.mediaMap.forEach(((op, gp) => {
+           this.syncTargetWithState(gp), pp.pause && gp.pause()
+         }))
+       }
+       start() {
+         this.syncAllMediaElements()
+ ... (51 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1009-L1011` → after: `L10034-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10034-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10034-L10040) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1009-L1011)

```diff
-           Hd: TT.float(),
-           Ty: TT.long(),
-           wy: TT.long()
+           isPlaying: zp === WO.Play || zp !== WO.Pause && ((null == Tp ? void 0 : Tp.isPlaying) || null !== op.getAttribute("autoplay")),
+           currentTimeAtLastInteraction: Dp ?? (null == Tp ? void 0 : Tp.currentTimeAtLastInteraction) ?? 0,
+           lastInteractionTimeOffset: gp,
+           playbackRate: Op ?? (null == Tp ? void 0 : Tp.playbackRate) ?? 1,
+           volume: Bp ?? (null == Tp ? void 0 : Tp.volume) ?? 1,
+           muted: ap ?? (null == Tp ? void 0 : Tp.muted) ?? null === op.getAttribute("muted"),
+           loop: Ip ?? (null == Tp ? void 0 : Tp.loop) ?? null === op.getAttribute("loop")
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1027-L1038` → after: `L10043-L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10043-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10043-L10060) · [Before (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1027-L1038)

```diff
-     }
- 
-     function Xw(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
-         return TT.Eh(kw)
-       }(TT)
-     }
- 
-     function Uw(TT) {
-       return {
-         zd: TT.str(),
-         sd: Xw(TT)
+       syncTargetWithState(pp) {
+         const op = this.mediaMap.get(pp);
+         if (!op) return;
+         const {
+           muted: gp,
+           loop: Zp,
+           volume: Tp,
+           isPlaying: zp
+         } = op, Op = this.service.state.matches("paused"), Dp = op.playbackRate * this.speedService.state.context.timer.speed;
+         try {
+           this.seekTo({
+             time: this.getCurrentTime(),
+             target: pp,
+             mediaState: op
+           }), pp.volume !== Tp && (pp.volume = Tp), pp.muted = gp, pp.loop = Zp, pp.playbackRate !== Dp && (pp.playbackRate = Dp), zp && !Op ? pp.play() : pp.pause()
+         } catch (ap) {
+ ... (2 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1040-L1045` → after: `L10062-L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10062-L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10062-L10088) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1040-L1045)

```diff
-     }
- 
-     function lw(TT) {
-       return {
-         blockName: TT.str(),
-         frequency: TT.float()
+       addMediaElements(pp, op, gp) {
+         if (!["AUDIO", "VIDEO"].includes(pp.nodeName)) return;
+         const Zp = pp,
+           Tp = gp.getMeta(Zp);
+         if (!Tp || !("attributes" in Tp)) return;
+         const zp = this.service.state.matches("paused"),
+           Op = Tp.attributes;
+         let Dp = !1;
+         Dp = Op.rr_mediaState ? "played" === Op.rr_mediaState : null !== Zp.getAttribute("autoplay"), Dp && zp && Zp.pause();
+         let ap = 1;
+         "number" === typeof Op.rr_mediaPlaybackRate && (ap = Op.rr_mediaPlaybackRate);
+         let Bp = !1;
+         Bp = "boolean" === typeof Op.rr_mediaMuted ? Op.rr_mediaMuted : null !== Zp.getAttribute("muted");
+         let Ip = !1;
+         Ip = "boolean" === typeof Op.rr_mediaLoop ? Op.rr_mediaLoop : null !== Zp.getAttribute("loop");
+         let lp = 1;
+ ... (11 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1047-L1058` → after: `L10090-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10090-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10090-L10100) · [Before (L1047-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1047-L1058)

```diff
-     }
- 
-     function bw(TT) {
-       return TT.Eh(lw)
-     }
- 
-     function gw(TT) {
-       return {
-         xy: TT.str(),
-         Yy: TT.str(),
-         frequency: TT.float(),
-         Gy: bw(TT)
+       mediaMutation(pp) {
+         let {
+           target: op,
+           timeOffset: gp,
+           mutation: Zp
+         } = pp;
+         this.mediaMap.set(op, this.getMediaStateFromMutation({
+           target: op,
+           timeOffset: gp,
+           mutation: Zp
+         })), this.syncTargetWithState(op)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1060-L1073` → after: `L10102-L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10102-L10103) · [Before (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1060-L1073)

```diff
-     }
- 
-     function ew(TT) {
-       return TT.Eh(gw)
-     }
- 
-     function Lw(TT) {
-       return {
-         blockName: TT.str(),
-         radius: TT.long(),
-         my: TT.long(),
-         Ld: TT.long(),
-         Ed: TT.long(),
-         Wy: TT.float()
+       isSupportedMediaElement(pp) {
+         return ["AUDIO", "VIDEO"].includes(pp.nodeName)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1075-L1089` → after: `L10105-L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10105-L10106) · [Before (L1075-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1075-L1089)

```diff
-     }
- 
-     function Ew(TT) {
-       return TT.Eh(Lw)
-     }
- 
-     function iw(TT) {
-       return {
-         Ld: TT.long(),
-         Ed: TT.long(),
-         Kd: TT.long(),
-         jd: TT.bool(),
-         Pd: Uw(TT),
-         Ny: ew(TT),
-         Vy: Ew(TT)
+       reset() {
+         this.mediaMap.clear()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1093-L1094` → after: `L10110-L10118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10110-L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10110-L10118) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1093-L1094)

```diff
-     function Kw(TT) {
-       return TT.Eh(iw)
+     function Ta(pp, op) {
+       if ("DIALOG" !== pp.nodeName || pp instanceof Zz) return;
+       const gp = pp,
+         Zp = gp.open,
+         Tp = Zp && gp.matches("dialog:modal"),
+         zp = gp.getAttribute("rr_open_mode"),
+         Op = "string" === typeof(null == op ? void 0 : op.attributes.open) || "string" === typeof gp.getAttribute("open"),
+         Dp = "modal" === zp;
+       Zp && !(Tp && "non-modal" === zp || !Tp && Dp) || (gp.isConnected ? (Zp && gp.close(), Op && (Dp ? gp.showModal() : gp.show())) : console.warn("dialog is not attached to the dom", gp))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1097-L1103` → after: `L10121-L10124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10121-L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10121-L10124) · [Before (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1097-L1103)

```diff
-     function jw(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
-         return {
-           name: TT.str(),
-           Sy: cT(TT)
-         }
-       }(TT)
+     function za(pp, op) {
+       if ("DIALOG" !== pp.nodeName || pp instanceof Zz) return;
+       const gp = pp;
+       gp.isConnected ? null === op.attributes.open && (gp.removeAttribute("open"), gp.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", gp)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1105-L1107` → after: `L10126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10126) · [Before (L1105-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1105-L1107)

```diff
- 
-     function Pw(TT) {
-       return 0 === TT.index(2) ? null : function(TT) {
+     const Oa = function(pp) {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1109-L1110` → after: `L10128-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10128-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10128-L10144) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1109-L1110)

```diff
-           terrain: jw(TT),
-           Ay: Ew(TT)
+           all: pp = pp || new Map,
+           on: function(op, gp) {
+             var Zp = pp.get(op);
+             Zp ? Zp.push(gp) : pp.set(op, [gp])
+           },
+           off: function(op, gp) {
+             var Zp = pp.get(op);
+             Zp && (gp ? Zp.splice(Zp.indexOf(gp) >>> 0, 1) : pp.set(op, []))
+           },
+           emit: function(op, gp) {
+             var Zp = pp.get(op);
+             Zp && Zp.slice().map((function(pp) {
+               pp(gp)
+             })), (Zp = pp.get("*")) && Zp.slice().map((function(pp) {
+               pp(op, gp)
+             }))
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1112-L1113` → after: `L10146-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10146-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10146-L10153) · [Before (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1112-L1113)

```diff
-       }(TT)
-     }
+       },
+       Da = "[replayer]",
+       aa = {
+         duration: 500,
+         lineCap: "round",
+         lineWidth: 3,
+         strokeStyle: "red"
+       };
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1116` → after: `L10156-L10434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10156-L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10156-L10434) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1116)

```diff
-       return 0 === TT.index(2) ? null : function(TT) {
+       return pp.type == kO.IncrementalSnapshot && (pp.data.source == MO.TouchMove || pp.data.source == MO.MouseInteraction && pp.data.type == nO.TouchStart)
+     }
+     class Ia {
+       constructor(pp, op) {
+         var gp = this;
+         if (zp(this, "wrapper"), zp(this, "iframe"), zp(this, "UNSAFE_replayCanvas", !1), zp(this, "service"), zp(this, "speedService"), zp(this, "config"), zp(this, "usingVirtualDom", !1), zp(this, "virtualDom", new Az), zp(this, "mouse"), zp(this, "mouseTail", null), zp(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const op of [this.mouseTail, this.iframe]) op && (op.setAttribute("width", String(pp.width)), op.setAttribute("height", String(pp.height)))
+           })), zp(this, "applyEventsSynchronously", (pp => {
+             for (const op of pp) {
+               switch (op.type) {
+                 case kO.DomContentLoaded:
+                 case kO.Load:
+                   continue;
+                 case kO.FullSnapshot:
+                 case kO.Meta:
+ ... (263 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1118-L1119` → after: `L10436-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10436-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10436-L10642) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1118-L1119)

```diff
-           layers: Kw(TT),
-           By: Pw(TT)
+           startTime: pp.timestamp,
+           endTime: op.timestamp,
+           totalTime: op.timestamp - pp.timestamp
+         }
+       }
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       }
+       getTimeOffset() {
+         const {
+           baselineTime: pp,
+           events: op
+         } = this.service.state.context;
+         return pp - op[0].timestamp
+       }
+       getMirror() {
+ ... (191 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1121` → after: `L10644-L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L10644-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/323.js#L10644-L11241) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/323.js#L1121)

```diff
-       }(TT)
+       }
+       async preloadAllImages() {
+         const pp = [];
+         for (const op of this.service.state.context.events)
+           if (op.type === kO.IncrementalSnapshot && op.data.source === MO.CanvasMutation) {
+             pp.push(this.deserializeAndPreloadCanvasEvents(op.data, op));
+             ("commands" in op.data ? op.data.commands : [op.data]).forEach((pp => {
+               this.preloadImages(pp, op)
+             }))
+           } return Promise.all(pp)
+       }
+       preloadImages(pp, op) {
+         if ("drawImage" === pp.property && "string" === typeof pp.args[0] && !this.imageMap.has(op)) {
+           const pp = document.createElement("canvas"),
+             op = pp.getContext("2d"),
+             gp = null == op ? void 0 : op.createImageData(pp.width, pp.height);
+ ... (582 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L7` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/324.js#L5-L24) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L7)

```diff
-   42051: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => yT,
-       g: () => rT
+   42833: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       FirebaseError: () => Zp.d,
+       SDK_VERSION: () => Zp.h,
+       _DEFAULT_ENTRY_NAME: () => Zp.l,
+       RP: () => Zp.o,
+       _addOrOverwriteComponent: () => Zp.q,
+       _apps: () => Zp.r,
+       _clearComponents: () => Zp.t,
+       _components: () => Zp.w,
+       _getProvider: () => Zp.y,
+       _registerComponent: () => Zp.B,
+       _removeServiceInstance: () => Zp.D,
+       deleteApp: () => Zp.E,
+       getApp: () => Zp.K,
+       getApps: () => Zp.H,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L9-L124` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/324.js#L26-L27) · [Before (L9-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/324.js#L9-L124)

```diff
-     let dT = Number.NEGATIVE_INFINITY;
- 
-     function yT() {
-       dT = performance.now()
-     }
- 
-     function rT(TT, wT) {
-       return wT - dT <= TT
-     }
-   },
-   42029: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => dT
-     });
-     const dT = {
-       stop: () => dT,
- ... (100 more removed lines; see GitHub link above)
+     var Zp = gp(42838);
+     (0, Zp.R)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   42177: (TT, wT, NT) => {
+   42847: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L7-L8` → after: `L20-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L20-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L20-L30) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L7-L8)

```diff
-       g: () => GT,
-       j: () => VT
+       eb: () => Jp,
+       h: () => Sp,
+       ib: () => Vp,
+       j: () => vp,
+       n: () => Dp,
+       r: () => Op,
+       s: () => wp,
+       t: () => Mp,
+       v: () => yp,
+       w: () => kp,
+       x: () => lp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L10-L37` → after: `L32-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L32-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L32-L125) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L10-L37)

```diff
-     var dT = NT(2499),
-       yT = NT(1544),
-       rT = NT(41860),
-       xT = NT(41867),
-       YT = NT(41879);
-     const GT = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(TT) {
-         const wT = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const dT of TT.Zw) {
- ... (12 more removed lines; see GitHub link above)
+     const Zp = function(pp) {
+         const op = [];
+         let gp = 0;
+         for (let Zp = 0; Zp < pp.length; Zp++) {
+           let Tp = pp.charCodeAt(Zp);
+           Tp < 128 ? op[gp++] = Tp : Tp < 2048 ? (op[gp++] = Tp >> 6 | 192, op[gp++] = 63 & Tp | 128) : 55296 === (64512 & Tp) && Zp + 1 < pp.length && 56320 === (64512 & pp.charCodeAt(Zp + 1)) ? (Tp = 65536 + ((1023 & Tp) << 10) + (1023 & pp.charCodeAt(++Zp)), op[gp++] = Tp >> 1 … [truncated]
+         }
+         return op
+       },
+       Tp = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L40-L46` → after: `L128-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L128-L144) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L40-L46)

```diff
-         for (const dT of TT.TN) {
-           const TT = this.members.get(dT);
-           var NT;
-           if (TT) this.members.delete(dT), wT.removed.push({
-             playerId: dT,
-             name: null !== (NT = TT.name) && void 0 !== NT ? NT : void 0
-           })
+       };
+     class zp extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const Op = function(pp) {
+         return function(pp) {
+           const op = Zp(pp);
+           return Tp.encodeByteArray(op, !0)
+         }(pp).replace(/\./g, "")
+       },
+       Dp = function(pp) {
+         try {
+           return Tp.decodeString(pp, !0)
+         } catch (op) {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L48` → after: `L146-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L146-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L146-L189) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L48)

```diff
-         return wT
+         return null
+       };
+     const ap = () => function() {
+         if ("undefined" !== typeof self) return self;
+         if ("undefined" !== typeof window) return window;
+         if ("undefined" !== typeof gp.g) return gp.g;
+         throw new Error("Unable to locate global object.")
+       }().__FIREBASE_DEFAULTS__,
+       Bp = () => {
+         try {
+           return ap() || (() => {
+             if ("undefined" === typeof process) return
+           })() || (() => {
+             if ("undefined" === typeof document) return;
+             let pp;
+             try {
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L50-L51` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L191-L194) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L50-L51)

```diff
-       has(TT) {
-         return this.members.has(TT)
+       wrapCallback(pp) {
+         return (op, gp) => {
+           op ? this.reject(op) : this.resolve(gp), "function" === typeof pp && (this.promise.catch((() => {})), 1 === pp.length ? pp(op) : pp(op, gp))
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L53-L54` → after: `L196-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L196-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L196-L224) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L53-L54)

```diff
-       ids() {
-         return [...this.members.keys()]
+     }
+ 
+     function qp() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     }
+ 
+     function Cp() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(qp())
+     }
+ 
+     function ip() {
+       const pp = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof pp && void 0 !== pp.id
+     }
+ 
+     function Up() {
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L56-L58` → after: `L226-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L226-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L226-L253) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L56-L58)

```diff
-       getName(TT) {
-         var wT, NT;
-         return null !== (wT = null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : void 0
+     }
+ 
+     function Vp() {
+       return new Promise(((pp, op) => {
+         try {
+           let gp = !0;
+           const Zp = "validate-browser-context-for-indexeddb-analytics-module",
+             Tp = self.indexedDB.open(Zp);
+           Tp.onsuccess = () => {
+             Tp.result.close(), gp || self.indexedDB.deleteDatabase(Zp), pp(!0)
+           }, Tp.onupgradeneeded = () => {
+             gp = !1
+           }, Tp.onerror = () => {
+             var pp;
+             op((null === (pp = Tp.error) || void 0 === pp ? void 0 : pp.message) || "")
+           }
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L60-L62` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L255-L258) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L60-L62)

```diff
-       getSettings(TT) {
-         var wT;
-         return null === (wT = this.members.get(TT)) || void 0 === wT ? void 0 : wT.settings
+     }
+     class Rp {
+       constructor(pp, op, gp) {
+         this.service = pp, this.serviceName = op, this.errors = gp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L64-L66` → after: `L260-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L260-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L260-L271) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L64-L66)

```diff
-       getSetting(TT, wT) {
-         var NT;
-         return null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.settings[wT]
+       create(pp) {
+         const op = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           gp = `${this.service}/${pp}`,
+           Zp = this.errors[pp],
+           Tp = Zp ? function(pp, op) {
+             return pp.replace(Fp, ((pp, gp) => {
+               const Zp = op[gp];
+               return null != Zp ? String(Zp) : `<${gp}?>`
+             }))
+           }(Zp, op) : "Error",
+           zp = `${this.serviceName}: ${Tp} (${gp}).`;
+         return new Sp(gp, zp, op)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L68-L69` → after: `L273-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L273-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L273-L292) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L68-L69)

```diff
-       clear() {
-         this.members.clear()
+     }
+     const Fp = /\{\$([^}]+)}/g;
+ 
+     function Ap(pp) {
+       for (const op in pp)
+         if (Object.prototype.hasOwnProperty.call(pp, op)) return !1;
+       return !0
+     }
+ 
+     function yp(pp, op) {
+       if (pp === op) return !0;
+       const gp = Object.keys(pp),
+         Zp = Object.keys(op);
+       for (const Tp of gp) {
+         if (!Zp.includes(Tp)) return !1;
+         const gp = pp[Tp],
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L71-L72` → after: `L294-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L294-L297) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L71-L72)

```diff
-     };
-     let oT = {};
+       for (const Tp of Zp)
+         if (!gp.includes(Tp)) return !1;
+       return !0
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L75` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L300) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L75)

```diff
-       return oT[TT]
+       return null !== pp && "object" === typeof pp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L80` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L304-L308) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L80)

```diff
-       return hT.add(TT)
+       const op = [];
+       for (const [gp, Zp] of Object.entries(pp)) Array.isArray(Zp) ? Zp.forEach((pp => {
+         op.push(encodeURIComponent(gp) + "=" + encodeURIComponent(pp))
+       })) : op.push(encodeURIComponent(gp) + "=" + encodeURIComponent(Zp));
+       return op.length ? "&" + op.join("&") : ""
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L84-L109` → after: `L312-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L312-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L312-L316) · [Before (L84-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L84-L109)

```diff
-       hT.callEach(TT, "a roster listener")
-     }(0, YT.l)(rT.X, (TT => {
-       const wT = (0, xT.d)(rT.X, TT);
-       if (void 0 === wT) return;
-       const NT = wT.Zw.some((TT => {
-           let {
-             Iw: wT,
-             tw: NT
-           } = TT;
-           return null !== NT && GT.has(wT) && GT.getName(wT) !== NT
-         })),
-         {
-           added: yT,
-           removed: YT,
-           settingChanges: oT
-         } = GT.apply(wT),
- ... (10 more removed lines; see GitHub link above)
+       const op = {};
+       return pp.replace(/^\?/, "").split("&").forEach((pp => {
+         if (pp) {
+           const [gp, Zp] = pp.split("=");
+           op[decodeURIComponent(gp)] = decodeURIComponent(Zp)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L111-L123` → after: `L318-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L318-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L318-L387) · [Before (L111-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L111-L123)

```diff
-         dT.c.replaceAll(TT)
-       }(), WT({
-         kind: "roster",
-         members: hT,
-         settings: VT
-       })
-     })), (0, YT.l)(rT.K, (TT => {
-       const wT = (0, xT.d)(rT.K, TT);
-       if (void 0 !== wT) {
-         for (const {
-             MN: TT,
-             uN: NT,
-             fN: dT
+       })), op
+     }
+ 
+     function kp(pp) {
+       const op = pp.indexOf("?");
+       if (!op) return "";
+       const gp = pp.indexOf("#", op);
+       return pp.substring(op, gp > 0 ? gp : void 0)
+     }
+ 
+     function Mp(pp, op) {
+       const gp = new np(pp, op);
+       return gp.subscribe.bind(gp)
+     }
+     class np {
+       constructor(pp, op) {
+ ... (54 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L125-L132` → after: `L389-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L389-L394) · [Before (L125-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L125-L132)

```diff
-           of wT) oT[TT] = {
-           ...oT[TT],
-           [NT]: dT
-         };
-         WT({
-           kind: "cosmetics",
-           updates: wT
-         })
+         }))
+       }
+       close(pp) {
+         this.finalized || (this.finalized = !0, void 0 !== pp && (this.finalError = pp), this.task.then((() => {
+           this.observers = void 0, this.onNoObservers = void 0
+         })))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L134-L144` → after: `L396-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L396-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L396-L413) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L134-L144)

```diff
-     })), (0, YT.g)((() => {
-       GT.clear(), oT = {}, dT.c.clear(), WT({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, YT.h)((() => {
-       GT.clear(), WT({
-         kind: "reset",
-         resume: !0
-       })
-     }))
+     }
+ 
+     function Xp() {}
+     const mp = 1e3,
+       Wp = 2,
+       cp = 144e5,
+       Gp = .5;
+ 
+     function wp(pp) {
+       let op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wp;
+       const gp = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mp) * Math.pow(op, pp),
+         Zp = Math.round(Gp * gp * (Math.random() - .5) * 2);
+       return Math.min(cp, gp + Zp)
+     }
+ 
+     function Pp(pp) {
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L146-L148` → after: `L415-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L415-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L415-L434) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L146-L148)

```diff
-   54388: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       packetTapSource: () => mT
+   42838: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp.h,
+       h: () => jo,
+       l: () => Np,
+       o: () => Zo,
+       q: () => To,
+       r: () => oo,
+       t: () => ao,
+       w: () => go,
+       y: () => Oo,
+       B: () => zo,
+       D: () => Do,
+       E: () => Uo,
+       K: () => Co,
+       H: () => io,
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L150-L156` → after: `L436-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L436-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L436-L456) · [Before (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L150-L156)

```diff
-     var dT = NT(2517),
-       yT = NT(41830),
-       rT = NT(7235),
-       xT = NT(42177),
-       YT = NT(39907),
-       GT = NT(26),
-       oT = (NT(1706), NT(40458), NT(7249));
+     var Zp = gp(42845),
+       Tp = gp(42851),
+       zp = gp(42847);
+     let Op, Dp;
+     const ap = new WeakMap,
+       Bp = new WeakMap,
+       Ip = new WeakMap,
+       lp = new WeakMap,
+       bp = new WeakMap;
+     let jp = {
+       get(pp, op, gp) {
+         if (pp instanceof IDBTransaction) {
+           if ("done" === op) return Bp.get(pp);
+           if ("objectStoreNames" === op) return pp.objectStoreNames || Ip.get(pp);
+           if ("store" === op) return gp.objectStoreNames[1] ? void 0 : gp.objectStore(gp.objectStoreNames[0])
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L159-L201` → after: `L459-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L459-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L459-L470) · [Before (L159-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L159-L201)

```diff
-       const wT = TT.host(),
-         NT = [],
-         dT = [NaN, NaN, NaN];
-       let rT = Number.MAX_SAFE_INTEGER,
-         xT = !1;
-       if (null !== wT && void 0 !== wT && wT.isCoreRunning)
-         if (wT.api.readPosition(wT.api.localId, dT)) {
-           xT = wT.chunks.isLoaded(dT[0], dT[1], dT[2]);
-           const TT = wT.api.apiView;
-           rT = Math.max(Math.abs(yT.r.localVel(TT, 0, 0)), Math.abs(yT.r.localVel(TT, 0, 1)), Math.abs(yT.r.localVel(TT, 0, 2))), xT || NT.push("the player's chunk isn't stored")
-         } else NT.push("the local player hasn't spawned");
-       else NT.push("no game session");
-       const YT = TT.header();
-       let VT = !0;
-       if (TT.rendererBound()) {
-         var hT, mT;
- ... (27 more removed lines; see GitHub link above)
+       return pp !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Dp || (Dp = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(pp) ? function() {
+         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+         return pp.apply(Up(this), gp), ip(ap.get(this))
+       } : function() {
+         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+         return ip(pp.apply(Up(this), gp))
+       } : function(op) {
+         for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
+         const zp = pp.call(Up(this), op, ...Zp);
+         return Ip.set(zp, op.sort ? op.sort() : [op]), ip(zp)
+       }
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L204-L227` → after: `L473-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L473-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L473-L898) · [Before (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L204-L227)

```diff
-       const wT = () => {
-           const TT = (0, YT.k)();
-           return null !== TT && void 0 !== TT && TT.isCoreRunning ? TT : null
-         },
-         NT = [0, 0, 0];
-       return {
-         loadState: () => {
-           const NT = VT({
-               host: YT.k,
-               ...TT
-             }),
-             dT = wT(),
-             [rT, xT, GT] = NT.playerPosition;
-           let oT = 0;
-           if (dT && Number.isFinite(rT) && Number.isFinite(xT) && Number.isFinite(GT))
-             for (const [TT, wT, YT] of hT) dT.chunks.isLoaded(rT + TT * yT.A, xT + wT * yT.A, GT + YT * yT.A) || oT++;
- ... (8 more removed lines; see GitHub link above)
+       return "function" === typeof pp ? qp(pp) : (pp instanceof IDBTransaction && function(pp) {
+         if (Bp.has(pp)) return;
+         const op = new Promise(((op, gp) => {
+           const Zp = () => {
+               pp.removeEventListener("complete", Tp), pp.removeEventListener("error", zp), pp.removeEventListener("abort", zp)
+             },
+             Tp = () => {
+               op(), Zp()
+             },
+             zp = () => {
+               gp(pp.error || new DOMException("AbortError", "AbortError")), Zp()
+             };
+           pp.addEventListener("complete", Tp), pp.addEventListener("error", zp), pp.addEventListener("abort", zp)
+         }));
+         Bp.set(pp, op)
+       }(pp), op = pp, (Op || (Op = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((pp => op instanceof pp)) ? new Proxy(pp, jp) : pp);
+ ... (410 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L230-L242` → after: `L903-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L903-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L903-L1018) · [Before (L230-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L230-L242)

```diff
-         },
-         ticksRun: () => {
-           var wT, NT;
-           return null !== (wT = null === (NT = TT.header()) || void 0 === NT ? void 0 : NT.tickIndex) && void 0 !== wT ? wT : null
-         },
-         pose: () => {
-           const TT = wT();
-           if (null === TT || void 0 === TT || !TT.api.readPosition(TT.api.localId, NT)) return null;
-           const dT = TT.api.apiView;
-           return {
-             p: [NT[0], NT[1], NT[2]],
-             h: yT.r.heading(dT, 0),
-             pi: yT.r.pitch(dT, 0)
+         }
+         return {
+           heartbeats: []
+         }
+       }
+       async overwrite(pp) {
+         var op;
+         if (await this._canUseIndexedDBPromise) {
+           const gp = await this.read();
+           return Ao(this.app, {
+             lastSentHeartbeatDate: null !== (op = pp.lastSentHeartbeatDate) && void 0 !== op ? op : gp.lastSentHeartbeatDate,
+             heartbeats: pp.heartbeats
+           })
+         }
+       }
+       async add(pp) {
+ ... (100 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L244-L273` → after: `L1020-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L1020-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/325.js#L1020-L1231) · [Before (L244-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/325.js#L244-L273)

```diff
-         },
-         eye: () => {
-           const TT = wT();
-           if (!TT) return null;
-           const NT = TT.api.apiView;
-           return [yT.r.lNT(NT, 0, 0), yT.r.lNT(NT, 0, 1), yT.r.lNT(NT, 0, 2)]
-         },
-         look: TT => {
-           const NT = wT();
-           return !!NT && (NT.clientApi.turnCamera([TT[0], TT[1], TT[2]], 0), !0)
-         },
-         move: TT => {
-           var NT;
-           const dT = wT();
-           return null !== (NT = null === dT || void 0 === dT ? void 0 : dT.padMove(TT.x, TT.y, TT.speed, TT.headingOffset, TT.padBits, 0)) && void 0 !== NT && NT
-         },
- ... (14 more removed lines; see GitHub link above)
+         }
+       }
+       clearInstance() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zp;
+         this.instancesDeferred.delete(pp), this.instancesOptions.delete(pp), this.instances.delete(pp)
+       }
+       async delete() {
+         const pp = Array.from(this.instances.values());
+         await Promise.all([...pp.filter((pp => "INTERNAL" in pp)).map((pp => pp.INTERNAL.delete())), ...pp.filter((pp => "_delete" in pp)).map((pp => pp._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zp;
+         return this.instances.has(pp)
+ ... (196 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L4)

```diff
-   42240: (TT, wT, NT) => {
+   42857: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L6-L9` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L7-L18) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L6-L9)

```diff
-       AchievementsMenuBody: () => UT,
-       AchievementsTabLabel: () => DT,
-       AchievementsTabShown: () => kT,
-       default: () => uT
+       getAnalytics: () => eo,
+       getGoogleAnalyticsClientId: () => pg,
+       initializeAnalytics: () => fo,
+       isSupported: () => Ko,
+       logEvent: () => zg,
+       setAnalyticsCollectionEnabled: () => Zg,
+       setConsent: () => Og,
+       setCurrentScreen: () => No,
+       setDefaultEventParameters: () => Tg,
+       setUserId: () => og,
+       setUserProperties: () => gg,
+       settings: () => ho
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L11-L27` → after: `L20-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L20-L200) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L11-L27)

```diff
-     NT(40036);
-     var dT = NT(78),
-       yT = NT(425),
-       rT = NT(26),
-       xT = NT(1414),
-       YT = NT(1860),
-       GT = NT(42247),
-       oT = NT(42285),
-       VT = NT(42288),
-       hT = NT(42312),
-       mT = NT(42358),
-       WT = NT(42321),
-       BT = NT(42364),
-       FT = NT(40071),
-       RT = NT(42371),
-       ST = NT(1513);
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(42838),
+       Tp = gp(42851),
+       zp = gp(42847),
+       Op = gp(42845);
+     let Dp, ap;
+     const Bp = new WeakMap,
+       Ip = new WeakMap,
+       lp = new WeakMap,
+       bp = new WeakMap,
+       jp = new WeakMap;
+     let qp = {
+       get(pp, op, gp) {
+         if (pp instanceof IDBTransaction) {
+           if ("done" === op) return Ip.get(pp);
+           if ("objectStoreNames" === op) return pp.objectStoreNames || lp.get(pp);
+           if ("store" === op) return gp.objectStoreNames[1] ? void 0 : gp.objectStore(gp.objectStoreNames[0])
+ ... (165 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L30` → after: `L203-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L203-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L203-L703) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L30)

```diff
-       var TT, wT;
+       try {
+         const pp = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(pp), pp[0] = 112 + pp[0] % 16;
+         const op = function(pp) {
+           const op = (gp = pp, btoa(String.fromCharCode(...gp)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var gp;
+           return op.substr(0, 22)
+         }(pp);
+         return Pp.test(op) ? op : ""
+       } catch (pp) {
+         return ""
+       }
+     }
+ 
+     function Yp(pp) {
+       return `${pp.appName}!${pp.appId}`
+ ... (485 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L32-L47` → after: `L705-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L705-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L705-L933) · [Before (L32-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L32-L47)

```diff
-         t: NT,
-         selectedLanguage: dT
-       } = (0, xT.G)(), {
-         claimable: yT
-       } = (0, oT.f)(), YT = (0, oT.h)(), {
-         openEverythingMenuName: GT
-       } = (0, rT.i)(["openEverythingMenuName"]), VT = (0, FT.f)(YT || null === GT ? null : BT.f), hT = (0, BT.h)("loaded" === VT.status ? VT.response : null, null), mT = YT ? yT.length : null !== (TT = null === (wT = hT.snapshot) || void 0 === wT ? void 0 : wT.claimable.length) & … [truncated]
-       return (0, ST.jsxs)(ST.Fragment, {
-         children: [NT("achievements:tab"), mT > 0 && (0, ST.jsx)("span", {
-           className: "AchievementsTabCount",
-           role: "img",
-           "aria-label": NT("achievements:toClaim", {
-             count: mT.toLocaleString(WT)
-           }),
-           children: mT > AT ? `${AT.toLocaleString(WT)}+` : mT.toLocaleString(WT)
-         })]
+         appId: Zp,
+         apiKey: Tp,
+         measurementId: zp
+       } = pp.options;
+       if (!Zp) throw So.create("no-app-id");
+       if (!Tp) {
+         if (zp) return {
+           measurementId: zp,
+           appId: Zp
+         };
+         throw So.create("no-api-key")
+       }
+       const Op = op.getThrottleMetadata(Zp) || {
+           backoffCount: 0,
+           throttleEndTimeMillis: Date.now()
+         },
+ ... (213 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L50-L85` → after: `L936-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L936-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L936-L1023) · [Before (L50-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L50-L85)

```diff
-     const MT = {
-       claim: async TT => {
-         if (!GT.achievementClientState.claim(TT)) throw new Error("The claim request wasn't sent");
-         (0, FT.e)()
-       },
-       claimAll: async () => {
-         if (!GT.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, FT.e)()
-       }
-     };
- 
-     function uT() {
-       const TT = (0, oT.f)(),
-         wT = (0, oT.h)(),
-         NT = (0, WT.g)(),
-         [yT] = (0, dT.useState)(RT.g);
- ... (20 more removed lines; see GitHub link above)
+     async function Ko() {
+       if ((0, zp.M)()) return !1;
+       if (!(0, zp.j)()) return !1;
+       if (!(0, zp.V)()) return !1;
+       try {
+         return await (0, zp.ib)()
+       } catch (pp) {
+         return !1
+       }
+     }
+ 
+     function No(pp, op, gp) {
+       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
+         if (Zp && Zp.global) return pp("set", {
+           screen_name: gp
+         }), Promise.resolve();
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L87` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L1025) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L87)

```diff
-         failed: wT
+         options: gp
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L89-L102` → after: `L1027-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1027-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L1027-L1036) · [Before (L89-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L89-L102)

```diff
-       const {
-         t: NT
-       } = (0, xT.G)();
-       return (0, ST.jsx)("div", {
-         className: "AchievementsMenu",
-         children: (0, ST.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, ST.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: wT && (0, ST.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: NT("achievements:loadFailed")
-             })
-           })
+       return to(pp.getProvider("app").getImmediate(), pp.getProvider("installations-internal").getImmediate(), gp)
+     }), "PUBLIC")), (0, Zp.B)(new Op.g("analytics-internal", (function(pp) {
+       try {
+         const op = pp.getProvider(Uo).getImmediate();
+         return {
+           logEvent: (pp, gp, Zp) => zg(op, pp, gp, Zp)
+         }
+       } catch (op) {
+         throw So.create("interop-component-reg-failed", {
+           reason: op
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L104-L197` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/326.js#L1038-L1039) · [Before (L104-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/326.js#L104-L197)

```diff
-       })
-     }
- 
-     function kT(TT) {
-       let {
-         children: wT
-       } = TT;
-       const {
-         hidden: NT
-       } = (0, oT.f)(), {
-         openEverythingMenuName: xT
-       } = (0, rT.i)(["openEverythingMenuName"]), YT = !0 === NT && xT === yT.q;
-       return (0, dT.useEffect)((() => {
-         YT && rT.b.set({
-           openEverythingMenuName: yT.i.SETTINGS
-         })
- ... (78 more removed lines; see GitHub link above)
+       }
+     }), "PRIVATE")), (0, Zp.R)(Dg, ag), (0, Zp.R)(Dg, ag, "esm2017")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L34` → after: `L5-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L5-L99) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L34)

```diff
-   42255: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => rT,
-       e: () => xT,
-       g: () => yT
-     });
-     var dT = NT(40076);
- 
-     function yT(TT) {
-       const wT = new Map;
-       for (const dT of TT) {
-         var NT;
-         if (dT) wT.set(dT.currency, (null !== (NT = wT.get(dT.currency)) && void 0 !== NT ? NT : 0) + dT.amount)
-       }
-       return [...wT].map((TT => {
-         let [wT, NT] = TT;
- ... (15 more removed lines; see GitHub link above)
+     42859: (pp, op, gp) => {
+         gp.r(op), gp.d(op, {
+           ActionCodeOperation: () => bp,
+           ActionCodeURL: () => pg,
+           AuthCredential: () => Ho,
+           AuthErrorCodes: () => Up,
+           EmailAuthCredential: () => to,
+           EmailAuthProvider: () => gg,
+           FacebookAuthProvider: () => Og,
+           FactorId: () => ap,
+           GithubAuthProvider: () => ag,
+           GoogleAuthProvider: () => Dg,
+           OAuthCredential: () => fo,
+           OAuthProvider: () => zg,
+           OperationType: () => lp,
+           PhoneAuthCredential: () => No,
+ ... (79 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L36-L200` → after: `L101-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L101-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L101-L142) · [Before (L36-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L36-L200)

```diff
-         })),
-         xp: wT,
-         rewards: yT(TT.achClaims.map((TT => {
-           let {
-             achReward: wT
-           } = TT;
-           return wT && {
-             currency: wT.achCurrency,
-             amount: wT.achAmount
-           }
-         }))),
-         newLevel: dT.b ? TT.achNewLevel : null
-       }
-     }
- 
-     function xT(TT, wT) {
- ... (149 more removed lines; see GitHub link above)
+         }
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var Op = gp(42851),
+           Dp = gp(42845);
+         const ap = {
+             PHONE: "phone",
+             TOTP: "totp"
+           },
+           Bp = {
+             FACEBOOK: "facebook.com",
+             GITHUB: "github.com",
+             GOOGLE: "google.com",
+             PASSWORD: "password",
+             PHONE: "phone",
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L202-L273` → after: `L144-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L144-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L144-L254) · [Before (L202-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L202-L273)

```diff
-             key: TT,
-             unlockedAt: this.record.unlocks[TT],
-             xp: wT ? (0, yT.Y)(wT) : 0
-           }
-         }))
-       }
-       claimWithoutMeta(TT, wT) {
-         const NT = (0, dT.l)(TT);
-         return !!(NT && this.isClaimable(TT) && this.isScopeUnlockable(NT.scope)) && (this.record.claims[TT] = wT, !0)
-       }
-       getClaimSteps(TT) {
-         const wT = TT.map((TT => {
-           const wT = this.Ph.getDefinition(TT);
-           return wT ? (0, yT.Y)(wT) : 0
-         }));
-         let NT = this.getXp();
- ... (56 more removed lines; see GitHub link above)
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }
+         }
+         const qp = function() {
+             return {
+               "admin-restricted-operation": "This operation is restricted to administrators only.",
+               "argument-error": "",
+               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
+               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
+               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
+               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
+               "cordova-not-ready": "Cordova framework is not ready.",
+               "cors-unsupported": "This browser is not supported.",
+               "credential-already-in-use": "This credential is already associated with a different user account.",
+               "custom-token-mismatch": "The custom token corresponds to a different audience.",
+               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
+ ... (95 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L275-L276` → after: `L256-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L256-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L256-L363) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L275-L276)

```diff
-           claims: {
-             ...TT.claims
+           Cp = jp,
+           ip = new Zp.e("auth", "Firebase", {
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }),
+           Up = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
+ ... (92 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L278-L406` → after: `L365-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L365-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L365-L423) · [Before (L278-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L278-L406)

```diff
-           counters: {
-             ...TT.counters
-           }
-         },
-         dT = (0, YT.e)(wT, TT.releasedScopes),
-         yT = new mT(NT, wT, void 0, dT),
-         GT = {
-           ...TT.counters
-         };
-       for (const [rT, xT] of Object.entries(yT.getShownDerivedCounters())) rT !== WT && (GT[rT] = xT);
-       const oT = yT.getClaimableKeys();
-       return {
-         hasRecord: TT.hasRecord,
-         releasedScopes: TT.releasedScopes,
-         shown: dT.shown,
-         scopes: [...TT.scopes],
- ... (113 more removed lines; see GitHub link above)
+           rp = new Op.e("@firebase/auth");
+ 
+         function dp(pp) {
+           if (rp.logLevel <= Op.c.ERROR) {
+             for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
+             rp.error(`Auth (${Tp.h}): ${pp}`, ...gp)
+           }
+         }
+ 
+         function Vp(pp) {
+           for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
+           throw Fp(pp, ...gp)
+         }
+ 
+         function vp(pp) {
+           for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L408-L509` → after: `L425-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L425-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L425-L441) · [Before (L408-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L408-L509)

```diff
-           return null === TT || (null === (NT = (0, GT.l)(wT)) || void 0 === NT ? void 0 : NT.scope) === TT
-         }));
-         return wT.length > 0 && this.sendShown({
-           achKind: "claimAll",
-           achScope: TT
-         }, this.withClaimed(wT))
-       }
-       sendShown(TT, wT) {
-         const NT = this.snapshot;
-         return this.snapshot = wT, this.notify(), !!this.sender.send(TT) || (this.snapshot === wT && (this.snapshot = NT, this.notify()), !1)
-       }
-       apply(TT) {
-         switch (TT.achKind) {
-           case "snapshot":
-             return void this.applySnapshot(TT);
-           case "unlock":
- ... (86 more removed lines; see GitHub link above)
+           return "undefined" !== typeof self && (null === (pp = self.location) || void 0 === pp ? void 0 : pp.href) || ""
+         }
+ 
+         function Lp() {
+           return "http:" === kp() || "https:" === kp()
+         }
+ 
+         function kp() {
+           var pp;
+           return "undefined" !== typeof self && (null === (pp = self.location) || void 0 === pp ? void 0 : pp.protocol) || null
+         }
+         class Mp {
+           constructor(pp, op) {
+             this.shortDelay = pp, this.longDelay = op, sp(op > pp, "Short delay should be less than long delay!"), this.isMobile = (0, Zp.Z)() || (0, Zp.ab)()
+           }
+           get() {
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L511-L518` → after: `L443-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L443-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L443-L465) · [Before (L511-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L511-L518)

```diff
-         }), this.notify()
-       }
-       applyUnlock(TT) {
-         const {
-           achKey: wT
-         } = TT;
-         if (this.announced.has(wT)) return;
-         this.announced.add(wT);
+         }
+ 
+         function np(pp, op) {
+           sp(pp.emulator, "Emulator should always be set here");
+           const {
+             url: gp
+           } = pp.emulator;
+           return op ? `${gp}${op.startsWith("/")?op.slice(1):op}` : gp
+         }
+         class Xp {
+           static initialize(pp, op, gp) {
+             this.fetchImpl = pp, op && (this.headersImpl = op), gp && (this.responseImpl = gp)
+           }
+           static fetch() {
+             return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void yp("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
+           }
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L520-L521` → after: `L467-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L467-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L467-L512) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L520-L521)

```diff
-             ...this.snapshot.unlocks,
-             [wT]: TT.achUnlockedAt
+             CREDENTIAL_MISMATCH: "custom-token-mismatch",
+             MISSING_CUSTOM_TOKEN: "internal-error",
+             INVALID_IDENTIFIER: "invalid-email",
+             MISSING_CONTINUE_URI: "internal-error",
+             INVALID_PASSWORD: "wrong-password",
+             MISSING_PASSWORD: "missing-password",
+             EMAIL_EXISTS: "email-already-in-use",
+             PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
+             INVALID_IDP_RESPONSE: "invalid-credential",
+             INVALID_PENDING_TOKEN: "invalid-credential",
+             FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
+             MISSING_REQ_TYPE: "internal-error",
+             EMAIL_NOT_FOUND: "user-not-found",
+             RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
+             EXPIRED_OOB_CODE: "expired-action-code",
+             INVALID_OOB_CODE: "invalid-action-code",
+ ... (30 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L523-L528` → after: `L514-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L514-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L514-L591) · [Before (L523-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L523-L528)

```diff
-           dT = (0, oT.e)(this.Ph, wT, this.snapshot.showcase),
-           yT = this.withCreatorGameFirst(wT, TT.achUnlockedAt),
-           rT = TT.achWith,
-           xT = null === rT ? this.snapshot.companions : {
-             ...this.snapshot.companions,
-             [wT]: rT
+           Wp = new Mp(3e4, 6e4);
+ 
+         function cp(pp, op) {
+           return pp.tenantId && !op.tenantId ? Object.assign(Object.assign({}, op), {
+             tenantId: pp.tenantId
+           }) : op
+         }
+         async function Gp(pp, op, gp, Tp) {
+           return wp(pp, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
+             let zp = {},
+               Op = {};
+             Tp && ("GET" === op ? Op = Tp : zp = {
+               body: JSON.stringify(Tp)
+             });
+             const Dp = (0, Zp.eb)(Object.assign({
+                 key: pp.config.apiKey
+ ... (62 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L530-L628` → after: `L593-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L593-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L593-L643) · [Before (L530-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L530-L628)

```diff
-         this.snapshot = this.buildSnapshot({
-           ...this.snapshot,
-           hasRecord: !0,
-           unlocks: NT,
-           showcase: dT,
-           creatorGames: yT,
-           companions: xT
-         }), this.notify(), this.unlocks.emit({
-           key: wT,
-           unlockedAt: TT.achUnlockedAt,
-           companion: rT
-         })
-       }
-       markClaimed(TT) {
-         const wT = this.withClaimed(TT);
-         wT !== this.snapshot && (this.snapshot = wT, this.notify())
- ... (83 more removed lines; see GitHub link above)
+           gp.email && (Zp.email = gp.email), gp.phoneNumber && (Zp.phoneNumber = gp.phoneNumber);
+           const Tp = vp(pp, op, Zp);
+           return Tp.customData._tokenResponse = gp, Tp
+         }
+ 
+         function Qp(pp) {
+           if (pp) try {
+             const op = new Date(Number(pp));
+             if (!isNaN(op.getTime())) return op.toUTCString()
+           } catch (op) {}
+         }
+ 
+         function Ep(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return (0, Zp.G)(pp).getIdToken(op)
+         }
+ ... (35 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L630` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L645) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L630)

```diff
-             this.flush()
+             return await op
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L632-L708` → after: `L647-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L647-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L647-L710) · [Before (L632-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L632-L708)

```diff
-             this.dropQueued(), console.warn("Dropped achievement requests", TT)
-           }
-         }), this.sentAtMs[0] + 1e4 - TT))
-       }
-     })
-   },
-   42268: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => VT,
-       h: () => GT,
-       j: () => oT
-     });
-     var dT = NT(40051),
-       yT = NT(4262),
-       rT = NT(4253),
-       xT = NT(4260);
- ... (61 more removed lines; see GitHub link above)
+             throw gp instanceof Zp.h && function(pp) {
+               let {
+                 code: op
+               } = pp;
+               return "auth/user-disabled" === op || "auth/user-token-expired" === op
+             }(gp) && pp.auth.currentUser === pp && await pp.auth.signOut(), gp
+           }
+         }
+         class Kp {
+           constructor(pp) {
+             this.user = pp, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
+           }
+           _start() {
+             this.isRunning || (this.isRunning = !0, this.schedule())
+           }
+           _stop() {
+ ... (48 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L710-L737` → after: `L712-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L712-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L712-L750) · [Before (L710-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L710-L737)

```diff
-           const NT = null === (wT = (0, rT.l)(TT)) || void 0 === wT ? void 0 : wT.scope;
-           return void 0 !== NT && ((0, rT.h)(NT) || null !== this.shown.getDefinition(TT))
-         }, this.isCounterShown = TT => {
-           const wT = (0, rT.l)(TT);
-           if (!wT) return !1;
-           if ((0, rT.h)(wT.scope)) return !0;
-           const NT = this.shown.getAchievementSet(wT.scope);
-           return null !== NT && Object.hasOwn(NT.counters, wT.name)
-         };
-         const NT = TT.sets.filter((NT => NT !== TT.globalSet && (0, yT.j)(wT, NT.scope))).map(hT),
-           dT = function(TT, wT) {
-             const NT = wT.reduce(((TT, wT) => TT + GT(wT).length), 0),
-               dT = wT.filter((TT => GT(TT).length > 0)).length,
-               yT = [...VT(TT, "achievements_unlocked", NT), ...VT(TT, "games_mastered", dT)],
-               rT = GT(TT).flatMap((wT => {
-                 const NT = TT.achievements[wT].progress;
- ... (12 more removed lines; see GitHub link above)
+           const gp = pp.auth,
+             Zp = await pp.getIdToken(),
+             Tp = await fp(pp, async function(pp, op) {
+               return Gp(pp, "POST", "/v1/accounts:lookup", op)
+             }(gp, {
+               idToken: Zp
+             }));
+           Ap(null === Tp || void 0 === Tp ? void 0 : Tp.users.length, gp, "internal-error");
+           const Op = Tp.users[0];
+           pp._notifyReloadListener(Op);
+           const Dp = (null === (op = Op.providerUserInfo) || void 0 === op ? void 0 : op.length) ? Op.providerUserInfo.map((pp => {
+             var {
+               providerId: op
+             } = pp, gp = zp(pp, ["providerId"]);
+             return {
+               providerId: op,
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L739` → after: `L752-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L752-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L752-L828) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L739)

```diff
-             for (const YT of yT) delete WT[YT];
+           Object.assign(pp, qp)
+         }
+         async function oo(pp) {
+           const op = (0, Zp.G)(pp);
+           await po(op), await op.auth._persistUserIfCurrent(op), op.auth._notifyListenersIfCurrent(op)
+         }
+         class go {
+           constructor() {
+             this.refreshToken = null, this.accessToken = null, this.expirationTime = null
+           }
+           get isExpired() {
+             return !this.expirationTime || Date.now() > this.expirationTime - 3e4
+           }
+           updateFromServerResponse(pp) {
+             Ap(pp.idToken, "internal-error"), Ap("undefined" !== typeof pp.idToken, "internal-error"), Ap("undefined" !== typeof pp.refreshToken, "internal-error");
+             const op = "expiresIn" in pp && "undefined" !== typeof pp.expiresIn ? Number(pp.expiresIn) : function(pp) {
+ ... (61 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L741-L742` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L830-L832) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L741-L742)

```diff
-               ...TT,
-               achievements: WT
+               refreshToken: this.refreshToken,
+               accessToken: this.accessToken,
+               expirationTime: this.expirationTime
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L744-L794` → after: `L834-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L834-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/327.js#L834-L4026) · [Before (L744-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/327.js#L744-L794)

```diff
-           }(hT(TT.globalSet), NT),
-           mT = [dT, ...NT],
-           WT = mT.length === TT.sets.length && mT.every((wT => TT.sets.includes(wT)));
-         this.shown = WT ? TT : new xT.d(mT), this.scopes = mT.map((TT => {
-           let {
-             scope: wT
-           } = TT;
-           return wT
-         }))
-       }
-     }
-     const WT = new WeakMap,
-       BT = 16;
- 
-     function FT(TT, wT) {
-       const NT = "all" === wT ? "*" : [...wT].sort().join(",");
- ... (35 more removed lines; see GitHub link above)
+           }
+           _assign(pp) {
+             this.accessToken = pp.accessToken, this.refreshToken = pp.refreshToken, this.expirationTime = pp.expirationTime
+           }
+           _clone() {
+             return Object.assign(new go, this.toJSON())
+           }
+           _performRefresh() {
+             return yp("not implemented")
+           }
+         }
+ 
+         function Zo(pp, op) {
+           Ap("string" === typeof pp || "undefined" === typeof pp, "internal-error", {
+             appName: op
+           })
+ ... (3177 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L6)

```diff
-   42288: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => Uw
+   42866: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       VenatusHashedEmailId: () => lp,
+       hashEmailForVenatus: () => Ip,
+       normaliseEmailForVenatus: () => Bp,
+       startVenatusHashedEmailId: () => bp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L601` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L11-L16) · [Before (L8-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L601)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(40062),
-       YT = NT(1414),
-       GT = NT(1763),
-       oT = NT(6542),
-       VT = NT(42297),
-       hT = NT(433),
-       mT = NT(40041),
-       WT = NT(40056),
-       BT = NT(1513);
-     const FT = (0, dT.memo)((function(TT) {
-       let {
-         badge: wT,
-         rarities: NT,
- ... (578 more removed lines; see GitHub link above)
+     var Zp = gp(1135),
+       Tp = gp(1235),
+       zp = gp(1803),
+       Op = gp(5979),
+       Dp = gp(20),
+       ap = gp(1446);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L604-L719` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L19-L21) · [Before (L604-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L604-L719)

```diff
-       let {
-         direction: wT,
-         onClick: NT
-       } = TT;
-       const {
-         t: dT
-       } = (0, YT.G)();
-       return (0, BT.jsx)("button", {
-         type: "button",
-         className: rT()("AchievementSetPickerArrow", wT < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": dT(wT < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: TT => {
-           NT(wT, TT.currentTarget)
-         },
-         children: (0, BT.jsx)(GT.d, {
- ... (100 more removed lines; see GitHub link above)
+       const op = pp.trim().toLowerCase(),
+         gp = op.lastIndexOf("@");
+       return "gmail.com" !== op.slice(gp + 1) ? op : `${op.slice(0,gp).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1687-L1738` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L24-L25) · [Before (L1687-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L1687-L1738)

```diff
-       const wT = await rT.userContextManager.getCurrentUserContext(),
-         NT = [];
-       try {
-         for (let rT = 0; rT < TT.length; rT += dT) {
-           const YT = {
-               achKeys: TT.slice(rT, rT + dT)
-             },
-             GT = await yT.e.makeSocialApiRequest("/social/claim-achievements", wT, YT, {
-               retries: 0
-             });
-           if (NT.push(...GT.achClaimed), GT.achPass) {
-             const {
-               achPassSeasonId: TT,
-               achPassXp: NT,
-               achPassGainedXp: dT
-             } = GT.achPass;
- ... (36 more removed lines; see GitHub link above)
+       const op = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Bp(pp)));
+       return (0, Op.d)(new Uint8Array(op))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1740-L1751` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L27-L29) · [Before (L1740-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L1740-L1751)

```diff
-     async function hT(TT) {
-       oT(YT + 1);
-       try {
-         const wT = {
-             achKeys: [...TT]
-           },
-           NT = await yT.e.makeSocialApiRequest("/social/set-achievement-showcase", await rT.userContextManager.getCurrentUserContext(), wT, {
-             retries: 0
-           });
-         return (0, xT.e)(), NT.achShowcase
-       } finally {
-         oT(YT - 1)
+     class lp {
+       constructor(pp, op, gp) {
+         this.firebaseSdk = pp, this.setHashedEmail = op, this.clearHashedEmail = gp, this.sentHash = null, this.latestUpdate = 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1753-L1766` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L31-L35) · [Before (L1753-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L1753-L1766)

```diff
-     }
-   },
-   42356: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT,
-       h: () => rT
-     });
-     var dT = NT(4253);
- 
-     function yT(TT, wT) {
-       let NT = 0;
-       for (const rT in TT.unlocks) {
-         var yT;
-         (null === (yT = (0, dT.l)(rT)) || void 0 === yT ? void 0 : yT.scope) === wT && NT++
+       async onLogin(pp) {
+         const op = ++this.latestUpdate,
+           gp = (0, Zp.e)(Tp.n, pp) ? await this.emailOf(pp) : null,
+           zp = null === gp ? null : await Ip(gp);
+         op === this.latestUpdate && zp !== this.sentHash && (this.sentHash = zp, null === zp ? this.clearHashedEmail() : this.setHashedEmail(zp))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1768-L1803` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L37-L40) · [Before (L1768-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L1768-L1803)

```diff
-       return NT
-     }
- 
-     function rT(TT) {
-       const {
-         creatorSet: wT
-       } = TT, NT = [];
-       if (wT) {
-         const {
-           scope: rT,
-           name: xT
-         } = wT.game, YT = wT.achievements.map((wT => {
-           const NT = (0, dT.f)(rT, wT.id),
-             yT = Object.hasOwn(TT.unlocks, NT) ? TT.unlocks[NT] : null,
-             xT = Object.hasOwn(TT.counters, NT) ? TT.counters[NT] : 0;
-           return {
- ... (20 more removed lines; see GitHub link above)
+       async emailOf(pp) {
+         var op, gp;
+         const Zp = null !== (op = await (null === (gp = await this.firebaseSdk()) || void 0 === gp ? void 0 : gp.getCurrentUserEmail(pp))) && void 0 !== op ? op : null;
+         return null === Zp && console.warn(`AD: The ${pp} login has no email to hash for Venatus`), Zp
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1838-L1979` → after: `L45-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L45-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L45-L57) · [Before (L1838-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L1838-L1979)

```diff
-       const {
-         userContext: TT,
-         isUserContextUpdating: wT
-       } = (0, rT.b)(), [NT, GT] = (0, dT.useState)(null);
-       return (0, dT.useEffect)((() => {
-         if (wT) return;
-         let NT = !0;
-         return GT(null),
-           function(TT, wT) {
-             var NT;
-             if ((null === (NT = YT) || void 0 === NT ? void 0 : NT.userContext) === TT && wT - YT.requestedAtMs < xT) return YT.response;
-             const dT = yT.e.makeSocialApiRequest("/social/get-friends-achievements", TT, {}),
-               rT = {
-                 userContext: TT,
-                 response: dT,
-                 requestedAtMs: wT
- ... (126 more removed lines; see GitHub link above)
+       const pp = new lp((() => zp.bloxdSdkManager.firebase()), (pp => {
+           window.__VM.push(((op, gp) => {
+             gp.Instances.userIdentityManager.setUserHashedUserEmail(pp), console.log("AD: Gave Venatus the hashed email ID", pp)
+           }))
+         }), (() => {
+           window.__VM.push(((pp, op) => {
+             op.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         op = op => {
+           pp.onLogin(op.type).catch((pp => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", pp)
+           }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1981-L1988` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/328.js#L59-L60) · [Before (L1981-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/328.js#L1981-L1988)

```diff
-         claims: {
-           claim: hT,
-           claimAll: () => {
-             var TT;
-             return hT(null !== (TT = null === oT || void 0 === oT ? void 0 : oT.claimable) && void 0 !== TT ? TT : [])
-           }
-         }
-       }
+         gp = ap.userContextManager.peekCurrentUserContext();
+       null !== gp && op(gp), Dp.e.subscribe("userContextUpdated", op)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L6` → after: `L4-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L143) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L6)

```diff
-   42373: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       BloxdInformation: () => WT
+   42882: (pp, op, gp) => {
+     gp.d(op, {
+       $b: () => Uo,
+       $d: () => DZ,
+       $e: () => sg,
+       A: () => Qp,
+       Ab: () => ao,
+       Ad: () => ro,
+       Be: () => cg,
+       C: () => eo,
+       Cf: () => Kg,
+       D: () => bp,
+       Db: () => Tp,
+       Dc: () => To,
+       Dd: () => to,
+       Eb: () => Up,
+ ... (124 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L122` → after: `L145-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L145-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/329.js#L145-L800) · [Before (L8-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L122)

```diff
-     var dT = NT(1414),
-       yT = NT(78),
-       rT = NT(120),
-       xT = NT(1828),
-       YT = NT(792),
-       GT = NT(1763),
-       oT = NT(1513);
-     const VT = (0, yT.lazy)((() => Promise.all([NT.e(163), NT.e(695)]).then((() => NT(8944))))),
-       hT = (0, yT.lazy)((() => NT.e(166).then((() => NT(8963)))));
- 
-     function mT() {
-       return (0, oT.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, oT.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
- ... (99 more removed lines; see GitHub link above)
+     const Zp = -2147483648,
+       Tp = 12,
+       zp = 12,
+       Op = 4095,
+       Dp = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       ap = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (640 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L124-L151` → after: `L802-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L802-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/329.js#L802-L1409) · [Before (L124-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/329.js#L124-L151)

```diff
-       return (0, oT.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, oT.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(WT).map((dT => (0, oT.jsx)(xT.W, {
-             active: wT === dT,
-             onClick: () => {
-               NT(dT)
-             },
-             children: TT(WT[dT].title)
-           }, dT))), rT.featureFlags.usePartnerLinks && (0, oT.jsx)(oT.Fragment, {
-             children: (0, oT.jsxs)(xT.W, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
-               children: [(0, oT.jsx)(GT.d, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function lg(pp, op, gp, Zp, Tp) {
+       var zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap, yp, sp, Jp, Lp;
+       switch (pp) {
+         case 32:
+           return 4 === Zp && (null === (zp = Tp.tickEnd) || void 0 === zp || zp.call(Tp, Vo.Ll(op, gp)), !0);
+         case 33:
+           return 12 === Zp && (null === (Op = Tp.entitySpawned) || void 0 === Op || Op.call(Tp, vo.serverId(op, gp), vo.index(op, gp), vo.kind(op, gp)), !0);
+         case 34:
+           return 12 === Zp && (null === (Dp = Tp.entityDespawned) || void 0 === Dp || Dp.call(Tp, vo.serverId(op, gp), vo.index(op, gp), vo.kind(op, gp)), !0);
+         case 39:
+           return !(Zp < 20) && (null === (ap = Tp.changeBlockFail) || void 0 === ap || ap.call(Tp, So.pos(op, gp, 0), So.pos(op, gp, 1), So.pos(op, gp, 2), So.actual(op, gp), So.dataLen(op, gp), gp + 20, Zp - 20), !0);
+         case 46:
+           return 0 === Zp && (null === (Bp = Tp.changeBlockFailEnd) || void 0 === Bp || Bp.call(Tp), !0);
+         case 48:
+           return 20 === Zp && (null === (Ip = Tp.inventoryEvent) || void 0 === Ip || Ip.call(Tp, Ro.what(op, gp), Ro.value(op, gp), Ro.pos(op, gp, 0), Ro.pos(op, gp, 1), Ro.pos(op, gp, 2), Ro.block(op, gp)), !0);
+ ... (592 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L7)

```diff
-   42379: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       blankPhotoCode: () => GT,
-       reportBlankPhoto: () => oT
+   42921: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => ap,
+       f: () => Dp,
+       i: () => Op
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L9-L24` → after: `L10-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L10-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/330.js#L10-L1121) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/330.js#L9-L24)

```diff
-     var dT = NT(2279),
-       yT = NT(1553),
-       rT = NT(120),
-       xT = NT(949),
-       YT = NT(6385);
- 
-     function GT(TT, wT, NT, dT, yT) {
-       return `${TT}-${wT}-${null===NT?"noloss":NT>=dT?"loss_photo":`loss_${(0,YT.j)(dT-NT)}`}-${yT}`
-     }
- 
-     function oT(TT, wT, NT, YT) {
-       var oT, VT;
-       const hT = (0, rT.getOperatingSystem)(),
-         mT = "ios" === hT ? `ios_${(0,xT.b)()}` : hT,
-         WT = GT(null !== (oT = null === (VT = (0, yT.$)().gameRender()) || void 0 === VT ? void 0 : VT.renderer) && void 0 !== oT ? oT : "unknown", mT, YT, NT, wT);
-       (0, dT.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${TT} times on ${(0,rT.getBrowserName)()}, then ${wT}`), WT)
+     var Zp = gp(42929),
+       Tp = gp(7417),
+       zp = gp(42932);
+ 
+     function Op(pp) {
+       return pp.payloadKind === Tp.Cc.Msgpack ? (0, Zp.e)(pp.payload) : void 0
+     }
+ 
+     function Dp(pp, op) {
+       if (op.payloadKind === Tp.Cc.Bytes || op.payloadKind === Tp.Cc.MsgpackBin) return (0, zp.c)(pp, op.payload)
+     }
+ 
+     function ap(pp) {
+       return null !== pp && "object" === typeof pp
+     }
+   },
+ ... (1096 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L6)

```diff
-   42390: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       LobbyManageView: () => Mw
+   43097: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Tp,
+       f: () => zp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L8-L14` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L9) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L14)

```diff
-     var dT = NT(78),
-       yT = NT(1860),
-       rT = NT(40763),
-       xT = NT(4097),
-       YT = NT(4100),
-       GT = NT(4081),
-       oT = NT(40305);
+     let Zp = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L17-L748` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L12) · [Before (L17-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L17-L748)

```diff
-       const [TT, wT] = (0, dT.useState)(new Map);
-       return {
-         get: wT => TT.get(wT),
-         hold: (0, dT.useCallback)(((TT, NT, dT) => {
-           wT((wT => new Map(wT).set(TT, NT))), dT.then((() => {
-             wT((wT => {
-               const NT = new Map(wT);
-               return NT.delete(TT), NT
-             }))
-           }))
-         }), [])
-       }
-     }
-     var hT = NT(1318),
-       mT = NT.n(hT),
-       WT = NT(1414),
- ... (716 more removed lines; see GitHub link above)
+       Zp = performance.now()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L751-L983` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L15-L16) · [Before (L751-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L751-L983)

```diff
-     function ww(TT) {
-       let {
-         manage: wT
-       } = TT;
-       const {
-         lobbyName: NT,
-         shownLobbyName: dT
-       } = (0, DT.m)("connectedGame");
-       return wT.state.you.canSetVisibility && null !== NT ? (0, ET.jsx)(dw, {
-         manage: wT,
-         lobbyName: NT,
-         worldCode: null !== dT && void 0 !== dT ? dT : NT
-       }, NT) : (0, ET.jsx)(yw, {
-         manage: wT,
-         lobbyName: null !== NT && void 0 !== NT ? NT : ""
-       })
- ... (217 more removed lines; see GitHub link above)
+     function zp(pp, op) {
+       return op - Zp <= pp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L985-L1149` → after: `L18-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L18-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L18-L53) · [Before (L985-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L985-L1149)

```diff
-     var rw = NT(9088),
-       xw = NT(1734);
-     const Yw = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const Gw = (0, dT.memo)((function(TT) {
-       var wT;
-       let {
-         rule: NT,
-         value: dT,
-         status: yT,
-         pending: rT,
-         hiddenNames: xT,
-         J_: YT,
-         onAction: GT
-       } = TT;
-       const {
-         t: oT
- ... (149 more removed lines; see GitHub link above)
+   },
+   43077: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Zp
+     });
+     const Zp = {
+       stop: () => Zp,
+       fade: () => Zp,
+       rate: () => Zp,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => Zp,
+       setPannerAttr: () => Zp,
+       setPosition: () => Zp,
+       setMuffle: () => Zp
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1160-L1177` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L57-L71) · [Before (L1160-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1160-L1177)

```diff
-       return Vw.map((NT => {
-         let {
-           group: dT,
-           title: yT
-         } = NT;
-         const rT = TT.filter((TT => TT.group === dT && void 0 === TT.parent)).map((NT => {
-           const dT = !0 === wT(NT) ? TT.filter((TT => TT.parent === NT.key)) : [];
-           return {
-             rule: NT,
-             children: dT
-           }
-         }));
-         return {
-           group: dT,
-           title: yT,
-           items: rT
- ... (2 more removed lines; see GitHub link above)
+       if (Op) return !1;
+       switch (pp) {
+         case Zp.M.MouseDown:
+         case Zp.M.MouseUp:
+         case Zp.M.TouchStart:
+         case Zp.M.TouchEnd:
+         case Zp.M.TouchCancel:
+         case Zp.M.TouchButton:
+           return !0;
+         case Zp.M.KeyDown:
+         case Zp.M.KeyUp:
+           return 0 === (op & Tp.d.Repeat) && !(0, zp.g)(document.activeElement);
+         default:
+           return !1
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1181-L1192` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L75-L77) · [Before (L1181-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1181-L1192)

```diff
-       return TT.flatMap((TT => {
-         let {
-           items: wT
-         } = TT;
-         return wT.flatMap((TT => {
-           let {
-             rule: wT,
-             children: NT
-           } = TT;
-           return [wT, ...NT]
-         }))
-       }))
+       Dp || (Dp = !0, queueMicrotask((() => {
+         Dp = !1, pp()
+       })))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1196-L1275` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L95) · [Before (L1196-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1196-L1275)

```diff
-       let {
-         manage: wT,
-         rowsShown: NT
-       } = TT;
-       const {
-         t: rT
-       } = (0, WT.G)(), xT = (0, DT.m)("hiddenPlayerNames"), {
-         rules: YT
-       } = wT.state, GT = VT(), oT = TT => {
-         const wT = GT.get(TT.key);
-         return void 0 === wT ? TT.value : wT
-       }, hT = hw(YT, oT), [mT] = (0, dT.useState)((() => mw(hT).map((TT => TT.key)))), BT = NT === 1 / 0 ? null : new Set(mT.slice(0, NT)), FT = TT => null === BT || BT.has(TT.key), {
-         hold: ST
-       } = GT, AT = (0, dT.useCallback)(((TT, NT) => {
-         (0, yT.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (64 more removed lines; see GitHub link above)
+       Zp = pp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1324-L1337` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L99) · [Before (L1324-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1324-L1337)

```diff
-       let {
-         page: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, WT.G)(), dT = Bw[wT];
-       return (0, ET.jsxs)(ET.Fragment, {
-         children: [(0, ET.jsx)(BT.d, {
-           name: dT.icon
-         }), " ", (0, ET.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: NT(dT.title)
-         })]
-       })
+       Zp === pp && (Zp = null)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1340` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L102) · [Before (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1340)

```diff
-     function Aw(TT) {
+     function Op() {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1342-L1493` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L104) · [Before (L1342-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1342-L1493)

```diff
-       const {
-         t: NT
-       } = (0, WT.G)(), {
-         pages: rT,
-         landing: xT
-       } = TT, GT = (0, dT.useRef)(null), oT = (0, dT.useRef)(null), VT = (0, dT.useRef)(null), hT = (0, dT.useRef)(new Map), [BT, FT] = (0, dT.useState)(null), DT = (0, dT.useRef)(BT), MT = (0, dT.useRef)(0), [uT, fT] = (0, dT.useState)(rT[0]), kT = null !== BT && void 0 !== BT ? … [truncated]
-         const wT = mw(hw(TT.manage.state.rules, (TT => TT.value)));
-         return Math.max(1, Math.ceil(wT.length / Fw))
-       })), bT = UT.flatMap((TT => "rules" === TT ? Array(lT).fill(TT) : [TT])), gT = function(TT, wT) {
-         const [NT, yT] = (0, dT.useState)(TT), rT = NT >= wT;
-         return rT && NT !== 1 / 0 && yT(1 / 0), (0, dT.useLayoutEffect)((() => {
-           if (rT) return;
-           let TT = !0;
-           return (0, AT.h)().then((() => {
-             TT && yT((TT => TT + 1))
-           })), () => {
- ... (136 more removed lines; see GitHub link above)
+       null === (pp = Zp) || void 0 === pp || pp()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1495-L1500` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L106-L110) · [Before (L1495-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1495-L1500)

```diff
- 
-     function Dw(TT) {
-       return void 0 === (null === TT || void 0 === TT ? void 0 : TT.page) ? null : {
-         page: TT.page,
-         seq: TT.seq
-       }
+   },
+   43080: (pp, op, gp) => {
+     function Zp(pp, op) {
+       if (!Object.prototype.hasOwnProperty.call(pp, op)) throw new TypeError("attempted to use private field on non-instance");
+       return pp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1504-L1557` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/331.js#L123) · [Before (L1504-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/331.js#L1504-L1557)

```diff
-       let {
-         leaderboard: wT
-       } = TT;
-       const NT = function() {
-           const TT = (0, GT.l)("lobbyManage"),
-             [wT, NT] = (0, dT.useReducer)((TT => TT + 1), 0),
-             [yT] = (0, dT.useState)((() => new oT.e(NT)));
-           return (0, dT.useEffect)((() => {
-             const TT = yT.nextDeadline();
-             if (null === TT) return;
-             const wT = setTimeout((() => {
-               yT.expire(Date.now()), NT()
-             }), Math.max(0, TT - Date.now()));
-             return () => {
-               clearTimeout(wT)
-             }
- ... (38 more removed lines; see GitHub link above)
+       return "__private_" + Zp++ + "_" + pp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L182` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/332.js#L4) · [Before (L4-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L182)

```diff
-   43190: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => hT,
-       h: () => dT,
-       k: () => oT,
-       m: () => yT,
-       n: () => xT,
-       q: () => YT,
-       s: () => GT
-     });
-     const dT = 1.001,
-       yT = .501,
-       rT = .025,
-       xT = .75,
-       YT = .375,
-       GT = 1 - (1 - xT) / (1 - YT);
- ... (163 more removed lines; see GitHub link above)
+   43219: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L185` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/332.js#L7-L8) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/332.js#L185)

```diff
-       e: () => zT
+       h: () => ap,
+       k: () => Ip
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L187-L188` → after: `L10-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L10-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/332.js#L10-L192) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/332.js#L187-L188)

```diff
-     var dT = NT(12068),
-       yT = NT(12091);
+     var Zp = gp(2616),
+       Tp = gp(1670),
+       zp = gp(42912),
+       Op = gp(42921),
+       Dp = gp(42936);
+     const ap = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(pp) {
+         const op = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const Zp of pp.Vp) {
+ ... (167 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L195-L221` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/332.js#L198) · [Before (L195-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/332.js#L195-L221)

```diff
-       [0, -1, 0]
-     ];
-     var xT = NT(12108),
-       YT = NT(43061),
-       GT = NT(12105);
-     const oT = {
-       1: [0, -1],
-       2: [-1, 0],
-       3: [0, 1],
-       4: [1, 0]
-     };
- 
-     function VT(TT) {
-       let [wT, NT] = TT;
-       return [-NT, wT]
-     }
- ... (11 more removed lines; see GitHub link above)
+       [0, -1, 0],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L225-L392` → after: `L202-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L202-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/332.js#L202-L255) · [Before (L225-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/332.js#L225-L392)

```diff
-     var BT = NT(12143);
- 
-     function FT(TT, wT, NT, dT, yT) {
-       return wT < BT.p || wT >= BT.p + BT.q || Math.floor(TT / BT.y) === Math.floor(dT / BT.y) && Math.floor(NT / BT.y) === Math.floor(yT / BT.y)
-     }
-     const RT = "Splitter",
-       ST = "Sorting Gate",
-       AT = new Set(BT.N),
-       DT = new Set([...BT.N, "Belt Loader", "Fast Loader", ST]),
-       MT = new Set(BT.u),
-       uT = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 0, 1],
-         [0, 0, -1],
-         [0, 1, 0],
- ... (152 more removed lines; see GitHub link above)
+ 
+     function bp(pp) {
+       const op = () => {
+           const pp = (0, Dp.h)();
+           return null !== pp && void 0 !== pp && pp.isCoreRunning ? pp : null
+         },
+         gp = [0, 0, 0];
+       return {
+         loadState: () => {
+           const gp = Ip({
+               host: Dp.h,
+               ...pp
+             }),
+             Zp = op(),
+             [zp, Op, ap] = gp.playerPosition;
+           let Bp = 0;
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L394-L581` → after: `L257-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L257-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/332.js#L257-L272) · [Before (L394-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/332.js#L394-L581)

```diff
-           let [hT, mT, WT] = yT;
-           const BT = null === (GT = dT.i[TT(wT + hT, NT + mT, rT + WT)]) || void 0 === GT ? void 0 : GT.meta;
-           (null === BT || void 0 === BT ? void 0 : BT.rootId) === YT && BT.rot === oT && (VT |= 1 << xT)
-         })), (0, dT.j)((0, yT.i)(GT, oT, VT))
-       }
-     }, ...xT.d.map((TT => new YT.b(TT))), new class {
-       constructor() {
-         this.reshapeOffsets = uT
-       }
-       handles(TT) {
-         const wT = fT(TT);
-         return AT.has(wT) || wT === BT.i
-       }
-       affects(TT) {
-         const wT = fT(TT);
-         return DT.has(wT) || MT.has(wT) || wT === RT || wT === BT.i || void 0 !== BT.c[wT]
- ... (172 more removed lines; see GitHub link above)
+           const Zp = op();
+           return null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.padMove(pp.x, pp.y, pp.speed, pp.headingOffset, pp.padBits, 0)) && void 0 !== gp && gp
+         },
+         blockAt: (pp, gp, Zp) => {
+           const Tp = op();
+           return Tp ? Tp.chunks.SO(pp, gp, Zp) : null
+         },
+         roomPlayers: () => Op.h.ids().length,
+         otherPlayerNames: () => {
+           var pp;
+           const gp = null === (pp = op()) || void 0 === pp ? void 0 : pp.api.localId;
+           return Op.h.ids().filter((pp => +pp !== gp)).map((pp => Op.h.getName(pp))).filter((pp => !!pp))
+         },
+         clientOption: pp => Zp.d.values[pp],
+         onTicks: pp => (0, zp.D)((op => {
+           op > 0 && pp()
```
