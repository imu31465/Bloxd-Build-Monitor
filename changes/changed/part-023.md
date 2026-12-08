# Changed — Bundle Modifications Report (Part 023 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `23 / 85` (**243** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 49. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1301-L1305` → after: `L1547-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1547-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1547-L1559) · [Before (L1301-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1301-L1305)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
-       }
-       size() {
-         return this._entries.length
+       onAfterRender(PP, JP) {
+         var RP;
+         const AP = performance.now(),
+           fP = 0 === this.lastMs ? 0 : Math.min(AP - this.lastMs, 250) / 1e3;
+         this.lastMs = AP;
+         const sP = this.perS();
+         if (sP <= 0 || !PP.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + sP * fP, sP / 4);
+         const SP = Math.floor(this.budget);
+         if (SP < 1) return;
+         this.budget -= SP, this.at[0] = JP[0], this.at[1] = JP[1] + 10, this.at[2] = JP[2];
+         const GP = null !== (RP = this.system) && void 0 !== RP ? RP : this.create(PP);
+         GP.moveTo(this.at, vJ), GP.emit(SP)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1307-L1311` → after: `L1561-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1561-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1561-L1600) · [Before (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1307-L1311)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const bb = this._entries.shift();
-           bb && (this._totalBytes -= bb.bytes)
-         }
+       dispose() {
+         var PP;
+         null === (PP = this.system) || void 0 === PP || PP.dispose(), this.system = null
+       }
+       perS() {
+         const PP = this.store.round.wire;
+         return "round" !== PP[0] ? 0 : "blizzard" === PP[5] || "suddenDeath" === PP[5] ? this.tier.heavy : this.tier.light
+       }
+       create(PP) {
+         return this.system = PP.createParticles({
+           texture: "square_particle",
+           capacity: Math.ceil(this.tier.heavy * yJ[1]),
+           minLifeTime: yJ[0] / pJ,
+           maxLifeTime: yJ[1] / pJ,
+           minEmitPower: 2 * pJ,
+           maxEmitPower: 2 * pJ * 1.3,
+ ... (24 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1320-L1325` → after: `L1603-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1603-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1603-L1605) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1320-L1325)

```diff
-     const wH = bb => {
-       if ("string" != typeof bb) return bb;
-       try {
-         return JSON.parse(bb)
-       } catch (Vb) {
-         return bb
+     class ZJ {
+       constructor(PP) {
+         this.api = PP, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1327-L1393` → after: `L1607-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1607-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1607-L1612) · [Before (L1327-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1327-L1393)

```diff
-     };
- 
-     function XH(bb) {
-       return "string" == typeof bb || bb
-     }
- 
-     function GH(bb) {
-       return "string" == typeof bb ? bb : void 0
-     }
-     const TH = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       kH = "NativeGzipValidationError",
-       iH = bb => bb.length >= 2 && 31 === bb[0] && 139 === bb[1],
-       aH = (bb, Lb) => bb === mQ.GZipJS || Lb === mQ.GZipJS || "gzip" === Lb,
-       lH = bb => !(!bb || "object" != typeof bb) && "NotReadableError" === ("name" in bb ? String(bb.name) : "");
-     let NH;
-     const sH = bb => {
- ... (51 more removed lines; see GitHub link above)
+       add(PP, JP, RP) {
+         const AP = document.createElement("div");
+         AP.className = RP ? "FortsSplat Froze" : "FortsSplat", AP.hidden = !0;
+         for (let fP = 0; fP < 8; fP++) {
+           const PP = document.createElement("i");
+           PP.style.rotate = 45 * fP + "deg", AP.append(PP)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1395-L1412` → after: `L1614-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1614-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1614-L1623) · [Before (L1395-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1395-L1412)

```diff
-         var Yb
-       })), PH.apply(this, arguments)
-     }
- 
-     function gH(bb, Lb) {
-       if (null == bb) return {};
-       var Qb, Yb, Vb = function(bb, Lb) {
-         if (null == bb) return {};
-         var Qb = {};
-         for (var Yb in bb)
-           if ({}.hasOwnProperty.call(bb, Yb)) {
-             if (Lb.includes(Yb)) continue;
-             Qb[Yb] = bb[Yb]
-           } return Qb
-       }(bb, Lb);
-       if (Object.getOwnPropertySymbols) {
- ... (2 more removed lines; see GitHub link above)
+         if (RP) {
+           const PP = document.createElement("b");
+           PP.textContent = "FROZEN!", AP.append(PP)
+         }
+         this.root.append(AP), this.splats.push({
+           element: AP,
+           victimId: PP,
+           feet: JP,
+           until: performance.now() + (RP ? 800 : 450)
+         })
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1414-L1470` → after: `L1625-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1625-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1625-L1635) · [Before (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1414-L1470)

```diff
-       return Vb
-     }
-     const JH = "[redacted]",
-       eH = /^[A-Za-z0-9+/\n\r]+=*$/,
-       KH = /^[A-Za-z0-9_-]+={0,2}$/,
-       pH = /[-_]/,
-       MH = /^data:[^,\s]*;base64,/i,
-       oH = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       jH = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       IH = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       EH = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       OH = /[\s<>"]/,
-       BH = new RegExp(EH.source, "i"),
-       hH = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       tH = new RegExp(`^${hH.source}`, "i"),
-       CH = new RegExp(hH.source, "gi"),
- ... (41 more removed lines; see GitHub link above)
+       frame(PP) {
+         if (0 === this.splats.length) return;
+         const JP = performance.now();
+         this.splats = this.splats.filter((RP => {
+           var AP;
+           if (JP >= RP.until) return RP.element.remove(), !1;
+           const fP = null !== (AP = this.api.getPositionView(RP.victimId)) && void 0 !== AP ? AP : RP.feet;
+           this.target[0] = fP[0], this.target[1] = fP[1] + 1.1, this.target[2] = fP[2];
+           const sP = PP.projectWorldPosToViewport(this.target);
+           return (0, AJ.e)(RP.element, !sP), sP && (0, AJ.b)(RP.element, sP.x, sP.y), !0
+         }))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1472-L1475` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1637-L1638) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1472-L1475)

```diff
-       return {
-         changed: Yb,
-         lastFieldSensitive: Vb,
-         serialized: Qb.toString()
+       dispose() {
+         this.root.remove(), this.splats = []
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1478-L1484` → after: `L1641-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1641-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1641-L1651) · [Before (L1478-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1478-L1484)

```diff
- 
-     function YS(bb, Lb) {
-       if (!bb.includes("=")) return {
-         value: VS(bb, Lb),
-         lastFieldSensitive: !1
-       };
-       const Qb = QS(bb, Lb);
+     const nJ = function(PP, JP, RP, AP) {
+       let {
+         localPlayerId: fP
+       } = AP;
+       const sP = new hP;
+       let lP = null,
+         wP = null,
+         IP = null;
+       const gP = new HJ(sP);
+       let jP = null,
+         vP = null;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1486-L1707` → after: `L1653-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1653-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1653-L1687) · [Before (L1486-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1486-L1707)

```diff
-         value: Qb.changed ? Qb.serialized : bb,
-         lastFieldSensitive: Qb.lastFieldSensitive
-       }
-     }
- 
-     function VS(bb, Lb) {
-       return Lb ? rS(bb, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : BH.test(bb) ? JH : bb
-     }
- 
-     function HS(bb, Lb, Qb) {
-       return "#" === bb ? !Lb.fragment && (Lb.fragment = !0) : "?" === bb && (Lb.fragment ? "=" !== Qb && !Lb.fragmentQuery && (Lb.fragmentQuery = !0) : !Lb.query && (Lb.query = !0))
-     }
- 
- ... (206 more removed lines; see GitHub link above)
+         onCreate: PP => {
+           jP = PP, lP = new IJ(PP, fP, sP), wP = new SJ(PP, fP, sP), IP = new ZJ(PP), vP = (0, GP.R)((0, SP.createElement)(UP, {
+             store: sP,
+             reticle: lP,
+             markers: wP
+           }))
+         },
+         onClose: () => {
+           var PP, JP, RP, AP;
+           null === (PP = vP) || void 0 === PP || PP(), null === (JP = lP) || void 0 === JP || JP.dispose(), lP = null, null === (RP = wP) || void 0 === RP || RP.dispose(), wP = null, null === (AP = IP) || void 0 === AP || AP.dispose(), IP = null, gP.dispose(), jP = null
+         },
+         onAfterRender: (PP, JP) => {
+           var RP, AP, sP;
+           null === (RP = lP) || void 0 === RP || RP.frame(), null === (AP = wP) || void 0 === AP || AP.frame(JP), null === (sP = IP) || void 0 === sP || sP.frame(JP), jP && gP.onAfterRender(jP, jP.getPositionView(fP))
+         },
+         onPlayerClick: PP => {
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L36` → after: `L4-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L723) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L36)

```diff
-   43969: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       playDocsSound: () => fb
-     });
-     var Yb = Qb(6887),
-       Vb = Qb(39763),
-       Hb = Qb(1484),
-       Sb = Qb(39766);
-     const rb = new Map;
- 
-     function fb(bb, Lb, Qb, fb, mb) {
-       let Ab, Fb = 0;
-       if (Lb) Ab = new Yb.Howl({
-         src: [`${Hb.clientSideServerUrls.staticUrl}/sounds/music/${bb}.mp3`],
-         html5: !0,
-         volume: Qb
- ... (17 more removed lines; see GitHub link above)
+   44046: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP
+     });
+     var AP = RP(6382);
+     const fP = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function sP(PP) {
+       return new Promise(((JP, RP) => {
+         PP.onsuccess = () => {
+           JP(PP.result)
+         }, PP.onerror = () => {
+           RP(PP.error)
+         }
+       }))
+     }
+ ... (704 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L38-L39` → after: `L725-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L725-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/318.js#L725-L729) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/318.js#L38-L39)

```diff
-         kb = () => {
-           mb.onPlay(Xb())
+         creatorGrants: []
+       }), IP = (0, AP.i)(JSON.stringify(wP())), gP = [];
+       let jP = {
+           request: wP(),
+           items: []
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L41-L42` → after: `L731-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/318.js#L731-L734) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/318.js#L41-L42)

```diff
-         ib = () => {
-           Tb(!1)
+         vP = IP;
+       const yP = (PP, JP) => {
+           var RP;
+           return "domSegments" === JP ? null !== (RP = PP.manifest.domSegments) && void 0 !== RP ? RP : [] : "creatorGrants" === JP ? PP.creatorGrants : PP.manifest[JP]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L44-L74` → after: `L736-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L736-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/318.js#L736-L821) · [Before (L44-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/318.js#L44-L74)

```diff
-         ab = (Lb, Qb) => {
-           console.error(`Could not play docs sound ${bb}`, Qb), Tb(!0)
-         },
-         lb = (Qb, Yb) => {
-           Lb || rb.get(bb) !== Ab || (rb.delete(bb), Ab.unload()), ab(Qb, Yb)
-         };
-       return Ab.on("play", kb, wb), Ab.once("end", ib, wb), Ab.once("loaderror", lb), Ab.once("playerror", ab, wb), {
-         pause: () => {
-           Ab.pause(wb)
-         },
-         resume: () => {
-           Ab.play(wb)
-         },
-         seek: bb => {
-           const Lb = Xb(),
-             Qb = Math.max(bb, 0);
- ... (15 more removed lines; see GitHub link above)
+         zP = (PP, JP, RP) => RP + (PP.length > 0 ? 1 : "domSegments" === JP.list ? SP : 0);
+       for (const fP of JP) {
+         const PP = (0, AP.i)(JSON.stringify(fP.value));
+         let JP = yP(jP.request, fP.list);
+         jP.items.length > 0 && (vP + zP(JP, fP, PP) > RP || JP.length >= sP) && (gP.push(jP), jP = {
+           request: wP(),
+           items: []
+         }, vP = IP, JP = yP(jP.request, fP.list)), vP += zP(JP, fP, PP), "domSegments" === fP.list && (jP.request.manifest.domSegments = JP), JP.push(fP.value), jP.items.push(fP)
+       }
+       return gP.push(jP), gP
+     }
+ 
+     function lP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP;
+       return GP(PP, function(PP) {
+         var JP;
+ ... (70 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (320 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   44413: (bb, Lb, Qb) => {
+   44074: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7)

```diff
-       f: () => lb
+       h: () => Mv
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L22` → after: `L9-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L143) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L22)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(44306),
-       Sb = Qb(40655),
-       rb = Qb(40628),
-       fb = Qb(44415),
-       mb = Qb(42366),
-       Ab = Qb(40674),
-       Fb = Qb(44066),
-       wb = Qb(41678),
-       Xb = Qb(41345),
-       Gb = Qb(44147),
-       Tb = Qb(44202);
-     let kb = (() => {
+     const AP = "0.9.4",
+       fP = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: AP
+       };
+     var sP = fP;
+     const SP = "$early_access_features",
+       GP = "$active_feature_flags",
+       lP = "$feature_flag_details",
+       wP = "$feature_flag_errors",
+       IP = "$feature_flag_evaluated_at",
+       gP = "$feature_flag_request_id",
+       jP = "$minimal_flag_called_events",
+       vP = "$enabled_feature_flags",
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L24-L69` → after: `L145-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L145-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L145-L157) · [Before (L24-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L24-L69)

```diff
-       let Lb, Qb, Ab, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob = fb.d,
-         jb = [],
-         Ib = [],
-         Eb = [],
-         Ob = [],
-         Bb = [],
-         hb = [],
-         tb = [],
-         Cb = [],
-         qb = [],
-         ub = [],
-         cb = [],
-         yb = [],
-         Wb = [],
-         Db = [],
-         Ub = [],
- ... (30 more removed lines; see GitHub link above)
+       const RP = [];
+       return null !== (JP = JSON.stringify(PP, (function(PP, JP) {
+         if ("bigint" == typeof JP) return JP.toString();
+         if ("function" != typeof JP && "symbol" != typeof JP) {
+           if (JP instanceof Error) return {
+             name: JP.name,
+             message: JP.message,
+             stack: JP.stack
+           };
+           if (JP && "object" == typeof JP) {
+             for (; RP.length > 0 && RP[RP.length - 1] !== this;) RP.pop();
+             if (RP.includes(JP)) return "[Circular]";
+             RP.push(JP)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L146-L369` → after: `L161-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L161-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L161-L175) · [Before (L146-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L146-L369)

```diff
-         applyVerticalCorrection() {
-           const bb = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -bb.x : bb.x
-         }
-         get globalPosition() {
-           return this._globalPosition
-         }
-         getActiveMeshes() {
-           return this._activeMeshes
-         }
-         isActiveMesh(bb) {
-           return -1 !== this._activeMeshes.indexOf(bb)
-         }
-         isReady() {
-           let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (bb)
- ... (208 more removed lines; see GitHub link above)
+       }))) && void 0 !== JP ? JP : "null"
+     }
+     const pR = Object.prototype,
+       xR = pR.hasOwnProperty,
+       LR = pR.toString,
+       HR = Array.isArray || function(PP) {
+         return "[object Array]" === LR.call(PP)
+       },
+       ZR = PP => "function" == typeof PP,
+       nR = PP => PP === Object(PP) && !HR(PP),
+       DR = PP => {
+         if (nR(PP)) {
+           for (const JP in PP)
+             if (xR.call(PP, JP)) return !1;
+           return !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L371-L614` → after: `L177-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L177-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L177-L192) · [Before (L371-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L371-L614)

```diff
-         static GetConstructorFromName(Lb, Qb, Yb) {
-           let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             Hb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const Sb = fb.d.Construct(Lb, Qb, Yb, {
-             interaxial_distance: Vb,
-             isStereoscopicSideBySide: Hb
-           });
-           return Sb || (() => bb._CreateDefaultParsedCamera(Qb, Yb))
-         }
-         computeWorldMatrix() {
-           return this.getWorldMatrix()
-         }
-         _calculateHandednessMultiplier() {
-           let bb = this.N_().useRightHandedSystem ? -1 : 1;
-           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (bb *= -1), bb
-         }
- ... (228 more removed lines; see GitHub link above)
+         return !1
+       },
+       TR = PP => void 0 === PP,
+       hR = PP => "[object String]" == LR.call(PP),
+       aR = PP => hR(PP) && 0 === PP.trim().length,
+       YR = PP => null === PP,
+       iR = PP => TR(PP) || YR(PP),
+       WR = PP => "[object Number]" == LR.call(PP) && PP == PP,
+       mR = PP => WR(PP) && PP > 0,
+       OR = PP => "[object Boolean]" === LR.call(PP),
+       rR = PP => jR(IR, PP),
+       XR = PP => jR(gR, PP);
+ 
+     function oR(PP) {
+       return null === PP || "object" != typeof PP
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L617-L632` → after: `L195-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L195-L207) · [Before (L617-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L617-L632)

```diff
-       const Qb = bb.type,
-         Yb = kb.GetConstructorFromName(Qb, bb.name, Lb, bb.interaxial_distance, bb.isStereoscopicSideBySide),
-         Vb = Tb.b.Parse(Yb, bb, Lb);
-       if (void 0 !== bb.parentId && (Vb._waitingParentId = bb.parentId), void 0 !== bb.parentInstanceIndex && (Vb._waitingParentInstanceIndex = bb.parentInstanceIndex), Vb.inputs && (Vb.inputs.parse(bb), Vb._setupInputs()), bb.upVector && (Vb.upVector = rb.l.FromArray(bb.upVector … [truncated]
-         const Lb = bb.interaxial_distance ? {
-           interaxialDistance: bb.interaxial_distance
-         } : {};
-         Vb.setCameraRigMode(bb.cameraRigMode, Lb)
-       }
-       if (bb.animations) {
-         for (let Lb = 0; Lb < bb.animations.length; Lb++) {
-           const Qb = bb.animations[Lb],
-             Yb = (0, Ab.c)("BABYLON.Animation");
-           Yb && Vb.animations.push(Yb.Parse(Qb))
-         }
-         fb.d.ParseAnimationRanges(Vb, bb, Lb)
+       return {}.toString.call(PP) === `[object ${JP}]`
+     }
+ 
+     function cR(PP) {
+       switch ({}.toString.call(PP)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return kR(PP, Error)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L638-L639` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L211-L212) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L638-L639)

```diff
-     function lb() {
-       ab || (ab = !0, kb.Parse = ib)
+     function FR(PP) {
+       return "u" > typeof Event && kR(PP, Event)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L641-L679` → after: `L214-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L214-L219) · [Before (L641-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L641-L679)

```diff
-   },
-   44426: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Vb
-     });
-     var Yb = Qb(40628);
-     class Vb {
-       constructor(bb, Lb, Qb) {
-         this._cameraPosition = Lb, this._behavior = Qb, this.activeInput = !1, this.speed = 1, this.JLb = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const bb = this._scene.MG().getDeltaTime(),
-           Lb = this._getEffectiveDeltaMs(bb);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.sYb(0), this.rotationDeltaCurrentFrame.sYb(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.vYb(this._calculateCurrentVelocity(this._p … [truncated]
- ... (23 more removed lines; see GitHub link above)
+ 
+     function kR(PP, JP) {
+       try {
+         return PP instanceof JP
+       } catch (PP) {
+         return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L681-L682` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L221-L231) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L681-L682)

```diff
-       _getEffectiveDeltaMs(bb) {
-         return bb > 0 ? bb : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+     const qR = [!0, "true", 1, "1", "yes"],
+       eR = PP => jR(qR, PP),
+       dR = [!1, "false", 0, "0", "no"];
+ 
+     function KR(PP, JP, RP, AP, fP, sP, SP) {
+       try {
+         var GP = PP[sP](SP),
+           lP = GP.value
+       } catch (PP) {
+         return void RP(PP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L684-L694` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L233-L251) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L684-L694)

```diff
-       _calculateCurrentVelocity(bb, Lb, Qb) {
-         let Yb = bb;
-         const Vb = this._scene.MG().getDeltaTime(),
-           Hb = this._getEffectiveDeltaMs(Vb);
-         if (0 === Hb) return Yb;
-         const Sb = this.getFrameIndependentDecay(Qb);
-         if (Yb *= Sb, 0 !== Lb || this.activeInput) {
-           const bb = 1 - Qb;
-           Yb += Lb / Hb * (bb > 0 ? (1 - Sb) / bb : 1)
-         } else Math.abs(Yb) < 1e-6 && (Yb = 0);
-         return Yb
+       GP.done ? JP(lP) : Promise.resolve(lP).then(AP, fP)
+     }
+ 
+     function BR(PP) {
+       return function() {
+         var JP = this,
+           RP = arguments;
+         return new Promise((function(AP, fP) {
+           var sP = PP.apply(JP, RP);
+ 
+           function SP(PP) {
+             KR(sP, AP, fP, SP, GP, "next", PP)
+           }
+ 
+           function GP(PP) {
+             KR(sP, AP, fP, SP, GP, "throw", PP)
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L697-L704` → after: `L254-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L254-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L254-L279) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L697-L704)

```diff
-   },
-   44429: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Yb
-     });
-     class Yb {
-       constructor(bb, Lb) {
-         this.inputMap = [], this.handlers = bb, this._createDefaultEntries = Lb, this.resetInputMap()
+     const QR = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       CR = new Map,
+       MR = function(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!PP) return !1;
+         const RP = function(PP, JP) {
+             let RP = "";
+             for (let AP = 0; JP.length > AP; AP++) {
+               const PP = JP[AP];
+               RP += PP.length + ":" + PP
+             }
+             return PP.length + ":" + PP + "|" + JP.length + ":" + RP
+           }(PP, JP),
+           AP = CR.get(RP);
+         if (void 0 !== AP) return AP;
+         const fP = PP.toLowerCase(),
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L706-L709` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L281-L283) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L706-L709)

```diff
-       resolveInteraction(bb, Lb) {
-         for (const Qb of this.inputMap)
-           if (Qb.source === bb && this._entryMatches(Qb, Lb)) return Qb;
-         return null
+       _applyRefill(PP, JP) {
+         const RP = Math.floor((JP - PP.lastAccess) / this._refillInterval);
+         RP > 0 && (PP.tokens = Math.min(PP.tokens + RP * this._refillRate, this._bucketSize), PP.lastAccess = PP.lastAccess + RP * this._refillInterval)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L711-L712` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L285-L293) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L711-L712)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       consumeRateLimit(PP) {
+         var JP;
+         const RP = Date.now(),
+           AP = String(PP);
+         let fP = this._buckets[AP];
+         return fP ? this._applyRefill(fP, RP) : (fP = {
+           tokens: this._bucketSize,
+           lastAccess: RP
+         }, this._buckets[AP] = fP), 0 === fP.tokens || (fP.tokens--, 0 === fP.tokens && (null === (JP = this._onBucketRateLimited) || void 0 === JP || JP.call(this, PP)), 0 === fP.tokens)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L714-L719` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L295-L296) · [Before (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L714-L719)

```diff
-       getEntry(bb, Lb, Qb) {
-         const Yb = this.inputMap;
-         for (let Vb = 0; Vb < Yb.length; Vb++) {
-           const Hb = Yb[Vb];
-           if (Hb.source === bb && Hb.interaction === Lb && this._entryConditionsMatch(Hb, Qb)) return Hb
-         }
+       stop() {
+         this._buckets = {}
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L721-L726` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L298-L404) · [Before (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L721-L726)

```diff
-       getEntries(bb, Lb, Qb) {
-         const Yb = [],
-           Vb = this.inputMap;
-         for (let Hb = 0; Hb < Vb.length; Hb++) {
-           const Sb = Vb[Hb];
-           Sb.source === bb && Sb.interaction === Lb && this._entryConditionsMatch(Sb, Qb) && Yb.push(Sb)
+     };
+     const bR = "Mobile",
+       VR = "Android",
+       ER = "Tablet",
+       uR = "Android Tablet",
+       PA = "iPad",
+       JA = "Apple Watch",
+       RA = "Safari",
+       AA = "BlackBerry",
+       fA = "Samsung Internet",
+       sA = "Chrome",
+       SA = "Chrome iOS",
+       GA = "Internet Explorer",
+       lA = "Internet Explorer Mobile",
+       wA = "Opera",
+       IA = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L728-L757` → after: `L406-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L406-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L406-L483) · [Before (L728-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L728-L757)

```diff
-         return Yb
-       }
-       addEntry(bb) {
-         const Lb = this._entrySpecificity(bb);
-         let Qb = this.inputMap.length;
-         for (let Yb = 0; Yb < this.inputMap.length; Yb++)
-           if (this._entrySpecificity(this.inputMap[Yb]) < Lb) {
-             Qb = Yb;
-             break
-           } this.inputMap.splice(Qb, 0, bb)
-       }
-       setInteraction(bb, Lb, Qb) {
-         const Yb = this.resolveInteraction(bb, Lb);
-         return Yb && this._entryCoversAllConditionsOf(Yb, Lb) ? (Yb.interaction = Qb, !0) : (this.addEntry({
-           source: bb,
-           ...Lb ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return null
+       },
+       tA = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), PP => [zA, PP && PP[1] || ""]],
+         [new RegExp(vA, "i"), [vA, ""]],
+         [new RegExp(yA, "i"), [yA, ""]],
+         [BA, [AA, ""]],
+         [new RegExp(LA, "i"), (PP, JP) => {
+           if (/Phone/.test(JP) || /WPDesktop/.test(JP)) return [HA, ""];
+           if (new RegExp(bR).test(JP) && !/IEMobile\b/.test(JP)) return ["Windows Mobile", ""];
+           const RP = /Windows NT ([0-9.]+)/i.exec(JP);
+           if (RP && RP[1]) {
+             let PP = QA[RP[1]] || "";
+             return /arm/i.test(JP) && (PP = "RT"), [LA, PP]
+           }
+           return [LA, ""]
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L761-L768` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L486-L495) · [Before (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L761-L768)

```diff
-       setInteractions(bb, Lb, Qb) {
-         let Yb = 0;
-         const Vb = this.inputMap;
-         for (let Hb = 0; Hb < Vb.length; Hb++) {
-           const Sb = Vb[Hb];
-           Sb.source === bb && this._entryMatches(Sb, Lb) && (Sb.interaction = Qb, Yb++)
-         }
-         return Yb
+       return JP
+     }
+ 
+     function ff(PP, JP) {
+       if (!JP) return PP;
+       let RP = [];
+       try {
+         RP = Object.keys(JP)
+       } catch (PP) {
+         RP = []
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L770-L796` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L497-L502) · [Before (L770-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L770-L796)

```diff
-       _entryMatches(bb, Lb) {
-         switch (bb.source) {
-           case "pointer":
-             return (void 0 === bb.button || bb.button === Lb?.button) && this._matchModifiers(bb.modifiers, Lb?.modifiers);
-           case "wheel":
-             return this._matchModifiers(bb.modifiers, Lb?.modifiers);
-           case "touch":
-             return void 0 === bb.touchCount || bb.touchCount === Lb?.touchCount;
-           case "keyboard":
-             return (void 0 === bb.key || (Array.isArray(bb.key) ? -1 !== bb.key.indexOf(Lb?.key ?? -1) : bb.key === Lb?.key)) && this._matchModifiers(bb.modifiers, Lb?.modifiers)
-         }
-       }
-       _entryConditionsMatch(bb, Lb) {
-         if (!Lb) return !0;
-         switch (bb.source) {
-           case "pointer":
- ... (11 more removed lines; see GitHub link above)
+       for (const AP of RP) {
+         let RP;
+         try {
+           RP = JP[AP]
+         } catch (PP) {
+           RP = Rf
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L799-L809` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L511) · [Before (L799-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L799-L809)

```diff
-       _entrySpecificity(bb) {
-         let Lb = 0;
-         return "button" in bb && void 0 !== bb.button && Lb++, "key" in bb && void 0 !== bb.key && Lb++, "touchCount" in bb && void 0 !== bb.touchCount && Lb++, "modifiers" in bb && bb.modifiers && Lb++, Lb
-       }
-       _matchModifiers(bb, Lb) {
-         return !bb || (void 0 === bb.ctrl || bb.ctrl === (Lb?.ctrl ?? !1)) && ((void 0 === bb.shift || bb.shift === (Lb?.shift ?? !1)) && (void 0 === bb.alt || bb.alt === (Lb?.alt ?? !1)))
-       }
-       _entryModifiersMatch(bb, Lb) {
-         if (!Lb) return !bb;
-         return void 0 !== Lb.ctrl || void 0 !== Lb.shift || void 0 !== Lb.alt ? (void 0 === Lb.ctrl || bb?.ctrl === Lb.ctrl) && ((void 0 === Lb.shift || bb?.shift === Lb.shift) && (void 0 === Lb.alt || bb?.alt === Lb.alt)) : !bb || void 0 === bb.ctrl && void 0 === bb.shift && voi … [truncated]
-       }
+       return PP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L811-L835` → after: `L513-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L513-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L513-L533) · [Before (L811-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L811-L835)

```diff
-   },
-   44404: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => ib,
-       d: () => Tb
-     });
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(44413),
-       Sb = Qb(40628),
-       rb = Qb(40630),
-       fb = Qb(44421),
-       mb = Qb(44415),
-       Ab = Qb(44426),
-       Fb = Qb(44429);
-     class wb extends Ab.c {
- ... (9 more removed lines; see GitHub link above)
+     Date, Date;
+     const sf = 3e5;
+     var Sf = class {
+       record(PP) {
+         if ("too-large" === PP.kind) return;
+         if ("retry-later" !== PP.kind) return void this.reset();
+         if (!PP.retryAfterMs) return;
+         const JP = this.isOpen(),
+           RP = Date.now(),
+           AP = Math.min(PP.retryAfterMs, sf);
+         if (!JP) return this._installedAt = RP, void(this._until = RP + AP);
+         this._until = Math.max(this._until, Math.min(RP + AP, this._installedAt + sf))
+       }
+       remainingMs() {
+         const PP = Date.now();
+         if (this._installedAt - 5e3 > PP) return this.reset(), 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L837-L853` → after: `L535-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L535-L539) · [Before (L837-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L837-L853)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
-           source: "keyboard",
-           interaction: "translate"
-         }, {
-           source: "keyboard",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "translate"
- ... (1 more removed lines; see GitHub link above)
+       reset() {
+         this._until = 0, this._installedAt = 0
+       }
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1070-L1071` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L549-L559) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1070-L1071)

```diff
-     function ib() {
-       kb || (kb = !0, mb.d.AddNodeConstructor("TargetCamera", ((bb, Lb) => () => new Tb(bb, Sb.l.Zero(), Lb))))
+     function wf(PP, JP) {
+       const RP = new Error(JP);
+       try {
+         Object.defineProperty(RP, "name", {
+           value: PP,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (PP) {}
+       return RP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1081-L1096` → after: `L562-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L562-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L562-L580) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1081-L1096)

```diff
-     function Hb() {
-       Vb || (Vb = !0, Yb.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, Yb.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, Yb.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, Yb.e.prototype.getAspectRatio = function(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Qb = bb.viewport;
-         return this.getRenderWidth(Lb) * Qb.width / (this.getRenderHeight(Lb) * Qb.height)
-       }, Yb.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, Yb.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function If(PP) {
+       return PP ? PP.split("#")[0] : PP
+     }
+ 
+     function gf(PP) {
+       try {
+         return PP()
+       } catch (PP) {
+         return
+       }
+     }
+ 
+     function jf(PP, JP) {
+       const RP = setTimeout(PP, JP);
+       return null != RP && RP.unref && (null == RP || RP.unref()), RP
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1124-L1139` → after: `L584-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L584-L592) · [Before (L1124-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1124-L1139)

```diff
-       Vb || (Vb = !0, Yb.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, Yb.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, Yb.e.prototype.createRenderPassId = function(bb) {
-         const Lb = ++Yb.e._RenderPassIdCounter;
-         return this._renderPassNames[Lb] = bb ?? "NONAME", Lb
-       }, Yb.e.prototype.releaseRenderPassId = function(bb) {
-         this._renderPassNames[bb] = void 0;
-         for (let Lb = 0; Lb < this.scenes.length; ++Lb) {
-           const Qb = this.scenes[Lb];
-           for (let Lb = 0; Lb < Qb.meshes.length; ++Lb) {
-             const Yb = Qb.meshes[Lb];
-             if (Yb._releaseRenderPassId(bb), Yb.bC)
-               for (let Lb = 0; Lb < Yb.bC.length; ++Lb) {
-                 Yb.bC[Lb]._removeDrawWrapper(bb)
+       return (yf = BR((function*(PP, JP, RP) {
+         let AP;
+         try {
+           return yield Promise.race([PP, new Promise(((PP, fP) => {
+             AP = jf((() => {
+               try {
+                 null == RP || RP(), PP()
+               } catch (PP) {
+                 fP(PP)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1141` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L594-L597) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1141)

```diff
-           }
+             }), JP)
+           }))])
+         } finally {
+           clearTimeout(AP)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1143-L1144` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L599) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1143-L1144)

```diff
-         this._onReleaseRenderPassObservable?.notifyObservers(bb)
-       })
+       }))).apply(this, arguments)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1160-L1167` → after: `L602-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L602-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L602-L680) · [Before (L1160-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1160-L1167)

```diff
-     function Hb() {
-       Vb || (Vb = !0, Yb.ThinEngine.prototype.setAlphaMode = function(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[Qb] === bb) {
-           if (!Lb) {
-             const Lb = 0 === bb;
-             this.depthCullingState.depthMask !== Lb && (this.depthCullingState.depthMask = Lb)
+     function zf(PP) {
+       return zf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
+         return typeof PP
+       } : function(PP) {
+         return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
+       }, zf(PP)
+     }
+ 
+     function pf(PP, JP, RP) {
+       return (JP = function(PP) {
+         var JP = function(PP) {
+           if ("object" != zf(PP) || !PP) return PP;
+           var JP = PP[Symbol.toPrimitive];
+           if (void 0 !== JP) {
+             var RP = JP.call(PP, "string");
+             if ("object" != zf(RP)) return RP;
+ ... (63 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1171-L1173` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L683-L684) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1171-L1173)

```diff
-         const Yb = 0 === bb;
-         this._alphaState.setAlphaBlend(!Yb, Qb), this._alphaState.setAlphaMode(bb, Qb), Lb || (this.depthCullingState.depthMask = Yb), this._alphaMode[Qb] = bb
-       })
+       };
+       return AP && SP(sP, AP), RP && SP(fP, RP), Df
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1175-L1191` → after: `L686-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L686-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L686-L706) · [Before (L1175-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1175-L1191)

```diff
-   },
-   44165: (bb, Lb, Qb) => {
-     var Yb = Qb(44007),
-       Vb = Qb(42366),
-       Hb = Qb(44018),
-       Sb = Qb(44169),
-       rb = Qb(44132);
-     class fb extends Sb.c {
-       setDepthStencilTexture(bb) {
-         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(bb, Lb), !bb) return;
-         const Qb = this._engine,
-           Yb = this._context,
-           Vb = bb._hardwareTexture;
-         if (Vb && bb._autoMSAAManagement && this._MSAAFramebuffer) {
-           const Lb = Qb._currentFramebuffer;
- ... (1 more removed lines; see GitHub link above)
+ 
+     function hf(PP, JP, RP) {
+       return PP && RP ? JP.length === Object.keys(RP).length && JP.every((JP => PP[JP] === RP[JP])) : PP === RP
+     }
+     var af = class {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = PP, this.stackParser = JP, this.modifiers = RP
+       }
+       buildFromUnknown(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const RP = JP && JP.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           AP = this.buildCoercingContext(RP, JP, 0).apply(PP),
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1194-L1195` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L709-L714) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1194-L1195)

```diff
-       constructor(bb, Lb, Qb, Yb, Vb) {
-         super(bb, Lb, Qb, Yb), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Vb
+       modifyFrames(PP) {
+         var JP = this;
+         return BR((function*() {
+           for (const RP of PP) RP.stacktrace && RP.stacktrace.frames && HR(RP.stacktrace.frames) && (RP.stacktrace.frames = yield JP.applyModifiers(RP.stacktrace.frames));
+           return PP
+         }))()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1197-L1250` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L716-L722) · [Before (L1197-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1197-L1250)

```diff
-       _cloneRenderTargetWrapper() {
-         let bb;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (bb = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), bb.texture.isReady = !0) : bb = super._cloneRenderTargetWrapper(), bb
-       }
-       _swapRenderTargetWrapper(bb) {
-         super._swapRenderTargetWrapper(bb), bb._framebuffer = this._framebuffer, bb._depthStencilBuffer = this._depthStencilBuffer, bb._MSAAFramebuffer = this._MSAAFramebuffer, bb._colorTextureArray = this._colorTextureArray, bb._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Hb = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const bb = this._engine,
- ... (38 more removed lines; see GitHub link above)
+       coerceFallback(PP) {
+         var JP;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (JP = PP.syntheticException) || void 0 === JP ? void 0 : JP.stack,
+           synthetic: !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1254-L1257` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L725-L735) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1254-L1257)

```diff
-       setTexture(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(bb, Lb, Qb), this._bindTextureRenderTarget(bb, Lb)
+       parseStacktrace(PP, JP) {
+         var RP;
+         let AP, fP;
+         if (null != PP.cause && (AP = this.parseStacktrace(PP.cause, JP)), "" != PP.stack && null != PP.stack) try {
+           fP = this.applyChunkIds(this.stackParser(PP.stack, PP.synthetic ? JP.skipFirstLines : 0), JP.chunkIdMap)
+         } catch (PP) {}
+         return Lf(Lf({}, PP), {}, {
+           cause: AP,
+           stack: fP,
+           errors: null === (RP = PP.errors) || void 0 === RP ? void 0 : RP.map((PP => this.parseStacktrace(PP, JP)))
+         })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1259-L1265` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L737-L738) · [Before (L1259-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1259-L1265)

```diff
-       setLayerAndFaceIndices(bb, Lb) {
-         if (super.setLayerAndFaceIndices(bb, Lb), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Qb = this._attachments?.length ?? this.textures.length;
-         for (let Yb = 0; Yb < Qb; Yb++) {
-           const bb = this.textures[Yb];
-           bb && (bb.is2DArray || bb.is3D ? this._bindTextureRenderTarget(bb, Yb, this.layerIndices[Yb]) : bb.isCube ? this._bindTextureRenderTarget(bb, Yb, this.faceIndices[Yb]) : this._bindTextureRenderTarget(bb, Yb))
-         }
+       applyChunkIds(PP, JP) {
+         return PP.map((PP => (PP.filename && JP && (PP.chunk_id = JP[PP.filename]), PP)))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1267-L1273` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L740-L743) · [Before (L1267-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1267-L1273)

```diff
-       setLayerAndFaceIndex() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 ? arguments[1] : void 0,
-           Qb = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(bb, Lb, Qb), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Yb = this.textures[bb];
-         Yb.is2DArray || Yb.is3D ? this._bindTextureRenderTarget(this.textures[bb], bb, this.layerIndices[bb]) : Yb.isCube && this._bindTextureRenderTarget(this.textures[bb], bb, this.faceIndices[bb])
+       applyCoercers(PP, JP) {
+         for (const RP of this.coercers)
+           if (RP.match(PP)) return RP.coerce(PP, JP);
+         return this.coerceFallback(JP)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1275-L1278` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L745-L751) · [Before (L1275-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1275-L1278)

```diff
-       resolveMSAATextures() {
-         const bb = this._engine,
-           Lb = bb._currentFramebuffer;
-         bb._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), bb._bindUnboundFramebuffer(Lb)
+       applyModifiers(PP) {
+         var JP = this;
+         return BR((function*() {
+           let RP = PP;
+           for (const PP of JP.modifiers) RP = yield PP(RP);
+           return RP
+         }))()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1280-L1404` → after: `L753-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L753-L785) · [Before (L1280-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1280-L1404)

```diff
-       dispose() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const Lb = this._context;
-         bb || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
-       }
-     }
-     let mb = !1;
-     mb || (mb = !0, Hb.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(bb, Lb, Qb) {
-       const Yb = new fb(bb, Lb, Qb, this, this._gl);
-       return this._renderTargetWrapperCache.push(Yb), Yb
-     }, Hb.ThinEngine.prototype.createRenderTargetTexture = function(bb, Lb) {
-       const Qb = this._createHardwareRenderTargetWrapper(!1, !1, bb);
-       let Yb, Vb, Hb = !0,
-         Sb = !1,
-         rb = !1,
-         fb = 1;
- ... (109 more removed lines; see GitHub link above)
+       convertToExceptionList(PP, JP) {
+         const RP = [],
+           AP = (PP, fP, sP) => {
+             var SP;
+             const GP = RP.length,
+               lP = void 0 === fP ? Lf(Lf({
+                 type: "string" == typeof JP.type && JP.type.length > 0 ? JP.type : "generic"
+               }, "boolean" == typeof JP.handled ? {
+                 handled: JP.handled
+               } : void 0 === JP.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof JP.synthetic ? JP.synthetic : PP.synthetic,
+                 exception_id: GP
+               }) : {
+                 type: "chained",
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1406-L1416` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L787-L791) · [Before (L1406-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1406-L1416)

```diff
- 
-       function Lb(bb) {
-         return function(Lb, Qb, Yb, Vb, Hb, rb, fb, mb) {
-           let Ab = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             Fb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const wb = bb ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Xb = bb ? 10 : 11,
-             Gb = new Sb.e(this, Xb);
-           Gb.baseWidth = Qb, Gb.baseHeight = Yb, Gb.baseDepth = Vb, Gb.width = Qb, Gb.height = Yb, Gb.depth = Vb, Gb.format = Hb, Gb.type = Fb, Gb.generateMipMaps = rb, Gb.samplingMode = mb, bb ? Gb.is3D = !0 : Gb.is2DArray = !0, this._doNotHandleContextLost || (Gb._bufferView =  … [truncated]
-           const Tb = this._getSamplingParameters(mb, rb);
-           return this._gl.texParameteri(wb, this._gl.TEXTURE_MAG_FILTER, Tb.mag), this._gl.texParameteri(wb, this._gl.TEXTURE_MIN_FILTER, Tb.min), rb && this._gl.generateMipmap(wb), this._bindTextureDirectly(wb, null), this._internalTexturesCache.push(Gb), Gb
+       buildParsingContext(PP) {
+         var JP;
+         return {
+           chunkIdMap: Tf(this.stackParser),
+           skipFirstLines: null !== (JP = PP.skipFirstLines) && void 0 !== JP ? JP : 1
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1419-L1429` → after: `L794-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L794-L808) · [Before (L1419-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1419-L1429)

```diff
- 
-       function Qb(bb) {
-         return function(Lb, Qb, Yb, Vb) {
-           let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const rb = bb ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             fb = this._getWebGLTextureType(Sb),
-             mb = this._getInternalFormat(Yb),
-             Ab = this._getRGBABufferInternalSizedFormat(Sb, Yb);
-           this._bindTextureDirectly(rb, Lb, !0), this._unpackFlipY(void 0 === Vb || !!Vb), this._doNotHandleContextLost || (Lb._bufferView = Qb, Lb.format = Yb, Lb.invertY = Vb, Lb._compression = Hb), Lb.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Hb && … [truncated]
-         }
+       getAggregateErrors(PP) {
+         try {
+           if (cR(PP)) {
+             let RP = Object.getPrototypeOf(PP);
+             for (let AP = 0; RP && 100 > AP; AP++) {
+               var JP;
+               const AP = null === (JP = Object.getOwnPropertyDescriptor(RP, "constructor")) || void 0 === JP ? void 0 : JP.value;
+               if ("function" == typeof AP && "AggregateError" === AP.name) {
+                 const JP = PP.errors;
+                 return HR(JP) ? JP : void 0
+               }
+               RP = Object.getPrototypeOf(RP)
+             }
+           }
+         } catch (PP) {}
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1431-L1512` → after: `L810-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L810-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L810-L828) · [Before (L1431-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1431-L1512)

```diff
-       mb || (mb = !0, Vb.ThinEngine.prototype.updateRawTexture = function(bb, Lb, Qb, Yb) {
-         let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!bb) return;
-         const rb = this._getRGBABufferInternalSizedFormat(Hb, Qb, Sb),
-           fb = this._getInternalFormat(Qb),
-           mb = this._getWebGLTextureType(Hb);
-         this._bindTextureDirectly(this._gl.TEXTURE_2D, bb, !0), this._unpackFlipY(void 0 === Yb || !!Yb), this._doNotHandleContextLost || (bb._bufferView = Lb, bb.format = Qb, bb.type = Hb, bb.invertY = Yb, bb._compression = Vb), bb.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
-       }, Vb.ThinEngine.prototype.createRawTexture = function(bb, Lb, Qb, Yb, Vb, Hb, rb) {
-         let fb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           Ab = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
-         const Fb = new Sb.e(this, 3);
-         Fb.baseWidth = Lb, Fb.baseHeight = Qb, Fb.width = Lb, Fb.height = Qb, Fb.format = Yb, Fb.generateMipMaps = Vb, Fb.samplingMode = rb, Fb.invertY = Hb, Fb._compression = fb, Fb.type = mb, Fb._useSRGBBuffer = this._getUseSRGBBuffer(Ab, !Vb), this._doNotHandleContextLost || ( … [truncated]
-         const wb = this._getSamplingParameters(rb, Vb);
- ... (66 more removed lines; see GitHub link above)
+       buildCoercingContext(PP, JP) {
+         var RP = this;
+         let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           fP = 0,
+           sP = 0,
+           SP = !1;
+         const GP = new Set,
+           lP = [],
+           wP = {},
+           IP = function(PP, JP) {
+             let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const IP = gP(JP, AP),
+               jP = IP.apply;
+             if (IP.apply = JP => {
+                 lP.push(PP);
+                 try {
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1515-L1604` → after: `L860-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L860-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L860-L885) · [Before (L1515-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1515-L1604)

```diff
-               this._bindTextureDirectly(Xb.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(Gb, Sb, Vb, Hb, wb);
-             Gb.isReady = !0, Qb?.removePendingData(Gb), Gb.onLoadedObservable.notifyObservers(Gb), Gb.onLoadedObservable.clear(), mb && mb()
-           };
-         return this._loadFile(Lb, (bb => {
-           kb(bb).catch((bb => {
-             Tb(void 0, bb)
-           }))
-         }), void 0, Qb?.offlineProvider, !0, Tb), Gb
-       }, Vb.ThinEngine.prototype.createRawTexture2DArray = Lb(!1), Vb.ThinEngine.prototype.createRawTexture3D = Lb(!0), Vb.ThinEngine.prototype.updateRawTexture2DArray = Qb(!1), Vb.ThinEngine.prototype.updateRawTexture3D = Qb(!0))
-     }();
-     var Ab = Qb(44060);
-     let Fb = !1;
-     Fb || (Fb = !0, Vb.ThinEngine.prototype._readTexturePixelsSync = function(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
- ... (74 more removed lines; see GitHub link above)
+               AP && xP.push(AP)
+             }
+             return Lf(Lf({}, zP), {}, {
+               errors: xP
+             })
+           },
+           gP = function(RP) {
+             let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return Lf(Lf({}, JP), {}, {
+               syntheticException: 0 == RP ? JP.syntheticException : void 0,
+               mechanism: 0 == RP ? PP : {},
+               apply(PP) {
+                 const JP = IP(PP, RP, AP + 1);
+                 if (!JP) throw wP;
+                 return JP
+               },
+ ... (10 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1606-L1712` → after: `L887-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L887-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L887-L909) · [Before (L1606-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1606-L1712)

```diff
-     });
-     Qb(44165);
-     let Xb = !1;
-     Xb || (Xb = !0, Vb.ThinEngine.prototype.setDepthStencilTexture = function(bb, Lb, Qb, Yb) {
-       void 0 !== bb && (Lb && (this._boundUniforms[bb] = Lb), Qb && Qb.depthStencilTexture ? this._setTexture(bb, Qb, !1, !0, Yb) : this._setTexture(bb, null, void 0, void 0, Yb))
-     });
-     let Gb = !1;
-     Gb || (Gb = !0, Vb.ThinEngine.prototype.createRenderTargetCubeTexture = function(bb, Lb) {
-       const Qb = this._createHardwareRenderTargetWrapper(!1, !0, bb),
-         Yb = {
-           generateMipMaps: !0,
-           generateDepthBuffer: !0,
-           generateStencilBuffer: !1,
-           type: 0,
-           samplingMode: 3,
-           format: 5,
- ... (91 more removed lines; see GitHub link above)
+     };
+     const Yf = /^([a-z][a-z0-9.+-]+):/i,
+       Wf = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function mf(PP) {
+       if (!PP || "<anonymous>" === PP) return !1;
+       const JP = Yf.exec(PP);
+       return !JP || Wf.includes(JP[1].toLowerCase())
+     }
+ 
+     function Of(PP, JP, RP, AP, fP) {
+       const sP = {
+         platform: PP,
+         filename: JP,
+         function: "<anonymous>" === RP ? "?" : RP,
+         in_app: mf(JP)
+ ... (7 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1714-L1718` → after: `L911-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L911-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L911-L928) · [Before (L1714-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1714-L1718)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(sb.e.prototype, "loadingUIText", {
-       set: function(bb) {
-         this.loadingScreen.loadingUIText = bb
+       Xf = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       of = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       Nf = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       Ff = (PP, JP) => {
+         const RP = Xf.exec(PP);
+         if (RP) {
+           const [, PP, AP, fP] = RP;
+           return Of(JP, PP, "?", +AP, +fP)
+         }
+         const AP = of.exec(PP);
+         if (AP) {
+           if (AP[2] && 0 === AP[2].indexOf("eval")) {
+             const PP = Nf.exec(AP[2]);
+             PP && (AP[2] = PP[1], AP[3] = PP[2], AP[4] = PP[3])
+           }
+           const [PP, RP] = rf(AP[1] || "?", AP[2]);
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1720-L1724` → after: `L930-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L930-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L930-L942) · [Before (L1720-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1720-L1724)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(sb.e.prototype, "loadingUIBackgroundColor", {
-       set: function(bb) {
-         this.loadingScreen.loadingUIBackgroundColor = bb
+       kf = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       qf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       ef = (PP, JP) => {
+         const RP = kf.exec(PP);
+         if (RP) {
+           if (RP[3] && RP[3].indexOf(" > eval") > -1) {
+             const PP = qf.exec(RP[3]);
+             PP && (RP[1] = RP[1] || "eval", RP[3] = PP[1], RP[4] = PP[2], RP[5] = "")
+           }
+           let PP = RP[3],
+             AP = RP[1] || "?";
+           return [AP, PP] = rf(AP, PP), Of(JP, PP, AP, RP[4] ? +RP[4] : void 0, RP[5] ? +RP[5] : void 0)
+         }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1726-L1848` → after: `L944-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L944-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L944-L963) · [Before (L1726-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1726-L1848)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), (0, Qb(44143).d)();
-     let zb = !1;
-     zb || (zb = !0, sb.e.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, sb.e.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, sb.e.prototype.setDepthFunction = function(bb) {
-       this._depthCullingState.depthFunc = bb
-     }, sb.e.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, sb.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, sb.e.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (107 more removed lines; see GitHub link above)
+       df = /\(error: (.*)\)/;
+ 
+     function Kf(PP, JP) {
+       return PP.filename === JP.filename && PP.function === JP.function && PP.module === JP.module && PP.lineno === JP.lineno && PP.colno === JP.colno
+     }
+ 
+     function Bf(PP) {
+       for (let JP = 1; 10 >= JP; JP++) {
+         const RP = PP.length - 2 * JP;
+         if (0 > RP) break;
+         let AP = !0;
+         for (let fP = 0; JP > fP; fP++)
+           if (!Kf(PP[RP + fP], PP[RP + JP + fP])) {
+             AP = !1;
+             break
+           } if (AP) {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1885-L1911` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L968-L972) · [Before (L1885-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1885-L1911)

```diff
-     class fb {
-       constructor(bb) {
-         this._samples = new Array(bb), this.reset()
-       }
-       add(bb) {
-         let Lb;
-         if (this.isSaturated()) {
-           const bb = this._samples[this._pos];
-           Lb = bb - this.average, this.average -= Lb / (this._sampleCount - 1), this._m2 -= Lb * (bb - this.average)
-         } else this._sampleCount++;
-         Lb = bb - this.average, this.average += Lb / this._sampleCount, this._m2 += Lb * (bb - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = bb, this._pos++, this._pos %= this._samples.length
-       }
-       history(bb) {
-         if (bb >= this._sampleCount || bb >= this._samples.length) return 0;
-         const Lb = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(Lb - bb)]
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Qf(PP, JP) {
+       const RP = JP.start + JP.length,
+         AP = Mf(PP, JP);
+       AP && PP.splice(RP + AP === PP.length ? RP : JP.start, AP)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1919-L1977` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L975-L978) · [Before (L1919-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1919-L1977)

```diff
-     function Gb(bb) {
-       const Lb = function(bb) {
-         if (!(0, Xb.e)() || !document.body) return null;
-         const Lb = document.createElement("span");
-         Lb.textContent = "Hg", Lb.style.font = bb;
-         const Qb = document.createElement("div");
-         Qb.style.display = "inline-block", Qb.style.width = "1px", Qb.style.height = "0px", Qb.style.verticalAlign = "bottom";
-         const Yb = document.createElement("div");
-         let Vb, Hb;
-         Yb.style.whiteSpace = "nowrap", Yb.appendChild(Lb), Yb.appendChild(Qb), document.body.appendChild(Yb);
-         try {
-           Hb = Qb.getBoundingClientRect().top - Lb.getBoundingClientRect().top, Qb.style.verticalAlign = "baseline", Vb = Qb.getBoundingClientRect().top - Lb.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(Yb)
-         }
-         const Sb = {
- ... (43 more removed lines; see GitHub link above)
+     function Cf(PP, JP) {
+       let RP = JP.start;
+       for (; RP > 0 && Kf(PP[RP - 1], PP[RP - 1 + JP.length]);) RP--;
+       return JP.start - RP
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1980-L1981` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L981-L985) · [Before (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1980-L1981)

```diff
-     function Tb(bb) {
-       return Number.isFinite(bb.ascent) && Number.isFinite(bb.height) && Number.isFinite(bb.descent) && bb.height > 0
+     function Mf(PP, JP) {
+       const RP = JP.start + JP.length;
+       let AP = RP;
+       for (; PP.length > AP && Kf(PP[AP], PP[AP - JP.length]);) AP++;
+       return AP - RP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1984-L1990` → after: `L988-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L988-L992) · [Before (L1984-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1984-L1990)

```diff
-     function kb(bb) {
-       if (bb.requestPointerLock) {
-         const Lb = bb.requestPointerLock();
-         Lb instanceof Promise ? Lb.then((() => {
-           bb.focus()
-         })).catch((() => {})) : bb.focus()
-       }
+     function Uf(PP, JP) {
+       const RP = JP[0];
+       let AP = PP.length - (RP ? Cf(PP, RP) : 0);
+       for (const fP of JP) AP -= Mf(PP, fP);
+       return AP
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1992-L2134` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L994-L999) · [Before (L1992-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L1992-L2134)

```diff
-     var ib = Qb(44137),
-       ab = Qb(44076),
-       lb = Qb(44143),
-       Nb = Qb(44147);
-     class sb extends Hb.ThinEngine {
-       static get NpmPackage() {
-         return wb.e.NpmPackage
-       }
-       static get Version() {
-         return wb.e.Version
-       }
-       static get Instances() {
-         return Vb.e.Instances
-       }
-       static get LastCreatedEngine() {
-         return Vb.e.LastCreatedEngine
- ... (127 more removed lines; see GitHub link above)
+ 
+     function tf(PP, JP, RP) {
+       for (let AP = 0; PP.length > AP; AP++) {
+         const fP = PP[(JP + AP) % PP.length],
+           sP = PP[(RP + AP) % PP.length];
+         if (fP !== sP) return sP > fP
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2136-L2191` → after: `L1001-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1001-L1005) · [Before (L2136-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2136-L2191)

```diff
-       _deletePipelineContext(bb) {
-         const Lb = bb;
-         Lb && Lb.program && Lb.transformFeedback && (this.deleteTransformFeedback(Lb.transformFeedback), Lb.transformFeedback = null), super._deletePipelineContext(bb)
-       }
-       createShaderProgram(bb, Lb, Qb, Yb, Vb) {
-         let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         Vb = Vb || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const Sb = super.createShaderProgram(bb, Lb, Qb, Yb, Vb, Hb);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), Sb
-       }
-       _createShaderProgram(bb, Lb, Qb, Yb) {
-         let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const Hb = Yb.createProgram();
-         if (bb.program = Hb, !Hb) throw new Error("Unable to create program");
-         if (Yb.attachShader(Hb, Lb), Yb.attachShader(Hb, Qb), this.ST > 1 && Vb) {
-           const Lb = this.createTransformFeedback();
- ... (40 more removed lines; see GitHub link above)
+       return !1
+     }
+     var bf = class {
+         match(PP) {
+           return this.isDOMException(PP) || this.isDOMError(PP)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2193-L2214` → after: `L1007-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1007-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1007-L1083) · [Before (L2193-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2193-L2214)

```diff
-       }
-       wrapWebGLTexture(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Sb = new Fb.b(bb, this._gl),
-           rb = new Yb.e(this, 15, !0);
-         return rb._hardwareTexture = Sb, rb.baseWidth = Vb, rb.baseHeight = Hb, rb.width = Vb, rb.height = Hb, rb.isReady = !0, rb.useMipMaps = Lb, this.updateTextureSamplingMode(Qb, rb), rb
-       }
-       updateWrappedWebGLTexture(bb, Lb) {
-         if (15 !== bb.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const Yb of this._renderTargetWrapperCache)
-           if (Yb.textures?.includes(bb)) {
-             if (Yb.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (Yb._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
- ... (6 more removed lines; see GitHub link above)
+         coerce(PP, JP) {
+           const RP = hR(PP.stack);
+           return {
+             type: this.getType(PP),
+             value: this.getValue(PP),
+             stack: RP ? PP.stack : void 0,
+             cause: PP.cause ? JP.next(PP.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(PP) {
+           return this.isDOMError(PP) ? "DOMError" : "DOMException"
+         }
+         getValue(PP) {
+           const JP = PP.name || (this.isDOMError(PP) ? "DOMError" : "DOMException");
+           return PP.message ? `${JP}: ${PP.message}` : JP
+ ... (61 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2216-L2221` → after: `L1085-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1085-L1087) · [Before (L2216-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2216-L2221)

```diff
-             Hb = Yb.samples,
-             Sb = Hb > 1;
-           Vb._framebuffer && Qb.deleteFramebuffer(Vb._framebuffer), !Sb && Vb._depthStencilBuffer && (Qb.deleteRenderbuffer(Vb._depthStencilBuffer), Vb._depthStencilBuffer = null);
-           const rb = this._currentFramebuffer,
-             fb = Qb.createFramebuffer();
-           this._bindUnboundFramebuffer(fb), Qb.framebufferTexture2D(Qb.FRAMEBUFFER, Qb.COLOR_ATTACHMENT0, Qb.TEXTURE_2D, Lb, 0), Sb || (Vb._depthStencilBuffer = this._setupFramebufferDepthAttachments(Yb._generateStencilBuffer, Yb._generateDepthBuffer, Yb.width, Yb.height)), this. … [truncated]
+             fP = null !== (JP = AP.lineno) && void 0 !== JP ? JP : 0,
+             sP = null !== (RP = AP.colno) && void 0 !== RP ? RP : 0;
+           if (hR(AP.filename) && 0 !== AP.filename.length && 0 !== fP) return `Error\n    at ${AP.filename}:${fP}:${sP}`
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2224-L2268` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1095-L1103) · [Before (L2224-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2224-L2268)

```diff
-       _uploadImageToTexture(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const Vb = this._gl,
-           Hb = this._getWebGLTextureType(bb.type),
-           Sb = this._getInternalFormat(bb.format),
-           rb = this._getRGBABufferInternalSizedFormat(bb.type, Sb),
-           fb = bb.isCube ? Vb.TEXTURE_CUBE_MAP : Vb.TEXTURE_2D;
-         this._bindTextureDirectly(fb, bb, !0), this._unpackFlipY(bb.invertY);
-         let mb = Vb.TEXTURE_2D;
-         bb.isCube && (mb = Vb.TEXTURE_CUBE_MAP_POSITIVE_X + Qb), Vb.texImage2D(mb, Yb, rb, Sb, Hb, Lb), this._bindTextureDirectly(fb, null, !0)
-       }
-       updateTextureComparisonFunction(bb, Lb) {
-         if (1 === this.ST) return void Ab.d.Error("WebGL 1 does not support texture comparison.");
-         const Qb = this._gl;
-         bb.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, bb, !0), 0 === Lb ? (Qb.texParameteri(Qb.TEXTURE_CUBE_MAP, Qb.TEXTURE_COMPARE_FUNC, 515), Qb.texParameteri(Qb.TEXTURE_CUBE_MAP, Qb.TEXTURE_COMPARE_MODE, Qb.NONE)) : (Qb.texParameteri(Qb.TEXTURE_CUBE_MAP, Qb … [truncated]
- ... (29 more removed lines; see GitHub link above)
+       coerce(PP, JP) {
+         var RP;
+         const [AP, fP] = this.getInfos(PP);
+         return {
+           type: null != AP ? AP : "Error",
+           value: null != fP ? fP : PP,
+           stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
+           synthetic: !0
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2270-L2276` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1105-L1109) · [Before (L2270-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2270-L2276)

```diff
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(bb, Lb) {
-             1 === Vb.e.Instances.length && wb.e.audioEngine && (wb.e.audioEngine.dispose(), wb.e.audioEngine = null);
-             const Qb = bb.getHostWindow();
-             Qb && "function" === typeof Qb.removeEventListener && (Qb.removeEventListener("blur", bb._onBlur), Qb.removeEventListener("focus", bb._onFocus)), Lb && (Lb.removeEventListener("focus", bb._onCanvasFocus), Lb.removeEventListener("blur", bb._onCanvasBlur), Lb.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       getInfos(PP) {
+         let JP = "Error",
+           RP = PP;
+         const AP = PP.match(uf);
+         return AP && (JP = AP[1], RP = AP[2]), [JP, RP]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2279-L2422` → after: `L1124-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1124-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1124-L1165) · [Before (L2279-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2279-L2422)

```diff
-     sb.ALPHA_DISABLE = 0, sb.ALPHA_ADD = 1, sb.ALPHA_COMBINE = 2, sb.ALPHA_SUBTRACT = 3, sb.ALPHA_MULTIPLY = 4, sb.ALPHA_MAXIMIZED = 5, sb.ALPHA_ONEONE = 6, sb.ALPHA_PREMULTIPLIED = 7, sb.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, sb.ALPHA_INTERPOLATE = 9, sb.ALPHA_SCREENMODE = 10, sb.D … [truncated]
-   },
-   44169: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Vb
-     });
-     var Yb = Qb(44132);
-     class Vb {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(bb) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = bb, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, b … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
- ... (128 more removed lines; see GitHub link above)
+     var fs = class {
+         match(PP) {
+           return "object" == typeof PP && null !== PP
+         }
+         coerce(PP, JP) {
+           var RP, AP;
+           const fP = this.getErrorPropertyFromObject(PP);
+           return fP ? JP.apply(fP) : {
+             type: this.getType(PP),
+             value: this.getValue(PP),
+             stack: null !== (RP = this.getStack(PP)) && void 0 !== RP ? RP : null === (AP = JP.syntheticException) || void 0 === AP ? void 0 : AP.stack,
+             level: this.isSeverityLevel(PP.level) ? PP.level : "error",
+             synthetic: !0
+           }
+         }
+         getType(PP) {
+ ... (26 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2424-L2452` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1167) · [Before (L2424-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2424-L2452)

```diff
-               Sb.push(Qb.samplingMode), rb.push(Qb.type), fb.push(Qb.format);
-               void 0 !== Xb[Qb.uniqueId] ? (mb.push(-1), wb.push(0)) : (Xb[Qb.uniqueId] = bb, Qb.is2DArray ? (mb.push(35866), wb.push(Qb.depth)) : Qb.isCube ? (mb.push(34067), wb.push(0)) : Qb.is3D ? (mb.push(32879), wb.push(Qb.depth)) : (mb.push(3553), wb.push(0))), this._faceIn … [truncated]
-             }
-             const Gb = {
-                 samplingModes: Sb,
-                 generateMipMaps: Lb[0].generateMipMaps,
-                 generateDepthBuffer: this._generateDepthBuffer,
-                 generateStencilBuffer: this._generateStencilBuffer,
-                 generateDepthTexture: Qb,
-                 depthTextureFormat: Vb,
-                 types: rb,
-                 formats: fb,
-                 AFb: Yb,
-                 targetTypes: mb,
-                 faceIndex: Ab,
-                 layerIndex: Fb,
- ... (13 more removed lines; see GitHub link above)
+               if (cR(RP)) return RP
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2455-L2464` → after: `L1177-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1177-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1177-L1190) · [Before (L2455-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2455-L2464)

```diff
-         } else {
-           const Lb = {};
-           if (Lb.generateDepthBuffer = this._generateDepthBuffer, Lb.generateMipMaps = this.texture?.generateMipMaps ?? !1, Lb.generateStencilBuffer = this._generateStencilBuffer, Lb.samplingMode = this.texture?.samplingMode, Lb.type = this.texture?.type, Lb.format = this.texture … [truncated]
-           else {
-             const Qb = {
-               width: this.width,
-               height: this.height,
-               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
-             };
-             bb = this._engine.createRenderTargetTexture(Qb, Lb)
+         }
+       },
+       ss = class {
+         match(PP) {
+           return FR(PP)
+         }
+         coerce(PP, JP) {
+           var RP;
+           const AP = PP.constructor.name;
+           return {
+             type: AP,
+             value: `${AP} captured as exception with keys: ${As(PP)}`,
+             stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
+             synthetic: !0
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2468-L2482` → after: `L1193-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1193-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1193-L1204) · [Before (L2468-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2468-L2482)

```diff
-         return bb
-       }
-       _swapRenderTargetWrapper(bb) {
-         if (this._textures && bb._textures)
-           for (let Lb = 0; Lb < this._textures.length; ++Lb) this._textures[Lb]._swapAndDie(bb._textures[Lb], !1), bb._textures[Lb].isReady = !0;
-         this._depthStencilTexture && bb._depthStencilTexture && (this._depthStencilTexture._swapAndDie(bb._depthStencilTexture), bb._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
-       }
-       _rebuild() {
-         const bb = this._cloneRenderTargetWrapper();
-         if (bb) {
-           if (this._depthStencilTexture) {
-             const Lb = this._depthStencilTexture.samplingMode,
-               Qb = this._depthStencilTexture.format,
-               Yb = 2 === Lb || 3 === Lb || 11 === Lb;
-             bb.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Yb, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Qb, this._depthStencilTextureLabel)
+       },
+       Ss = class {
+         match(PP) {
+           return oR(PP)
+         }
+         coerce(PP, JP) {
+           var RP;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(PP)}`,
+             stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
+             synthetic: !0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2486-L2494` → after: `L1207-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1207-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1207-L1252) · [Before (L2486-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2486-L2494)

```diff
-       }
-       releaseTextures() {
-         if (this._textures)
-           for (let bb = 0; bb < this._textures.length; ++bb) this._textures[bb].dispose();
-         this._textures = null
-       }
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
-       }
+       },
+       Gs = class {
+         match(PP) {
+           return NR(PP, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(PP)
+         }
+         isCustomEventWrappingRejection(PP) {
+           if (!FR(PP)) return !1;
+           try {
+             const JP = PP.detail;
+             return null != JP && "object" == typeof JP && "reason" in JP
+           } catch (PP) {
+             return !1
+           }
+         }
+         coerce(PP, JP) {
+           var RP;
+ ... (30 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2496-L2506` → after: `L1254-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1254-L1256) · [Before (L2496-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2496-L2506)

```diff
-   },
-   44619: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Yb
-     });
-     class Yb {
-       static get ForceFullSceneLoadingForIncremental() {
-         return Yb._ForceFullSceneLoadingForIncremental
-       }
-       static set ForceFullSceneLoadingForIncremental(bb) {
-         Yb._ForceFullSceneLoadingForIncremental = bb
+     var ys = class {
+       constructor(PP) {
+         this._entries = [], this._totalBytes = 0, this._config = vs(PP)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2508-L2509` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1258-L1259) · [Before (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2508-L2509)

```diff
-       static get ShowLoadingScreen() {
-         return Yb._ShowLoadingScreen
+       setConfig(PP) {
+         this._config = vs(PP), this._trimToMaxBytes()
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2511-L2512` → after: `L1261-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1261-L1296) · [Before (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2511-L2512)

```diff
-       static set ShowLoadingScreen(bb) {
-         Yb._ShowLoadingScreen = bb
+       add(PP) {
+         const JP = function(PP) {
+           let JP;
+           try {
+             JP = zR(PP)
+           } catch (PP) {
+             return
+           }
+           try {
+             const PP = JSON.parse(JP);
+             if (!nR(PP)) return;
+             const RP = PP,
+               AP = RP[ls],
+               fP = RP[ws];
+             if (!hR(AP) || 0 === AP.trim().length) return;
+             if (!hR(fP) && !WR(fP)) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2514-L2515` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1298-L1299) · [Before (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2514-L2515)

```diff
-       static get loggingLevel() {
-         return Yb._LoggingLevel
+       getAttachable() {
+         return this._entries.map((PP => PP.step))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2517-L2518` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1301-L1302) · [Before (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2517-L2518)

```diff
-       static set loggingLevel(bb) {
-         Yb._LoggingLevel = bb
+       clear() {
+         this._entries = [], this._totalBytes = 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2520-L2521` → after: `L1304-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1304-L1305) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2520-L2521)

```diff
-       static get CleanBoneMatrixWeights() {
-         return Yb._CleanBoneMatrixWeights
+       size() {
+         return this._entries.length
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2523-L2524` → after: `L1307-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1307-L1311) · [Before (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2523-L2524)

```diff
-       static set CleanBoneMatrixWeights(bb) {
-         Yb._CleanBoneMatrixWeights = bb
+       _trimToMaxBytes() {
+         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
+           const PP = this._entries.shift();
+           PP && (this._totalBytes -= PP.bytes)
+         }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2526-L2540` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1313) · [Before (L2526-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2526-L2540)

```diff
-     }
-     Yb._ForceFullSceneLoadingForIncremental = !1, Yb._ShowLoadingScreen = !0, Yb._CleanBoneMatrixWeights = !1, Yb._LoggingLevel = 0
-   },
-   44268: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Sb
-     });
-     var Yb = Qb(42366);
-     const Vb = new Map;
- 
-     function Hb(bb, Lb) {
-       (function(bb) {
-         return Vb.delete(bb)
-       })(bb) && Yb.d.Warn(`Extension with the name '${bb}' already exists`), Vb.set(bb, Lb)
-     }
+     };
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2543-L2545` → after: `L1316-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1316-L1318) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2543-L2545)

```diff
-       "image/ktx" !== Lb && "image/ktx2" !== Lb || (bb = ".ktx"), Vb.has(bb) || (bb.endsWith(".ies") && Hb(".ies", (async () => await Qb.e(669).then((() => Qb(57400))).then((bb => new bb._IESTextureLoader)))), bb.endsWith(".dds") && Hb(".dds", (async () => await Qb.e(667).then((( … [truncated]
-       const Yb = Vb.get(bb);
-       return Yb ? Promise.resolve(Yb(Lb)) : null
+       if (!WR(PP) || 1 / 0 === PP || -1 / 0 === PP) return JP;
+       const RP = Math.floor(PP);
+       return 0 > RP ? JP : RP
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2547-L2626` → after: `L1320-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1320-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1320-L1324) · [Before (L2547-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2547-L2626)

```diff
-   },
-   44648: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb,
-       h: () => mb
-     });
-     var Yb = Qb(44475),
-       Vb = Qb(44211),
-       Hb = Qb(40674);
-     class Sb extends Yb.c {
-       get DYb() {
-         return this._subMaterials
-       }
-       set DYb(bb) {
-         this._subMaterials = bb, this._hookArray(bb)
-       }
- ... (64 more removed lines; see GitHub link above)
+     const ps = PP => {
+       if ("string" != typeof PP) return PP;
+       try {
+         return JSON.parse(PP)
+       } catch (fP) {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2629-L2641` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1327) · [Before (L2629-L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2629-L2641)

```diff
-       dispose(bb, Lb, Qb) {
-         const Yb = this.N_();
-         if (!Yb) return;
-         if (Qb)
-           for (let Hb = 0; Hb < this.DYb.length; Hb++) {
-             const Qb = this.DYb[Hb];
-             Qb && Qb.dispose(bb, Lb)
-           }
-         const Vb = Yb.multiMaterials.indexOf(this);
-         Vb >= 0 && Yb.multiMaterials.splice(Vb, 1), super.dispose(bb, Lb)
-       }
-     }
-     let rb = !1;
+     };
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2643-L2648` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1329-L1330) · [Before (L2643-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2643-L2648)

```diff
-     function fb(bb, Lb) {
-       const Qb = new Sb(bb.name, Lb);
-       if (Qb.id = bb.id, Qb._loadedUniqueId = bb.uniqueId, Vb.e && Vb.e.AddTagsTo(Qb, bb.tags), bb.materialsUniqueIds) Qb._waitingSubMaterialsUniqueIds = bb.materialsUniqueIds;
-       else
-         for (const Yb of bb.materials) Qb.DYb.push(Lb.getLastMaterialById(Yb));
-       return Qb
+     function xs(PP) {
+       return "string" == typeof PP || PP
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2651-L2652` → after: `L1333-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1333-L1334) · [Before (L2651-L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2651-L2652)

```diff
-     function mb() {
-       rb || (rb = !0, Sb.ParseMultiMaterial = fb, (0, Hb.e)("BABYLON.MultiMaterial", Sb))
+     function Ls(PP) {
+       return "string" == typeof PP ? PP : void 0
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2654-L2672` → after: `L1336-L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1336-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L1336-L2469) · [Before (L2654-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2654-L2672)

```diff
-   },
-   44421: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
-     });
-     var Yb, Vb, Hb = Qb(40628);
-     ! function(bb) {
-       bb[bb.LOCAL = 0] = "LOCAL", bb[bb.WORLD = 1] = "WORLD", bb[bb.BONE = 2] = "BONE"
-     }(Yb || (Yb = {}));
-     class Sb {}
-     Sb.X = new Hb.l(1, 0, 0), Sb.Y = new Hb.l(0, 1, 0), Sb.Z = new Hb.l(0, 0, 1),
-       function(bb) {
-         bb[bb.X = 0] = "X", bb[bb.Y = 1] = "Y", bb[bb.Z = 2] = "Z"
-       }(Vb || (Vb = {}))
-   },
-   44178: (bb, Lb, Qb) => {
- ... (3 more removed lines; see GitHub link above)
+     const Hs = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
+       Zs = "NativeGzipValidationError",
+       ns = PP => PP.length >= 2 && 31 === PP[0] && 139 === PP[1],
+       Ds = (PP, JP) => PP === wR.GZipJS || JP === wR.GZipJS || "gzip" === JP,
+       Ts = PP => !(!PP || "object" != typeof PP) && "NotReadableError" === ("name" in PP ? String(PP.name) : "");
+     let hs;
+     const as = PP => {
+         throw wf(Zs, `Native gzip produced invalid output: ${PP}`)
+       },
+       Ys = (is = BR((function*(PP, JP) {
+         18 > PP.size && as("too-short");
+         const RP = new Uint8Array(yield PP.slice(0, 10).arrayBuffer());
+         ns(RP) && 8 === RP[2] || as("invalid-header");
+         const AP = new DataView(yield PP.slice(PP.size - 8).arrayBuffer());
+         AP.getUint32(0, !0) !== (PP => {
+           const JP = (() => {
+ ... (1118 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2674-L2679` → after: `L2471-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L2471-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L2471-L2539) · [Before (L2674-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2674-L2679)

```diff
-     var Yb = Qb(40628);
-     const Vb = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / ( … [truncated]
-       Hb = [() => 1, bb => bb.y, bb => bb.z, bb => bb.x, bb => bb.x * bb.y, bb => bb.y * bb.z, bb => 3 * bb.z * bb.z - 1, bb => bb.x * bb.z, bb => bb.x * bb.x - bb.y * bb.y],
-       Sb = (bb, Lb) => Vb[bb] * Hb[bb](Lb),
-       rb = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
-     class fb {
+     var JG = class PP {
+         constructor(PP) {
+           if (this.bytes = PP, 16 !== PP.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(JP, RP, AP, fP) {
+           if (!Number.isInteger(JP) || !Number.isInteger(RP) || !Number.isInteger(AP) || !Number.isInteger(fP) || 0 > JP || 0 > RP || 0 > AP || 0 > fP || JP > 0xffffffffffff || RP > 4095 || AP > 1073741823 || fP > 4294967295) throw new RangeError("invalid field value");
+           const sP = new Uint8Array(16);
+           return sP[0] = JP / Math.pow(2, 40), sP[1] = JP / Math.pow(2, 32), sP[2] = JP / Math.pow(2, 24), sP[3] = JP / Math.pow(2, 16), sP[4] = JP / 256, sP[5] = JP, sP[6] = 112 | RP >>> 8, sP[7] = RP, sP[8] = 128 | AP >>> 24, sP[9] = AP >>> 16, sP[10] = AP >>> 8, sP[11] = AP, s … [truncated]
+         }
+         toString() {
+           let PP = "";
+           for (let JP = 0; this.bytes.length > JP; JP++) PP = PP + (this.bytes[JP] >>> 4).toString(16) + (15 & this.bytes[JP]).toString(16), 3 !== JP && 5 !== JP && 7 !== JP && 9 !== JP || (PP += "-");
+           if (36 !== PP.length) throw new Error("Invalid UUIDv7 was generated");
+           return PP
+         }
+         clone() {
+ ... (53 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2681` → after: `L2541-L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L2541-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L2541-L5416) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2681)

```diff
-         this.preScaled = !1, this.l00 = Yb.l.Zero(), this.l1_1 = Yb.l.Zero(), this.l10 = Yb.l.Zero(), this.l11 = Yb.l.Zero(), this.l2_2 = Yb.l.Zero(), this.l2_1 = Yb.l.Zero(), this.l20 = Yb.l.Zero(), this.l21 = Yb.l.Zero(), this.l22 = Yb.l.Zero()
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
+       }
+     };
+     let sG;
+     const SG = () => GG().toString(),
+       GG = () => (sG || (sG = new RG)).generate();
+     let lG = "";
+     const wG = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let IG = null;
+     const gG = {
+       _is_supported() {
+         if (!YR(IG)) return IG;
+         if (IG = !1, uJ) try {
+           const PP = `__ph_cookie_support_${SG()}`;
+           gG._set(PP, "xyz"), IG = '"xyz"' === PG(PP), gG._remove(PP)
+         } catch (AP) {
+ ... (2860 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2683-L2687` → after: `L5418-L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5418-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5418-L5421) · [Before (L2683-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2683-L2687)

```diff
-       addLight(bb, Lb, Qb) {
-         Yb.h.jG[0].set(Lb.r, Lb.g, Lb.b);
-         const Vb = Yb.h.jG[0],
-           Hb = Yb.h.jG[1];
-         Vb.scaleToRef(Qb, Hb), Hb.scaleToRef(Sb(0, bb), Yb.h.jG[2]), this.l00.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(1, bb), Yb.h.jG[2]), this.l1_1.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(2, bb), Yb.h.jG[2]), this.l10.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(3, bb), Yb.h.jG[2] … [truncated]
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2689-L2690` → after: `L5423-L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5423-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5423-L5427) · [Before (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2689-L2690)

```diff
-       scaleInPlace(bb) {
-         this.l00.scaleInPlace(bb), this.l1_1.scaleInPlace(bb), this.l10.scaleInPlace(bb), this.l11.scaleInPlace(bb), this.l2_2.scaleInPlace(bb), this.l2_1.scaleInPlace(bb), this.l20.scaleInPlace(bb), this.l21.scaleInPlace(bb), this.l22.scaleInPlace(bb)
+       _flush() {
+         if (this._queue.length > 0) {
+           const PP = this._formatQueue();
+           for (const JP in PP) this._sendRequestSafely(PP[JP])
+         }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2692-L2693` → after: `L5429-L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5429-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5429-L5434) · [Before (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2692-L2693)

```diff
-       convertIncidentRadianceToIrradiance() {
-         this.l00.scaleInPlace(rb[0]), this.l1_1.scaleInPlace(rb[1]), this.l10.scaleInPlace(rb[2]), this.l11.scaleInPlace(rb[3]), this.l2_2.scaleInPlace(rb[4]), this.l2_1.scaleInPlace(rb[5]), this.l20.scaleInPlace(rb[6]), this.l21.scaleInPlace(rb[7]), this.l22.scaleInPlace(rb[8])
+       _sendRequestSafely(PP, JP) {
+         try {
+           this._sendRequest(PP, JP)
+         } catch (PP) {
+           eS.error(PP)
+         }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2695-L2696` → after: `L5436-L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5436-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5436-L5437) · [Before (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2695-L2696)

```diff
-       convertIrradianceToLambertianRadiance() {
-         this.scaleInPlace(1 / Math.PI)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2698-L2699` → after: `L5439-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5439-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5439-L5458) · [Before (L2698-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2698-L2699)

```diff
-       preScaleForRendering() {
-         this.preScaled = !0, this.l00.scaleInPlace(Vb[0]), this.l1_1.scaleInPlace(Vb[1]), this.l10.scaleInPlace(Vb[2]), this.l11.scaleInPlace(Vb[3]), this.l2_2.scaleInPlace(Vb[4]), this.l2_1.scaleInPlace(Vb[5]), this.l20.scaleInPlace(Vb[6]), this.l21.scaleInPlace(Vb[7]), this.l22 … [truncated]
+       _formatQueue() {
+         const PP = {},
+           JP = {};
+         BS(this._queue, (RP => {
+           var AP;
+           const fP = RP,
+             sP = ((fP ? fP.batchKey : null) || fP.url) + (fP.batchGroup ? `:${fP.batchGroup}` : "");
+           TR(PP[sP]) && (PP[sP] = Lf(Lf({}, fP), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), JP[sP] = []), null === (AP = PP[sP].data) || void 0 === AP || AP.push(fP.data), fP.callback && JP[sP].push(fP.callback)
+         }));
+         for (const RP in JP) {
+           const AP = JP[RP];
+           AP.length && (PP[RP].callback = PP => {
+ ... (4 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2701-L2702` → after: `L5460-L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5460-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5460-L5662) · [Before (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2701-L2702)

```diff
-       updateFromArray(bb) {
-         return Yb.l.FromArrayToRef(bb[0], 0, this.l00), Yb.l.FromArrayToRef(bb[1], 0, this.l1_1), Yb.l.FromArrayToRef(bb[2], 0, this.l10), Yb.l.FromArrayToRef(bb[3], 0, this.l11), Yb.l.FromArrayToRef(bb[4], 0, this.l2_2), Yb.l.FromArrayToRef(bb[5], 0, this.l2_1), Yb.l.FromArrayTo … [truncated]
+     };
+     const QI = ["retriesPerformedSoFar"];
+     var CI = class {
+         constructor(PP) {
+           this._instance = PP, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!TR(bJ) && "onLine" in bJ.navigator) {
+             if (this._areWeOnline = bJ.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, ES(bJ, "online", this._onlineListener), ES(bJ, "offline", this._offlineListener)
+           }
+         }
+ ... (187 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2704-L2705` → after: `L5664-L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5664-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5664-L5704) · [Before (L2704-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2704-L2705)

```diff
-       updateFromFloatsArray(bb) {
-         return Yb.l.FromFloatsToRef(bb[0], bb[1], bb[2], this.l00), Yb.l.FromFloatsToRef(bb[3], bb[4], bb[5], this.l1_1), Yb.l.FromFloatsToRef(bb[6], bb[7], bb[8], this.l10), Yb.l.FromFloatsToRef(bb[9], bb[10], bb[11], this.l11), Yb.l.FromFloatsToRef(bb[12], bb[13], bb[14], this. … [truncated]
+       constructor(PP, JP, RP) {
+         var AP;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new bI, this._sessionHasBeenIdleTooLong = (PP, JP) => !(!mR(PP) || ! … [truncated]
+         if ("always" === PP.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = PP.config, this._persistence = PP.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = JP || SG, this._w … [truncated]
+         const fP = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * UR(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, VI.createLogger("session_idle_timeout_seconds"), 1800), PP.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + fP + "_window_id", this._primary_window_exists_storage_key = "ph_" + fP + "_primary_window_exists", this._canUseSessionStorage()) {
+           const PP = iG._parse(this._window_id_storage_key),
+             JP = iG._parse(this._primary_window_exists_storage_key);
+           PP && !JP ? this._windowId = PP : iG._remove(this._window_id_storage_key), iG._set(this._primary_window_exists_storage_key, !0)
+         }(null === (AP = this._config.bootstrap) || void 0 === AP ? void 0 : AP.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2707-L2708` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5706-L5709) · [Before (L2707-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2707-L2708)

```diff
-       static FromArray(bb) {
-         return (new fb).updateFromArray(bb)
+       _useCrossTabRefreshHardening() {
+         var PP;
+         const JP = null === (PP = this._config) || void 0 === PP ? void 0 : PP.persistence_save_debounce_ms;
+         return mR(JP) && JP > 0
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2710-L2712` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5711-L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5711-L5712) · [Before (L2710-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2710-L2712)

```diff
-       static FromPolynomial(bb) {
-         const Lb = new fb;
-         return Lb.l00 = bb.xx.scale(.376127).add(bb.yy.scale(.376127)).add(bb.zz.scale(.376126)), Lb.l1_1 = bb.y.scale(.977204), Lb.l10 = bb.z.scale(.977204), Lb.l11 = bb.x.scale(.977204), Lb.l2_2 = bb.xy.scale(1.16538), Lb.l2_1 = bb.yz.scale(1.16538), Lb.l20 = bb.zz.scale(1.3456 … [truncated]
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(EP) : (this._persistence.flush(), this._persistence.load())
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2714-L2717` → after: `L5714-L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5714-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5714-L5721) · [Before (L2714-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2714-L2717)

```diff
-     }
-     class mb {
-       constructor() {
-         this.x = Yb.l.Zero(), this.y = Yb.l.Zero(), this.z = Yb.l.Zero(), this.xx = Yb.l.Zero(), this.yy = Yb.l.Zero(), this.zz = Yb.l.Zero(), this.xy = Yb.l.Zero(), this.yz = Yb.l.Zero(), this.zx = Yb.l.Zero()
+       _flushPendingActivityTimestamp() {
+         var PP;
+         if (YR(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, JP, RP] = this._getSessionId();
+         JP === this._sessionId && RP === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [EP]: [this._sessionActivityTimestamp, null !== (PP = this._sessionId) && void 0 !== PP ? PP : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2719-L2720` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5723-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5723-L5725) · [Before (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2719-L2720)

```diff
-       get preScaledHarmonics() {
-         return this._harmonics || (this._harmonics = fb.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
+       _freshestActivityTimestamp() {
+         const [PP] = this._getSessionId(), JP = mR(PP) ? PP : 0, RP = mR(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(JP, RP)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2722-L2725` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5727-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5727-L5728) · [Before (L2722-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2722-L2725)

```diff
-       addAmbient(bb) {
-         Yb.h.jG[0].vYb(bb.r, bb.g, bb.b);
-         const Lb = Yb.h.jG[0];
-         this.xx.addInPlace(Lb), this.yy.addInPlace(Lb), this.zz.addInPlace(Lb)
+       _isSessionIdleAfterCrossTabRefresh(PP) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(PP, this._freshestActivityTimestamp())
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2727-L2728` → after: `L5730-L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5730-L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5730-L5732) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2727-L2728)

```diff
-       scaleInPlace(bb) {
-         this.x.scaleInPlace(bb), this.y.scaleInPlace(bb), this.z.scaleInPlace(bb), this.xx.scaleInPlace(bb), this.yy.scaleInPlace(bb), this.zz.scaleInPlace(bb), this.yz.scaleInPlace(bb), this.zx.scaleInPlace(bb), this.xy.scaleInPlace(bb)
+       _getSessionId() {
+         const PP = this._persistence.props[EP];
+         return HR(PP) && 2 === PP.length && PP.push(PP[0]), PP || [0, null, 0]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2730-L2731` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5734-L5735) · [Before (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2730-L2731)

```diff
-       updateFromHarmonics(bb) {
-         return this._harmonics = bb, this.x.qD(bb.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.qD(bb.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.qD(bb.l10), this.z.scaleInPlace(1.02333), this.xx.qD(bb.l00), Yb.h.jG[0].qD(bb.l20).scaleInPlace(.24770 … [truncated]
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2733-L2734` → after: `L5737-L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5737-L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5737-L5768) · [Before (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2733-L2734)

```diff
-       static FromHarmonics(bb) {
-         return (new mb).updateFromHarmonics(bb)
+       setBootstrapSessionId(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const RP = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const RP = (PP => {
+               const JP = PP.replace(/-/g, "");
+               if (32 !== JP.length) throw new Error("Not a valid UUID");
+               if ("7" !== JP[12]) throw new Error("Not a UUIDv7");
+               return parseInt(JP.substring(0, 12), 16)
+             })(PP);
+             return RP > JP + 6e4 ? void VI.error("Bootstrap sessionID cannot be in the future") : RP
+           } catch (PP) {
+             return void VI.error("Invalid sessionID in bootstrap", PP)
+           }
+         }(PP);
+ ... (16 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2736-L2738` → after: `L5770-L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5770-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5770-L5839) · [Before (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2736-L2738)

```diff
-       static FromArray(bb) {
-         const Lb = new mb;
-         return Yb.l.FromArrayToRef(bb[0], 0, Lb.x), Yb.l.FromArrayToRef(bb[1], 0, Lb.y), Yb.l.FromArrayToRef(bb[2], 0, Lb.z), Yb.l.FromArrayToRef(bb[3], 0, Lb.xx), Yb.l.FromArrayToRef(bb[4], 0, Lb.yy), Yb.l.FromArrayToRef(bb[5], 0, Lb.zz), Yb.l.FromArrayToRef(bb[6], 0, Lb.yz), Yb … [truncated]
+       checkAndGetSessionAndWindowId() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const AP = JP || (new Date).getTime(),
+           fP = this._sessionId;
+         if (RP) this._lastCookieSyncTimestamp = AP;
+         else if (YR(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > AP || AP - this._lastCookieSyncTimestamp >= 1e3) {
+           var sP, SP;
+           null === (sP = (SP = this._persistence).syncCookieProperties) || void 0 === sP || sP.call(SP), this._lastCookieSyncTimestamp = AP
+         }
+         let [, GP, lP] = this._getSessionId();
+         const wP = !TR(fP) && GP !== fP,
+           IP = this._freshestActivityTimestamp();
+         let gP = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2741-L2759` → after: `L5864-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5864-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5864-L5872) · [Before (L2741-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2741-L2759)

```diff
-   },
-   44630: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => ob,
-       h: () => Ib
-     });
-     var Yb = Qb(44185),
-       Vb = Qb(40655),
-       Hb = Qb(40628),
-       Sb = Qb(44337),
-       rb = Qb(44613),
-       fb = Qb(44639),
-       mb = Qb(44333),
-       Ab = Qb(44495),
-       Fb = Qb(44326);
-     class wb {
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Rg(PP, JP) {
+       let RP = `$survey_${JP}/${PP.id}`;
+       return PP.current_iteration && PP.current_iteration > 0 && (RP = `$survey_${JP}/${PP.id}/${PP.current_iteration}`), RP
+     }
+ 
+     function Ag(PP) {
+       var JP;
+       return !!(null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.events) || void 0 === JP || null === (JP = JP.values) || void 0 === JP ? void 0 : JP.length)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2761-L2770` → after: `L5874-L5905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5874-L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5874-L5905) · [Before (L2761-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2761-L2770)

```diff
-     var Xb, Gb, Tb, kb = Qb(44066),
-       ib = Qb(44260),
-       ab = Qb(44508),
-       lb = Qb(40749),
-       Nb = Qb(40630),
-       sb = Qb(44421),
-       xb = Qb(42366),
-       zb = Qb(44189),
-       Pb = Qb(44085),
-       gb = Qb(40674);
+     const fg = (PP, JP) => {
+         if (!(PP => {
+             try {
+               new RegExp(PP)
+             } catch (PP) {
+               return !1
+             }
+             return !0
+           })(JP)) return !1;
+         try {
+           return new RegExp(JP).test(PP)
+         } catch (PP) {
+           return !1
+         }
+       },
+       sg = PP => PP.toLowerCase(),
+ ... (16 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2773` → after: `L5908-L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5908-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5908-L5914) · [Before (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2773)

```diff
-       return bb - Math.floor(bb / Lb) * Lb
+       return !PP || Object.entries(PP).every((PP => {
+         let [RP, AP] = PP;
+         const fP = null == JP ? void 0 : JP[RP];
+         if (null == fP) return !1;
+         const sP = Sg[AP.operator];
+         return !!sP && sP(AP.values.map(String), [String(fP)])
+       }))
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2777-L2807` → after: `L5918-L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5918-L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5918-L5922) · [Before (L2777-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2777-L2807)

```diff
-       bb instanceof Float32Array ? Hb.c.FromArrayToRef(bb, Lb, Qb) : Qb.vYb((0, ib.c)(bb[Lb]), (0, ib.c)(bb[Lb + 1]), (0, ib.c)(bb[Lb + 2]), (0, ib.c)(bb[Lb + 3]), (0, ib.c)(bb[Lb + 4]), (0, ib.c)(bb[Lb + 5]), (0, ib.c)(bb[Lb + 6]), (0, ib.c)(bb[Lb + 7]), (0, ib.c)(bb[Lb + 8]), ( … [truncated]
-     }
- 
-     function Kb(bb, Lb, Qb, Yb, Vb, rb, fb, mb, Ab) {
-       const Fb = Qb.texture,
-         wb = Fb?.getInternalTexture(),
-         Xb = wb?._bufferView;
-       if (!(Xb instanceof Float32Array) && !(Xb instanceof Uint16Array)) return xb.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
-       const Gb = Fb.getSize(),
-         Tb = function(bb, Lb) {
-           const Qb = bb.y - bb.x + 1,
-             Yb = Lb * bb.w / Qb,
-             Vb = Yb < 1 ? 0 : 1,
-             Hb = Qb - Vb;
-           let Sb = Jb(Yb - Math.floor(Yb), 1) * Hb;
-           return Sb = Jb(Sb + bb.z, Hb), Math.floor(Sb) + bb.x + Vb
- ... (15 more removed lines; see GitHub link above)
+       return el({
+         distinct_id: PP,
+         userPropertiesToSet: JP,
+         userPropertiesToSetOnce: RP
+       })
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2809-L2816` → after: `L5924-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5924-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5924-L5930) · [Before (L2809-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2809-L2816)

```diff
-     class pb {
-       constructor() {
-         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Hb.l.Zero(), this.subDiv = {
-           max: 1,
-           X: 1,
-           Y: 1,
-           Z: 1
-         }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
+     const wg = "custom",
+       Ig = "i.posthog.com",
+       gg = /^\/static\//,
+       jg = ["/s/", "/e/", "/i/"];
+     var vg = class {
+       constructor(PP) {
+         this._regionCache = {}, this.instance = PP
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2818-L2821` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5932-L5934) · [Before (L2818-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2818-L2821)

```diff
-     }
-     class Mb {
-       constructor() {
-         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new pb, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
+       get apiHost() {
+         const PP = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === PP ? "https://us.i.posthog.com" : PP
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2823-L2824` → after: `L5936-L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5936-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5936-L5940) · [Before (L2823-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2823-L2824)

```diff
-     }
-     let ob = (() => {
+       get flagsApiHost() {
+         const PP = this.instance.config.flags_api_host;
+         return PP ? PP.trim().replace(/\/$/, "") : this.apiHost
+       }
+       get uiHost() {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2826-L3037` → after: `L5942-L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5942-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5942-L5975) · [Before (L2826-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L2826-L3037)

```diff
-         let Lb, wb = fb.i,
-           Xb = [];
-         return bb = class extends wb {
-           static get BILLBOARDMODE_NONE() {
-             return fb.i.BILLBOARDMODE_NONE
-           }
-           static get BILLBOARDMODE_X() {
-             return fb.i.BILLBOARDMODE_X
-           }
-           static get BILLBOARDMODE_Y() {
-             return fb.i.BILLBOARDMODE_Y
-           }
-           static get BILLBOARDMODE_Z() {
-             return fb.i.BILLBOARDMODE_Z
-           }
-           static get BILLBOARDMODE_ALL() {
- ... (196 more removed lines; see GitHub link above)
+         let JP = null === (PP = this.instance.config.ui_host) || void 0 === PP ? void 0 : PP.replace(/\/$/, "");
+         return JP || (JP = this.apiHost.replace(`.${Ig}`, ".posthog.com")), "https://app.posthog.com" === JP ? "https://us.posthog.com" : JP
+       }
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : wg), this._regionCache[this.apiHost]
+       }
+       _staticAssetHostOverride(PP) {
+         if (!gg.test(PP)) return;
+         const JP = this.instance.config.asset_host;
+         return "string" == typeof JP && JP.trim().replace(/\/$/, "") || void 0
+       }
+       _urlKey(PP) {
+         const JP = dl(PP);
+         return JP ? JP.protocol + "//" + JP.host + JP.pathname : void 0
+       }
+       _prepareEndpoint(PP, JP, RP) {
+ ... (18 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3039` → after: `L5977-L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5977-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L5977-L6039) · [Before (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3039)

```diff
-           constructor(Lb) {
+         }
+         return AP
+       }
+       isIngestionEndpoint(PP) {
+         const JP = this._ingestionEndpoints,
+           RP = this._urlKey(PP);
+         return (null == JP ? void 0 : JP.apiHost) === this.apiHost && JP.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!RP && JP.urls.has(RP)
+       }
+       endpointFor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (JP && (JP = "/" === JP[0] ? JP : `/${JP}`), "ui" === PP) return this._prepareEndpoint(PP, JP, this.uiHost + JP);
+         if ("flags" === PP) return this._prepareEndpoint(PP, JP, this.flagsApiHost + JP);
+         if ("assets" === PP) {
+           const RP = this._staticAssetHostOverride(JP);
+           if (RP) return this._prepareEndpoint(PP, JP, `${RP}${JP}`)
+         }
+ ... (47 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3041-L3099` → after: `L6041-L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6041-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6041-L6061) · [Before (L3041-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3041-L3099)

```diff
-             let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             switch (super(Lb, Yb, !1), Qb = this, this._internalAbstractMeshDataInfo = new Mb, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = bb.CULLINGSTRATEGY … [truncated]
-                 lods: null,
-                 actions: null,
-                 o_: null
-               }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Vb.c, this._onCollisionPositionChange = function(bb, Lb) {
-                 let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                 Lb.subtractToRef(Qb._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, Qb._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Qb._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() … [truncated]
-               }, Yb = this.N_(), this.layerMask = Yb.defaultRenderableLayerMask, Yb.Mrb(this), this._resyncLightSources(), this._uniformBuffer = new Fb.b(this.N_().MG(), void 0, void 0, Lb, !this.N_().MG().isWebGPU), this._buildUniformLayout(), Yb.performancePriority) {
-               case 2:
-                 this.EG = !0;
-               case 1:
-                 this.oG = !0, this.CT = !1
-             }
-           }
-           _buildUniformLayout() {
- ... (43 more removed lines; see GitHub link above)
+             null === (PP = GR.__PosthogExtensions__) || void 0 === PP || null === (PP = PP.integrations) || void 0 === PP || null === (PP = PP[fP]) || void 0 === PP || PP.start(this._instance)
+           })), !sP && (null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (RP = RP.integrations) || void 0 === RP ? void 0 : RP[fP]) && (null === (AP = GR.__PosthogExtensions__) || void 0 === AP || null === (AP = AP.integrations) || void 0 === AP || null === (A … [truncated]
+         }
+       }
+     };
+     const ng = "autocapture",
+       Dg = "featureFlags",
+       Tg = "logs",
+       hg = "surveys";
+     var ag = class {
+         constructor(PP) {
+           this._instance = PP
+         }
+         initialize() {}
+         get(PP) {
+           const JP = this._instance.persistence;
+ ... (5 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3101-L3110` → after: `L6063-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6063-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6063-L6085) · [Before (L3101-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3101-L3110)

```diff
-           _resyncLightSource(bb) {
-             const Lb = bb.isEnabled() && bb.canAffectMesh(this),
-               Qb = this._lightSources.indexOf(bb);
-             let Yb = !1;
-             if (-1 === Qb) {
-               if (!Lb) return;
-               this._lightSources.push(bb)
-             } else {
-               if (Lb) return;
-               Yb = !0, this._lightSources.splice(Qb, 1)
+           return RP
+         }
+         set(PP, JP) {
+           var RP;
+           null === (RP = this._instance.persistence) || void 0 === RP || RP.register("string" == typeof PP ? {
+             [PP]: JP
+           } : PP)
+         }
+         remove(PP) {
+           var JP;
+           null === (JP = this._instance.persistence) || void 0 === JP || JP.unregister(PP)
+         }
+       },
+       Yg = class {
+         constructor(PP) {
+           this.instance = PP, this._logger = eS, this.kv = new ag(PP), this.onEvent = PP => ow(this.instance._addCaptureHook(((JP, RP) => {
+ ... (7 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3112-L3125` → after: `L6087-L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6087-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6087-L6092) · [Before (L3112-L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3112-L3125)

```diff
-             this._markSubMeshesAsLightDirty(Yb)
-           }
-           _unBindEffect() {
-             for (const bb of this.bC) bb.setEffect(null)
-           }
-           _removeLightSource(bb, Lb) {
-             const Qb = this._lightSources.indexOf(bb); - 1 !== Qb && (this._lightSources.splice(Qb, 1), this._markSubMeshesAsLightDirty(Lb))
-           }
-           _markSubMeshesAsDirty(bb) {
-             if (this.bC)
-               for (const Lb of this.bC)
-                 for (let Qb = 0; Qb < Lb._drawWrappers.length; ++Qb) {
-                   const Yb = Lb._drawWrappers[Qb];
-                   Yb && Yb.defines && Yb.defines.markAllAsDirty && bb(Yb.defines)
+           }))), this.onRemoteConfig = PP => {
+             const JP = JP => {
+                 try {
+                   PP(JP)
+                 } catch (PP) {
+                   this._logger.error("Browser extension remote config listener failed", PP)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3128-L3224` → after: `L6098-L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6098-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6098-L6116) · [Before (L3128-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3128-L3224)

```diff
-           _markSubMeshesAsLightDirty() {
-             let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             this._markSubMeshesAsDirty((Lb => Lb.markAsLightDirty(bb)))
-           }
-           _markSubMeshesAsAttributesDirty() {
-             this._markSubMeshesAsDirty((bb => bb.markAsAttributesDirty()))
-           }
-           _markSubMeshesAsMiscDirty() {
-             this._markSubMeshesAsDirty((bb => bb.markAsMiscDirty()))
-           }
-           qHb(bb) {
-             return this._currentRenderId = Number.MAX_VALUE, super.qHb(bb), this._isDirty = !0, this
-           }
-           resetDrawCache(bb) {
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (this.bC)
- ... (81 more removed lines; see GitHub link above)
+         }
+         get logger() {
+           return this._logger
+         }
+         get distinctId() {
+           return this.instance.get_distinct_id()
+         }
+         get anonymousId() {
+           var PP;
+           return null !== (PP = this.instance.get_property("$device_id")) && void 0 !== PP ? PP : this.distinctId
+         }
+         get deviceId() {
+           const PP = this.instance.get_property(hP);
+           return "string" == typeof PP ? PP : void 0
+         }
+         get library() {
+ ... (3 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3226-L3231` → after: `L6118-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6118-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6118-L6142) · [Before (L3226-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3226-L3231)

```diff
-           calcMovePOV(bb, Lb, Qb) {
-             const Yb = new Hb.c;
-             (this.rotationQuaternion ? this.rotationQuaternion : Hb.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Yb);
-             const Vb = Hb.l.Zero(),
-               Sb = this.definedFacingForward ? -1 : 1;
-             return Hb.l.TransformCoordinatesFromFloatsToRef(bb * Sb, Lb, Qb * Sb, Yb, Vb), Vb
+         }
+         get initialPersonProperties() {
+           var PP, JP;
+           return null !== (PP = null === (JP = this.instance.persistence) || void 0 === JP ? void 0 : JP.get_initial_props()) && void 0 !== PP ? PP : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var PP, JP, RP, AP, fP;
+             const sP = null === (PP = this.instance.sessionManager) || void 0 === PP ? void 0 : PP.checkAndGetSessionAndWindowId(!0);
+             return {
+               sessionId: null !== (JP = null == sP ? void 0 : sP.sessionId) && void 0 !== JP ? JP : "",
+               windowId: null !== (RP = null == sP ? void 0 : sP.windowId) && void 0 !== RP ? RP : "",
+               sessionStartTimestamp: null !== (AP = null == sP ? void 0 : sP.sessionStartTimestamp) && void 0 !== AP ? AP : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3233-L3234` → after: `L6144-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6144-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6144-L6168) · [Before (L3233-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3233-L3234)

```diff
-           rotatePOV(bb, Lb, Qb) {
-             return this.rotation.addInPlace(this.calcRotatePOV(bb, Lb, Qb)), this
+         }
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
+         }
+         get canCapture() {
+           return ZR(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
+         }
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(PP) {
+           let JP;
+           switch (PP) {
+             case Dg:
+             case "featureFlagsCommon":
+               JP = this.instance.featureFlags;
+ ... (9 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3236-L3238` → after: `L6170-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6170-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6170-L6440) · [Before (L3236-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3236-L3238)

```diff
-           calcRotatePOV(bb, Lb, Qb) {
-             const Yb = this.definedFacingForward ? 1 : -1;
-             return new Hb.l(bb * Yb, Lb, Qb * Yb)
+           return JP
+         }
+         capture(PP, JP, RP) {
+           RP ? this.instance.capture(PP, JP, {
+             timestamp: RP.timestamp,
+             uuid: RP.uuid,
+             $set: RP.set,
+             $set_once: RP.setOnce
+           }) : this.instance.capture(PP, JP)
+         }
+         registerDynamicEventProperties(PP) {
+           return ow(this.instance._registerExtensionEventProperties(PP))
+         }
+         sendRequest(PP) {
+           var JP = this;
+           return BR((function*(PP) {
+ ... (255 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3240-L3243` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6442-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6442-L6503) · [Before (L3240-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3240-L3243)

```diff
-           _refreshBoundingInfo(bb, Lb) {
-             if (bb) {
-               const Qb = (0, ab.g)(bb, 0, this.getTotalVertices(), Lb);
-               this._boundingInfo ? this._boundingInfo.reConstruct(Qb.minimum, Qb.maximum) : this._boundingInfo = new Ab.b(Qb.minimum, Qb.maximum)
+           return this._init(JP, RP, AP)
+         }
+         _init(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             RP = arguments.length > 2 ? arguments[2] : void 0;
+           var AP, fP, SP;
+           const GP = hR(PP) ? PP.trim() : "";
+           if (!GP) return eS.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var lP;
+           if (this.__loaded) return GP !== (null === (lP = this.config) || void 0 === lP ? void 0 : lP.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = Qg(JP.defaults), JP.debug = this._checkLocalStorageForDebug(JP.debug), this._originalUserConfig = JP, this._triggered_notifs = [], JP.person_profiles ? this._initialPersonProfilesConfig = JP.person_profiles : JP.process_person && (this. … [truncated]
+           const wP = Qg(JP.defaults),
+             IP = Mg(JP),
+             gP = QS({}, wP, IP, {
+               name: RP,
+               token: GP
+ ... (46 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3269-L3326` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6506-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6506-L6545) · [Before (L3269-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3269-L3326)

```diff
-           _getData(Lb, Qb) {
-             let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sb.j.PositionKind;
-             const Vb = Lb.cache,
-               rb = bb => {
-                 if (Vb) {
-                   const Lb = Vb._vertexData || (Vb._vertexData = {});
-                   return Lb[bb] || this.copyVerticesData(bb, Lb), Lb[bb]
-                 }
-                 return this.getVerticesData(bb)
-               };
-             if (Qb || (Qb = rb(Yb)), !Qb) return null;
-             Vb ? (Vb._outputData ? Vb._outputData.set(Qb) : Vb._outputData = new Float32Array(Qb), Qb = Vb._outputData) : (Lb.applyMorph && this.morphTargetManager || Lb.applySkeleton && this.skeleton || Lb.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) … [truncated]
-               let Yb;
-               switch (Lb) {
-                 case Sb.j.PositionKind:
-                   Yb = bb => bb.getPositions();
- ... (42 more removed lines; see GitHub link above)
+           if (pP) this.register_once({
+             distinct_id: aJ,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const PP = this.config.get_device_id(SG());
+             this.register_once({
+               distinct_id: PP,
+               $device_id: PP
+             }, ""), this.persistence.set_property(LJ, dJ)
+           }
+           return ES(bJ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), ES(bJ, "pageshow", (() => {
+             var PP;
+             this._isPageUnloading = !1, this._isShutdown || null === (PP = this._retryQueue) || void 0 === PP || PP.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3329-L3337` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6548-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6548-L6579) · [Before (L3329-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3329-L3337)

```diff
-             if (!mb && Lb.applySkeleton && this.skeleton) {
-               const Lb = rb(Sb.j.MatricesIndicesKind),
-                 Vb = rb(Sb.j.MatricesWeightsKind);
-               if (Vb && Lb) {
-                 const Hb = this.numBoneInfluencers > 4,
-                   fb = Hb ? rb(Sb.j.MatricesIndicesExtraKind) : null,
-                   mb = Hb ? rb(Sb.j.MatricesWeightsExtraKind) : null,
-                   Ab = this.skeleton.getTransformMatrices(this);
-                 bb._ApplySkeleton(Qb, Yb, Ab, Lb, Vb, fb, mb)
+           }))) : this._extensions.push(PP)
+         }
+         _enrollFeatureFlags() {
+           var JP, RP, AP, fP = this;
+           const sP = null !== (JP = null === (RP = this.config.__extensionClasses) || void 0 === RP ? void 0 : RP.featureFlags) && void 0 !== JP ? JP : null === (AP = PP.__defaultExtensionClasses) || void 0 === AP ? void 0 : AP.featureFlags;
+           var SP, GP, lP;
+           if (sP)
+             if (this.featureFlags && this.featureFlags instanceof sP || (null === (SP = this._featureFlagsReloadingUnsubscribe) || void 0 === SP || SP.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new sP(this)), ZR(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const PP = this.featureFlags;
+                 BR((function*() {
+                   try {
+                     yield PP.setup(fP._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3340-L3377` → after: `L6603-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6603-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6603-L6614) · [Before (L3340-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3340-L3377)

```diff
-             if (!1 !== Lb.updatePositionsArray && Yb === Sb.j.PositionKind) {
-               const bb = this._internalAbstractMeshDataInfo._positions || [],
-                 Lb = bb.length;
-               if (bb.length = Qb.length / 3, Lb < bb.length)
-                 for (let Qb = Lb; Qb < bb.length; Qb++) bb[Qb] = new Hb.l;
-               for (let Yb = 0, Vb = 0; Yb < bb.length; Yb++, Vb += 3) bb[Yb].vYb(Qb[Vb], Qb[Vb + 1], Qb[Vb + 2]);
-               this._internalAbstractMeshDataInfo._positions = bb
-             }
-             return Qb
-           }
-           getNormalsData() {
-             let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-               Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             return this._getData({
-               applySkeleton: bb,
-               applyMorph: Lb,
- ... (22 more removed lines; see GitHub link above)
+           })), this._processInitTaskQueue(fP, RP)
+         }
+         _processInitTaskQueue(PP, JP) {
+           for (; PP.length > 0;) {
+             if (this.config.__preview_deferred_init_extensions && performance.now() - JP >= 30 && PP.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
+               this._extensionInitTimeout = void 0, this._processInitTaskQueue(PP, JP)
+             }), 0));
+             const RP = PP.shift();
+             if (RP) try {
+               RP()
+             } catch (PP) {
+               eS.error("Error initializing extension:", PP)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3387-L3405` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6617-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6617-L6630) · [Before (L3387-L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3387-L3405)

```diff
-           isCompletelyInFrustum(bb) {
-             return this.W9().isCompletelyInFrustum(bb)
-           }
-           QFb(bb) {
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               Qb = arguments.length > 2 ? arguments[2] : void 0;
-             const Yb = this.W9(),
-               Vb = bb.W9();
-             if (Yb.intersects(Vb, Lb)) return !0;
-             if (Qb)
-               for (const Hb of this.getChildMeshes())
-                 if (Hb.QFb(bb, Lb, !0)) return !0;
-             return !1
-           }
-           intersectsPoint(bb) {
-             return this.W9().intersectsPoint(bb)
- ... (3 more removed lines; see GitHub link above)
+           const RP = Math.round(performance.now() - JP);
+           this.register_for_session({
+             [iJ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [WJ]: RP
+           }), this.config.__preview_deferred_init_extensions && eS.info(`PostHog extensions initialized (${RP}ms)`)
+         }
+         _onRemoteConfig(PP) {
+           if (!uJ || !uJ.body) return eS.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(PP)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = PP), this._lastRemoteConfig = PP, this.compression = void 0, PP.ok) {
+             var JP;
+             const RP = PP.config;
+             RP.supportedCompression && !this.config.disable_compression && (this.compression = jR(RP.supportedCompression, Hw.GZipJS) ? Hw.GZipJS : jR(RP.supportedCompression, Hw.Base64) ? Hw.Base64 : void 0), (null === (JP = RP.analytics) || void 0 === JP ? void 0 : JP.endpoint) … [truncated]
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3407-L3408` → after: `L6632-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6632-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6632-L6643) · [Before (L3407-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3407-L3408)

```diff
-           set checkCollisions(bb) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = bb
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : BJ
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", PP), this._extensions.forEach((JP => {
+             var RP;
+             return null === (RP = JP.onRemoteConfig) || void 0 === RP ? void 0 : RP.call(JP, PP)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (PP) {
+             eS.critical("`loaded` function failed", PP)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3410-L3411` → after: `L6645-L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6645-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6645-L6648) · [Before (L3410-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3410-L3411)

```diff
-           get collider() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collider
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == PR ? void 0 : PR.hostname)) {
+             const PP = PR.hostname,
+               JP = this.config.internal_or_test_user_hostname;
+             ("string" == typeof JP ? PP === JP : JP.test(PP)) && this.setInternalOrTestUser()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3413-L3425` → after: `L6650-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6650-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6650-L6733) · [Before (L3413-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3413-L3425)

```diff
-           moveWithCollisions(bb) {
-             let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-             this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
-             const Qb = this.N_().collisionCoordinator;
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = Qb.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, Qb.getNewPositi … [truncated]
-           }
-           _collideForSubMesh(bb, Lb, Qb) {
-             if (this._generatePointsArray(), !this._positions) return this;
-             if (!bb._lastColliderWorldVertices || !bb._lastColliderTransformMatrix.equals(Lb)) {
-               bb._lastColliderTransformMatrix = Lb.clone(), bb._lastColliderWorldVertices = [], bb._trianglePlanes = [];
-               const Qb = bb.verticesStart,
-                 Yb = bb.verticesStart + bb.verticesCount;
-               for (let Vb = Qb; Vb < Yb; Vb++) bb._lastColliderWorldVertices.push(Hb.l.TransformCoordinates(this._positions[Vb], Lb))
+           this.config.capture_pageview && setTimeout((() => {
+             (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
+           }), 1), this._remoteConfigLoader = new Kw(this), this._remoteConfigLoader.load()
+         }
+         _start_queue_if_opted_in() {
+           var PP;
+           this.is_capturing() && this.config.request_batching && (null === (PP = this._requestQueue) || void 0 === PP || PP.enable())
+         }
+         _dom_loaded() {
+           this.is_capturing() && KS(this.__request_queue, (PP => this._send_retriable_request(PP))), this.__request_queue = [], this._start_queue_if_opted_in()
+         }
+         _handle_unload() {
+           var PP, JP, RP, AP, fP, sP;
+           this._isPageUnloading = !0, null === (PP = this.surveys) || void 0 === PP || null === (JP = PP.handlePageUnload) || void 0 === JP || JP.call(PP), null === (RP = this.metrics) || void 0 === RP || RP.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapture … [truncated]
+             transport: "sendBeacon"
+           })
+ ... (68 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3429-L3434` → after: `L6736-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6736-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6736-L6754) · [Before (L3429-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3429-L3434)

```diff
-           _processCollisionsForSubMeshes(bb, Lb) {
-             const Qb = this._scene.getCollidingSubMeshCandidates(this, bb),
-               Yb = Qb.length;
-             for (let Vb = 0; Vb < Yb; Vb++) {
-               const Hb = Qb.data[Vb];
-               Yb > 1 && !Hb._checkCollision(bb) || this._collideForSubMesh(Hb, Lb, bb)
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: OP,
+             persistenceKey: rP,
+             cookieName: "_fbp",
+             pattern: eg,
+             register: (PP, JP) => {
+               var RP;
+               return null === (RP = this.persistence) || void 0 === RP ? void 0 : RP.register({
+                 [rP]: {
+                   value: PP,
+                   delivered: JP
+                 }
+               })
+             },
+ ... (3 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3450-L3470` → after: `L6757-L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6757-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6757-L6857) · [Before (L3450-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3450-L3470)

```diff
-           intersects(bb, Lb, Qb) {
-             let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Vb = arguments.length > 4 ? arguments[4] : void 0,
-               Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-             const rb = new mb.d,
-               fb = this.getClassName(),
-               Ab = "InstancedLinesMesh" === fb || "LinesMesh" === fb || "GreasedLineMesh" === fb ? this.intersectionThreshold : 0,
-               Fb = this.W9();
-             if (!this.bC) return rb;
-             if (!Sb && (!bb.intersectsSphere(Fb.tAb, Ab) || !bb.intersectsBox(Fb.boundingBox, Ab))) return rb;
-             if (Yb) return rb.hit = !Sb, rb.pickedMesh = Sb ? null : this, rb.distance = Sb ? 0 : Hb.l.Distance(bb.origin, Fb.tAb.center), rb.subMeshId = 0, rb;
-             if (!this._generatePointsArray()) return rb;
-             let wb = null;
-             const Xb = this._scene.getIntersectingSubMeshCandidates(this, bb),
-               Gb = Xb.length;
-             let Tb = !1;
- ... (5 more removed lines; see GitHub link above)
+         }
+         _getPersistedMetaIdentifier(PP) {
+           var JP;
+           const RP = null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.get_property(PP.persistenceKey);
+           return hR(RP) && PP.pattern.test(RP) ? {
+             value: RP,
+             delivered: !1
+           } : nR(RP) && hR(RP.value) && PP.pattern.test(RP.value) ? {
+             value: RP.value,
+             delivered: !0 === RP.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(PP, JP, RP) {
+           return JP === (null == RP ? void 0 : RP.value) ? {
+             value: JP,
+             pending: !RP.delivered
+ ... (85 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3473-L3517` → after: `L6876-L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6876-L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6876-L6895) · [Before (L3473-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3473-L3517)

```diff
-             if (!Tb) return rb.hit = !0, rb.pickedMesh = this, rb.distance = Hb.l.Distance(bb.origin, Fb.tAb.center), rb.subMeshId = -1, rb;
-             for (let Hb = 0; Hb < Gb; Hb++) {
-               const Yb = Xb.data[Hb];
-               if (Gb > 1 && !Sb && !Yb.canIntersects(bb)) continue;
-               const Vb = Yb.intersects(bb, this._positions, this.trb(), Lb, Qb);
-               if (Vb && (Lb || !wb || Vb.distance < wb.distance) && (wb = Vb, wb.subMeshId = Yb._id, wb._internalSubMeshId = Hb, Lb)) break
-             }
-             if (wb) {
-               const Lb = Vb ?? this.getWorldMatrix(),
-                 Qb = Hb.h.jG[0],
-                 Yb = Hb.h.jG[1];
-               Hb.l.TransformCoordinatesToRef(bb.origin, Lb, Qb), bb.direction.scaleToRef(wb.distance, Yb);
-               const Sb = Hb.l.TransformNormal(Yb, Lb).addInPlace(Qb);
-               return rb.hit = !0, rb.distance = Hb.l.Distance(Qb, Sb), rb.pickedPoint = Sb, rb.pickedMesh = this, rb.bu = wb.bu || 0, rb.bv = wb.bv || 0, rb.subMeshFaceId = wb.faceId, rb.faceId = wb.faceId + Xb.data[wb._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
-             }
-             return rb
- ... (29 more removed lines; see GitHub link above)
+             of HP) rP && !0 === gP.properties.$process_person_profile && rP.pending && !OP && !jP && (gP.$set = Lf({
+             [WP.property]: rP.value
+           }, gP.$set));
+           const ZP = null == RP ? void 0 : RP.$unset;
+           ZP && (gP.$unset = ZP);
+           const nP = jP ? void 0 : this._calculate_set_once_properties(null == RP ? void 0 : RP.$set_once, PP !== tJ, PP === UJ);
+           if (nP && (gP.$set_once = nP), (null == RP ? void 0 : RP._noTruncate) || (DP = this.config.properties_string_max_length, gP = function(PP, JP) {
+               const RP = new Set;
+               return function PP(AP, fP) {
+                 if (AP !== Object(AP)) return JP ? JP(AP) : AP;
+                 if (RP.has(AP)) return;
+                 let sP;
+                 if (RP.add(AP), HR(AP)) sP = [], KS(AP, (JP => {
+                   sP.push(PP(JP))
+                 }));
+                 else {
+ ... (4 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3519-L3565` → after: `L6897-L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6897-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6897-L6903) · [Before (L3519-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3519-L3565)

```diff
-               }
-             }
-             this.releaseSubMeshes(Yb._isDisposing);
-             const Hb = Yb.MG();
-             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Hb.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Hb.wipeCaches(), Yb.h_(this), this._parentContainer) {
-               const bb = this._parentContainer.meshes.indexOf(this);
-               bb > -1 && this._parentContainer.meshes.splice(bb, 1), this._parentContainer = null
-             }
-             if (Qb && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !bb)
-               for (Lb = 0; Lb < Yb.YC.length; Lb++) Yb.YC[Lb].emitter === this && (Yb.YC[Lb].dispose(), Lb--);
-             this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuil … [truncated]
-           }
-           _initFacetData() {
-             const bb = this._internalAbstractMeshDataInfo._facetData;
-             bb.facetNormals || (bb.facetNormals = []), bb.facetPositions || (bb.facetPositions = []), bb.facetPartitioning || (bb.facetPartitioning = new Array), bb.facetNb = this.trb().length / 3 | 0, bb.partitioningSubdivisions = bb.partitioningSubdivisions ? bb.partitioningSub … [truncated]
-             for (let Lb = 0; Lb < bb.facetNb; Lb++) bb.facetNormals[Lb] = Hb.l.Zero(), bb.facetPositions[Lb] = Hb.l.Zero();
- ... (31 more removed lines; see GitHub link above)
+                 return sP
+               }(PP)
+             }(gP, (PP => hR(PP) ? PP.slice(0, DP) : PP))), gP.timestamp = wP, TR(null == RP ? void 0 : RP.timestamp) || (gP.properties.$event_time_override_provided = !0, gP.properties.$event_time_override_system_time = lP), jP && (gP.properties = function(PP) {
+               let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+               const RP = {},
+                 AP = JP => {
+                   void 0 !== PP[JP] && (RP[JP] = PP[JP])
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3567-L3649` → after: `L6905-L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6905-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6905-L6926) · [Before (L3567-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3567-L3649)

```diff
-                 bb.depthSortedFacets.push(Qb)
-               }
-               bb.invertedMatrix = Hb.c.Identity(), bb.facetDepthSortOrigin = Hb.l.Zero()
-             }
-             bb.bbSize.x = Vb.maximum.x - Vb.minimum.x > Nb.b ? Vb.maximum.x - Vb.minimum.x : Nb.b, bb.bbSize.y = Vb.maximum.y - Vb.minimum.y > Nb.b ? Vb.maximum.y - Vb.minimum.y : Nb.b, bb.bbSize.z = Vb.maximum.z - Vb.minimum.z > Nb.b ? Vb.maximum.z - Vb.minimum.z : Nb.b;
-             let fb = bb.bbSize.x > bb.bbSize.y ? bb.bbSize.x : bb.bbSize.y;
-             if (fb = fb > bb.bbSize.z ? fb : bb.bbSize.z, bb.subDiv.max = bb.partitioningSubdivisions, bb.subDiv.X = Math.floor(bb.subDiv.max * bb.bbSize.x / fb), bb.subDiv.Y = Math.floor(bb.subDiv.max * bb.bbSize.y / fb), bb.subDiv.Z = Math.floor(bb.subDiv.max * bb.bbSize.z / fb … [truncated]
-               bb.depthSortedFacets.sort(bb.facetDepthSortFunction);
-               const Lb = bb.depthSortedIndices.length / 3 | 0;
-               for (let Yb = 0; Yb < Lb; Yb++) {
-                 const Lb = bb.depthSortedFacets[Yb].ind;
-                 bb.depthSortedIndices[3 * Yb] = Qb[Lb], bb.depthSortedIndices[3 * Yb + 1] = Qb[Lb + 1], bb.depthSortedIndices[3 * Yb + 2] = Qb[Lb + 2]
-               }
-               this.updateIndices(bb.depthSortedIndices, void 0, !0)
-             }
-             return this
- ... (67 more removed lines; see GitHub link above)
+               return Hs.forEach(AP), JP.forEach(AP), RP
+             }(gP.properties, dg)), PP === Yw || PP === iw) {
+             const RP = null == JP ? void 0 : JP[Ww],
+               AP = null == JP ? void 0 : JP[mw];
+             zg({
+               id: RP,
+               current_iteration: AP
+             }), gP.$set = Lf(Lf({}, gP.$set), {}, {
+               [Rg({
+                 id: RP,
+                 current_iteration: AP
+               }, PP === iw ? "responded" : "dismissed")]: !0
+             })
+           } else PP === aw && (gP.$set = Lf(Lf({}, gP.$set), {}, {
+             [Ow]: (new Date).toISOString()
+           }));
+ ... (6 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3651-L3652` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6928-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6928-L6932) · [Before (L3651-L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3651-L3652)

```diff
-           updateIndices(bb, Lb) {
-             return this
+           const TP = Lf(Lf({}, gP.properties.$set), gP.$set);
+           if (DR(TP) || this.setPersonPropertiesForFlags(TP), !iR(this.config.before_send)) {
+             const PP = this._runBeforeSend(gP);
+             if (!PP) return;
+             gP = PP, gP.uuid = lf(gP.uuid, SG)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3654-L3656` → after: `L6934-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6934-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6934-L6971) · [Before (L3654-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3654-L3656)

```diff
-           createNormals(bb) {
-             const Lb = this.getVerticesData(Sb.j.PositionKind),
-               Qb = this.trb();
+           this.sessionRecording && !this._replayDebugPropertiesPaused && Fg(PP) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
+           const hP = HP.filter((PP => {
+             let {
+               channel: JP,
+               update: RP
+             } = PP;
+             var AP, fP, sP;
+             const SP = null !== (AP = null === (fP = gP.$set) || void 0 === fP ? void 0 : fP[JP.property]) && void 0 !== AP ? AP : nR(null === (sP = gP.properties) || void 0 === sP ? void 0 : sP.$set) ? gP.properties.$set[JP.property] : void 0;
+             return (null == RP ? void 0 : RP.pending) && SP === RP.value
+           }));
+           this._internalEventEmitter.emit("eventCaptured", gP);
+           const aP = null !== (AP = null == RP ? void 0 : RP._url) && void 0 !== AP ? AP : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+             YP = "recordings" === (null == RP ? void 0 : RP._batchKey) || /\/s\/(?:\?|$)/.test(aP),
+             iP = Lf(Lf(Lf({
+               method: "POST",
+               url: aP,
+ ... (22 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3658-L3660` → after: `L6973-L6994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6973-L6994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6973-L6994) · [Before (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3658-L3660)

```diff
-             return Yb = this.isVerticesDataPresent(Sb.j.NormalKind) ? this.getVerticesData(Sb.j.NormalKind) : [], rb.c.ComputeNormals(Lb, Qb, Yb, {
-               useRightHandedSystem: this.N_().useRightHandedSystem
-             }), this.setVerticesData(Sb.j.NormalKind, Yb, bb), this
+             !iP.transport && !iP.callback && DR(null !== (mP = this.config.request_headers) && void 0 !== mP ? mP : {}) && this._isPageUnloading && (PP = "sendBeacon"), this._send_retriable_request(iP, PP)
+           } else this._requestQueue.enqueue(iP);
+           return gP
+         }
+         _addCaptureHook(PP) {
+           return this.on("eventCaptured", (JP => PP(JP.event, JP)))
+         }
+         getExtension(PP) {
+           var JP;
+           return null === (JP = this._browserClientAdapter) || void 0 === JP ? void 0 : JP.getExtension(PP)
+         }
+         _getBrowserClientAdapter() {
+           var PP;
+           return null !== (PP = this._browserClientAdapter) && void 0 !== PP ? PP : this._browserClientAdapter = new Yg(this)
+         }
+         _registerExtensionEventProperties(PP) {
+ ... (6 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3662-L3664` → after: `L6996-L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6996-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L6996-L7071) · [Before (L3662-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3662-L3664)

```diff
-           async optimizeIndicesAsync() {
-             const bb = this.trb();
-             if (!bb) return this;
+         }
+         _processCookieIdentityChange() {
+           let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var JP, RP, AP;
+           return !!(null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (AP = this.sessionPersistence) || void 0 === AP || … [truncated]
+         }
+         calculateEventProperties(PP, JP, RP, AP, sP) {
+           if (RP = RP || new Date, !this.persistence || !this.sessionPersistence) return JP;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const SP = sP ? void 0 : this.persistence.remove_event_timer(PP);
+           let GP = Lf({}, JP);
+           if (GP.token = this.config.token, GP.$config_defaults = this.config.defaults, this._inCookielessMode() && (GP[YJ] = !0), "$snapshot" === PP) {
+             const PP = Lf(Lf({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return GP.distinct_id = PP.distinct_id, (!hR(GP.distinct_id) && !WR(GP.distinct_id) || aR(GP.distinct_id)) && eS.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), GP
+           }
+           const lP = function(PP, JP, RP) {
+ ... (60 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3666-L3668` → after: `L7073-L7076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7073-L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7073-L7076) · [Before (L3666-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3666-L3668)

```diff
-               OptimizeIndices: Lb
-             } = await Qb.e(711).then((() => Qb(58136)));
-             return Lb(bb), this.setIndices(bb, this.getTotalVertices()), this
+               sessionId: PP,
+               windowId: JP
+             } = this.sessionManager.checkAndGetSessionAndWindowId(sP, RP.getTime(), !0);
+             GP.$session_id = PP, GP.$window_id = JP
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3670-L3674` → after: `L7078-L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7078-L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7078-L7088) · [Before (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3670-L3674)

```diff
-           alignWithNormal(bb, Lb) {
-             Lb || (Lb = sb.c.Y);
-             const Qb = Hb.h.jG[0],
-               Yb = Hb.h.jG[1];
-             return Hb.l.CrossToRef(Lb, bb, Yb), Hb.l.CrossToRef(bb, Yb, Qb), this.rotationQuaternion ? Hb.d.RotationQuaternionFromAxisToRef(Qb, bb, Yb, this.rotationQuaternion) : Hb.l.RotationFromAxisToRef(Qb, bb, Yb, this.rotation), this
+           this.sessionPropsManager && QS(GP, this.sessionPropsManager.getSessionProps());
+           try {
+             var wP;
+             if (this.sessionRecording) {
+               const JP = this.sessionRecording.sdkDebugProperties,
+                 RP = !this._replayDebugPropertiesPaused && Fg(PP);
+               for (const PP in JP)(RP || jR(Ng, PP)) && (GP[PP] = JP[PP])
+             }
+             GP.$sdk_debug_retry_queue_size = null === (wP = this._retryQueue) || void 0 === wP ? void 0 : wP.length
+           } catch (PP) {
+             GP.$sdk_debug_error_capturing_properties = String(PP)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3676-L3677` → after: `L7090-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7090-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7090-L7261) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3676-L3677)

```diff
-           _checkOcclusionQuery() {
-             return !1
+           let IP;
+           if (this.requestRouter.region === wg && (GP.$lib_custom_api_host = this.config.api_host), IP = "$pageview" !== PP || sP ? "$pageleave" !== PP || sP ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(RP) : this.pageViewManager.doPageView(RP, AP), GP = QS … [truncated]
+             const PP = RP.getTime() - SP;
+             GP.$duration = parseFloat((PP / 1e3).toFixed(3))
+           }
+           sR && this.config.opt_out_useragent_filter && (GP.$browser_type = this._is_bot() ? "bot" : "browser");
+           const gP = this.persistence.properties(),
+             jP = this.sessionPersistence.properties(),
+             vP = GP.$groups,
+             yP = gP.$groups;
+           nR(vP) && !DR(vP) && (GP.$groups = Lf(Lf({}, nR(yP) ? yP : {}), vP)), BS(["$referrer", "$referring_domain"], (PP => {
+             PP in gP && delete jP[PP]
+           }));
+           const zP = {};
+           if (this._extensionEventPropertyProducers.length > 0)
+             for (const fP of this._extensionEventPropertyProducers.slice()) try {
+ ... (156 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3679-L3706` → after: `L7263-L7269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7263-L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7263-L7269) · [Before (L3679-L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3679-L3706)

```diff
-           disableEdgesRendering() {
-             throw (0, kb.h)("EdgesRenderer")
-           }
-           enableEdgesRendering(bb, Lb, Qb) {
-             throw (0, kb.h)("EdgesRenderer")
-           }
-           getConnectedParticleSystems() {
-             return this._scene.YC.filter((bb => bb.emitter === this))
-           }
-         }, (() => {
-           const Qb = "function" === typeof Symbol && Symbol.metadata ? Object.create(wb[Symbol.metadata] ?? null) : void 0;
-           Lb = [zb.g.filter((function() {
-             return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && ! … [truncated]
-           }))], (0, Yb.i)(bb, null, Lb, {
-             kind: "method",
-             name: "_ApplySkeleton",
- ... (12 more removed lines; see GitHub link above)
+         }
+         canRenderSurveyAsync(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var RP, AP;
+           return null !== (RP = null === (AP = this.surveys) || void 0 === AP ? void 0 : AP.canRenderSurveyAsync(PP, JP)) && void 0 !== RP ? RP : Promise.resolve({
+             visible: !1,
+             disabledReason: rg
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3708-L3813` → after: `L7271-L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7271-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7271-L7530) · [Before (L3708-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3708-L3813)

```diff
-         })(), bb.OCCLUSION_TYPE_NONE = ((0, Yb.l)(bb, Xb), 0), bb.OCCLUSION_TYPE_OPTIMISTIC = 1, bb.OCCLUSION_TYPE_STRICT = 2, bb.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, bb.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, bb.CULLINGSTRATEGY_STANDARD = 0, bb.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
-       })(),
-       jb = !1;
- 
-     function Ib() {
-       jb || (jb = !0, (0, gb.e)("BABYLON.AbstractMesh", ob))
-     }(Xb = ob.prototype).createOrUpdateSubmeshesOctree ?? (Xb.createOrUpdateSubmeshesOctree = (0, kb.e)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Gb = ob.prototype).getPhysicsImpostor ?? (Gb.getPhysicsImpostor = (0, kb.e)("AbstractMesh", "getPhysicsImpostor")), (Tb = ob … [truncated]
-   },
-   44617: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => ib
-     });
-     var Yb = Qb(40628),
-       Vb = Qb(40749),
-       Hb = Qb(44613),
-       Sb = Qb(44337),
- ... (90 more removed lines; see GitHub link above)
+         }
+         _validateIdentifyId(PP) {
+           return !PP || aR(PP) ? (eS.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === PP ? (eS.critical(`The string "${PP}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(PP, JP, RP) {
+           if (!this.__loaded || !this.persistence) return eS.uninitializedWarning("posthog.identify");
+           if (WR(PP) && (PP = PP.toString(), eS.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(PP)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const AP = this.get_distinct_id(),
+             fP = this.persistence.syncCookieProperties() && this.get_distinct_id() !== AP,
+             sP = this._processCookieIdentityChange(!1),
+             SP = this.persistence._beginCookieSyncSuppression();
+           let GP = !1;
+           try {
+             const AP = this.get_distinct_id();
+ ... (244 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3816-L3834` → after: `L7534-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7534-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7534-L7568) · [Before (L3816-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3816-L3834)

```diff
-         this._notifyUpdate(Vb)
-       }
-       updateVerticesDataDirectly(bb, Lb, Qb) {
-         let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Vb = this.getVertexBuffer(bb);
-         Vb && (Vb.updateDirectly(Lb, Qb, Yb), this._notifyUpdate(bb))
-       }
-       updateVerticesData(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Yb = this.getVertexBuffer(bb);
-         Yb && (Yb.update(Lb), bb === Sb.j.PositionKind && this._updateBoundingInfo(Qb, Lb), this._notifyUpdate(bb))
-       }
-       _updateBoundingInfo(bb, Lb) {
-         if (bb && this._updateExtend(Lb), this._resetPointsArrayCache(), bb) {
-           const bb = this._meshes;
-           for (const Lb of bb) {
- ... (3 more removed lines; see GitHub link above)
+         alias(PP, JP) {
+           return PP === this.get_property("$people_distinct_id") ? (eS.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (TR(JP) && (JP = this.get_distinct_id()), PP !== JP ? (this._register_single( … [truncated]
+             alias: PP,
+             distinct_id: JP
+           })) : (eS.warn("alias matches current distinct_id - skipping api call."), this.identify(PP), -1)) : void 0
+         }
+         set_config(PP) {
+           const JP = Lf({}, this.config);
+           if (nR(PP)) {
+             var RP, AP, fP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP;
+             QS(this.config, Mg(PP));
+             const nP = this._is_persistence_disabled();
+             if (this.persistence) {
+               const PP = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
+               var xP, LP;
+               if (PP && this.sessionPersistence !== this.persistence && (null === (xP = this.sessionPersistence) || void 0 === xP || xP.remove(), null === (LP = this.sessionPersistence) || void 0 === LP || LP.destroy()), this.persistence.update_config(this.config, JP, nP), PP) th … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3837-L3941` → after: `L7571-L7572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7571-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7571-L7572) · [Before (L3837-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3837-L3941)

```diff
-       }
-       _bind(bb, Lb, Qb, Yb) {
-         if (!bb) return;
-         void 0 === Lb && (Lb = this._indexBuffer);
-         const Vb = this.getVertexBuffers();
-         if (!Vb) return;
-         if (Lb != this._indexBuffer || !this._vertexArrayObjects && !Yb) return void this._engine.bindBuffers(Vb, Lb, bb, Qb);
-         const Hb = Yb || this._vertexArrayObjects,
-           Sb = this._engine;
-         Hb[bb.key] || (Hb[bb.key] = Sb.recordVertexArrayObject(Vb, Lb, bb, Qb)), Sb.bindVertexArrayObject(Hb[bb.key], Lb)
-       }
-       getTotalVertices() {
-         return this.isReady() ? this._totalVertices : 0
-       }
-       getVerticesData(bb, Lb, Qb) {
-         const Yb = this.getVertexBuffer(bb);
- ... (89 more removed lines; see GitHub link above)
+         _overrideSDKInfo(PP, JP) {
+           sP.LIB_NAME = PP, sP.LIB_VERSION = JP
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3943-L3958` → after: `L7574-L7596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7574-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7574-L7596) · [Before (L3943-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3943-L3958)

```diff
-       }
-       _applyToMesh(bb) {
-         for (const Lb in this._vertexBuffers) {
-           const Qb = this._vertexBuffers[Lb];
-           Qb._buffer.getBuffer() || Qb.create(), Lb === Sb.j.PositionKind && (this._extend || this._updateExtend(), bb.buildBoundingInfo(this._extend.minimum, this._extend.maximum), bb._createGlobalSubMesh(bb.isUnIndexed), bb._updateBoundingInfo())
-         }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), bb._syncGeometryWithMorphTargetManager(), bb.synchronizeInstances()
-       }
-       _notifyUpdate(bb) {
-         this.onGeometryUpdated && this.onGeometryUpdated(this, bb), this._vertexArrayObjects && this._disposeVertexArrayObjects();
-         for (const Lb of this._meshes) Lb._markSubMeshesAsAttributesDirty()
-       }
-       load(bb, Lb) {
-         2 !== this.delayLoadState && (this.isReady() ? Lb && Lb() : (this.delayLoadState = 2, this._queueLoad(bb, Lb)))
-       }
-       _queueLoad(bb, Lb) {
-         this.delayLoadingFile && (bb.addPendingData(this), (async () => {
+         startSessionRecording(PP) {
+           const JP = !0 === PP,
+             RP = {
+               sampling: JP || !!(null == PP ? void 0 : PP.sampling),
+               linked_flag: JP || !!(null == PP ? void 0 : PP.linked_flag),
+               url_trigger: JP || !!(null == PP ? void 0 : PP.url_trigger),
+               event_trigger: JP || !!(null == PP ? void 0 : PP.event_trigger)
+             };
+           var AP, fP, sP, SP, GP;
+           Object.values(RP).some(Boolean) && (null === (AP = this.sessionManager) || void 0 === AP || AP.checkAndGetSessionAndWindowId(), RP.sampling && (null === (fP = this.sessionRecording) || void 0 === fP || fP.overrideSampling()), RP.linked_flag && (null === (sP = this.sessi … [truncated]
+             disable_session_recording: !1
+           })
+         }
+         stopSessionRecording() {
+           this.set_config({
+             disable_session_recording: !0
+ ... (7 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3960-L3966` → after: `L7598-L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7598-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7598-L7603) · [Before (L3960-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3960-L3966)

```diff
-             const Qb = await bb._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
-             if (!this._delayLoadingFunction) return void bb.removePendingData(this);
-             this._delayLoadingFunction(JSON.parse(Qb), this), this.delayLoadState = 1, this._delayInfo = [], bb.removePendingData(this);
-             const Yb = this._meshes,
-               Vb = Yb.length;
-             for (let bb = 0; bb < Vb; bb++) this._applyToMesh(Yb[bb]);
-             Lb && Lb()
+             if (!this.exceptions) return;
+             const RP = this.exceptions.buildProperties(PP, {
+               handled: !0,
+               syntheticException: new Error("PostHog syntheticException")
+             });
+             return this.exceptions.sendExceptionEvent(Lf(Lf({}, RP), JP))
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3968-L3977` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7605) · [Before (L3968-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3968-L3977)

```diff
-             bb.removePendingData(this), bb.nC || Fb.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${Qb}`)
-           }
-         })())
-       }
-       toLeftHanded() {
-         const bb = this.trb(!1);
-         if (null != bb && bb.length > 0) {
-           for (let Lb = 0; Lb < bb.length; Lb += 3) {
-             const Qb = bb[Lb + 0];
-             bb[Lb + 0] = bb[Lb + 2], bb[Lb + 2] = Qb
+             return
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3981-L3984` → after: `L7608-L7610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7608-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7608-L7610) · [Before (L3981-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3981-L3984)

```diff
-         const Lb = this.getVerticesData(Sb.j.PositionKind, !1);
-         if (null != Lb && Lb.length > 0) {
-           for (let bb = 0; bb < Lb.length; bb += 3) Lb[bb + 2] = -Lb[bb + 2];
-           this.setVerticesData(Sb.j.PositionKind, Lb, !1)
+         addExceptionStep(PP, JP) {
+           var RP;
+           null === (RP = this.exceptions) || void 0 === RP || RP.addExceptionStep(PP, JP)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3986-L3989` → after: `L7612-L7614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7612-L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7612-L7614) · [Before (L3986-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3986-L3989)

```diff
-         const Qb = this.getVerticesData(Sb.j.NormalKind, !1);
-         if (null != Qb && Qb.length > 0) {
-           for (let bb = 0; bb < Qb.length; bb += 3) Qb[bb + 2] = -Qb[bb + 2];
-           this.setVerticesData(Sb.j.NormalKind, Qb, !1)
+         captureLog(PP) {
+           var JP;
+           null === (JP = this.logs) || void 0 === JP || JP.captureLog(PP)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L3991-L4012` → after: `L7616-L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7616-L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7616-L7618) · [Before (L3991-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L3991-L4012)

```diff
-       }
-       _resetPointsArrayCache() {
-         this._positions = null
-       }
-       _generatePointsArray() {
-         if (this._positions) return !0;
-         const bb = this.getVerticesData(Sb.j.PositionKind);
-         if (!bb || 0 === bb.length) return !1;
-         for (let Lb = 3 * this._positionsCache.length, Qb = this._positionsCache.length; Lb < bb.length; Lb += 3, ++Qb) this._positionsCache[Qb] = Yb.l.FromArray(bb, Lb);
-         for (let Lb = 0, Qb = 0; Lb < bb.length; Lb += 3, ++Qb) this._positionsCache[Qb].set(bb[0 + Lb], bb[1 + Lb], bb[2 + Lb]);
-         return this._positionsCache.length = bb.length / 3, this._positions = this._positionsCache, !0
-       }
-       nC() {
-         return this._isDisposed
-       }
-       _disposeVertexArrayObjects() {
- ... (6 more removed lines; see GitHub link above)
+         get logger() {
+           var JP, RP;
+           return null !== (JP = null === (RP = this.logs) || void 0 === RP ? void 0 : RP.logger) && void 0 !== JP ? JP : PP._noopLogger
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4014-L4063` → after: `L7620-L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7620-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7620-L7623) · [Before (L4014-L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4014-L4063)

```diff
-       }
-       dispose() {
-         const bb = this._meshes,
-           Lb = bb.length;
-         let Qb;
-         for (Qb = 0; Qb < Lb; Qb++) this.releaseForMesh(bb[Qb]);
-         this._meshes.length = 0, this._disposeVertexArrayObjects();
-         for (const Yb in this._vertexBuffers) this._vertexBuffers[Yb].dispose();
-         if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayI … [truncated]
-           const bb = this._parentContainer.geometries.indexOf(this);
-           bb > -1 && this._parentContainer.geometries.splice(bb, 1), this._parentContainer = null
-         }
-         this._isDisposed = !0
-       }
-       copy(bb) {
-         const Lb = new ib(bb, this._scene),
- ... (34 more removed lines; see GitHub link above)
+         startExceptionAutocapture(PP) {
+           this.set_config({
+             capture_exceptions: null == PP || PP
+           })
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4065-L4170` → after: `L7625-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7625-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7625-L7690) · [Before (L4065-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4065-L4170)

```diff
-         for (Yb in Lb._updatable = Vb, Lb.delayLoadState = this.delayLoadState, Lb.delayLoadingFile = this.delayLoadingFile, Lb._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Lb._delayInfo = Lb._delayInfo || [], Lb._delayInfo.push(Yb);
-         return Lb._boundingInfo = new mb.b(this._extend.minimum, this._extend.maximum), Lb
-       }
-       serialize() {
-         const bb = {};
-         return bb.id = this.id, bb.uniqueId = this.uniqueId, bb.updatable = this._updatable, wb.e && wb.e.HasTags(this) && (bb.tags = wb.e.GetTags(this)), bb
-       }
-       _toNumberArray(bb) {
-         return Array.isArray(bb) ? bb : Array.prototype.slice.call(bb)
-       }
-       clearCachedData() {
-         this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
-         for (const bb in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, bb) && (this._vertexBuffers[bb]._buffer._data = null)
-       }
-       serializeVerticeData() {
-         const bb = this.serialize();
- ... (90 more removed lines; see GitHub link above)
+         stopExceptionAutocapture() {
+           this.set_config({
+             capture_exceptions: !1
+           })
+         }
+         loadToolbar(PP) {
+           var JP, RP;
+           return null !== (JP = null === (RP = this.toolbar) || void 0 === RP ? void 0 : RP.loadToolbar(PP)) && void 0 !== JP && JP
+         }
+         get_property(PP) {
+           var JP;
+           return null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.props[PP]
+         }
+         getSessionProperty(PP) {
+           var JP;
+           return null === (JP = this.sessionPersistence) || void 0 === JP ? void 0 : JP.props[PP]
+ ... (50 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4172-L4191` → after: `L7692-L7761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7692-L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7692-L7761) · [Before (L4172-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4172-L4191)

```diff
-             Lb.setVerticesData(Sb.j.MatricesIndicesExtraKind, Vb, !1)
-           }
-           if (Qb.matricesWeightsAttrDesc && Qb.matricesWeightsAttrDesc.count > 0) {
-             const Yb = new Float32Array(bb, Qb.matricesWeightsAttrDesc.offset, Qb.matricesWeightsAttrDesc.count);
-             Lb.setVerticesData(Sb.j.MatricesWeightsKind, Yb, !1)
-           }
-           if (Qb.indicesAttrDesc && Qb.indicesAttrDesc.count > 0) {
-             const Yb = new Int32Array(bb, Qb.indicesAttrDesc.offset, Qb.indicesAttrDesc.count);
-             Lb.setIndices(Yb, null)
-           }
-           if (Qb.subMeshesAttrDesc && Qb.subMeshesAttrDesc.count > 0) {
-             const Yb = new Int32Array(bb, Qb.subMeshesAttrDesc.offset, 5 * Qb.subMeshesAttrDesc.count);
-             Lb.bC = [];
-             for (let bb = 0; bb < Qb.subMeshesAttrDesc.count; bb++) {
-               const Qb = Yb[5 * bb + 0],
-                 Vb = Yb[5 * bb + 1],
- ... (4 more removed lines; see GitHub link above)
+             var gP, jP;
+             this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (RP = this.sessionRecording) || void 0 === RP || RP.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (gP = this.surveys) || void  … [truncated]
+               send_instantly: !0
+             }), this.config.capture_pageview && this._captureInitialPageview()
+           } else eS.warn(Og)
+         }
+         opt_out_capturing() {
+           "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : eS.warn(Og)
+         }
+         _enterCookielessMode() {
+           var PP, JP;
+           const RP = this.sessionRecording;
+           null == RP || RP.dispose({
+             discardBufferedEvents: !0
+           }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
+             distinct_id: aJ,
+ ... (54 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4194-L4213` → after: `L7767-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7767-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7767-L7769) · [Before (L4194-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4194-L4213)

```diff
-         } else if (bb.positions && bb.normals && bb.indices) {
-           if (Lb.setVerticesData(Sb.j.PositionKind, bb.positions, bb.positions._updatable || bb.positionsUpdatable), Lb.setVerticesData(Sb.j.NormalKind, bb.normals, bb.normals._updatable || bb.normalsUpdatable), bb.tangents && Lb.setVerticesData(Sb.j.TangentKind, bb.tangents, bb. … [truncated]
-             if (bb.matricesIndices._isExpanded || bb.matricesIndicesExpanded) delete bb.matricesIndices._isExpanded, delete bb.matricesIndicesExpanded, Lb.setVerticesData(Sb.j.MatricesIndicesKind, bb.matricesIndices, bb.matricesIndices._updatable || bb.matricesIndicesUpdatable);
-             else {
-               const Qb = [];
-               for (let Lb = 0; Lb < bb.matricesIndices.length; Lb++) {
-                 const Yb = bb.matricesIndices[Lb];
-                 Qb.push(255 & Yb), Qb.push((65280 & Yb) >> 8), Qb.push((16711680 & Yb) >> 16), Qb.push(Yb >> 24 & 255)
-               }
-               Lb.setVerticesData(Sb.j.MatricesIndicesKind, Qb, bb.matricesIndices._updatable || bb.matricesIndicesUpdatable)
-             } if (bb.matricesIndicesExtra)
-             if (bb.matricesIndicesExtraExpanded || bb.matricesIndicesExtra._isExpanded) delete bb.matricesIndices._isExpanded, delete bb.matricesIndicesExtraExpanded, Lb.setVerticesData(Sb.j.MatricesIndicesExtraKind, bb.matricesIndicesExtra, bb.matricesIndicesExtra._updatable ||  … [truncated]
-             else {
-               const Qb = [];
-               for (let Lb = 0; Lb < bb.matricesIndicesExtra.length; Lb++) {
-                 const Yb = bb.matricesIndicesExtra[Lb];
- ... (4 more removed lines; see GitHub link above)
+           for (const sP of RP)
+             if (fP.properties && iR(fP.properties[sP])) return eS.warn(`Event '${PP.event}' had its '${sP}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
+           return fP
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4215-L4220` → after: `L7771-L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7771-L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7771-L7773) · [Before (L4215-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4215-L4220)

```diff
-         if (bb.bC) {
-           Lb.bC = [];
-           for (let Qb = 0; Qb < bb.bC.length; Qb++) {
-             const Yb = bb.bC[Qb];
-             rb.b.AddToMesh(Yb.materialIndex, Yb.verticesStart, Yb.verticesCount, Yb.indexStart, Yb.indexCount, Lb)
-           }
+         getPageViewId() {
+           var PP;
+           return null === (PP = this.pageViewManager._currentPageview) || void 0 === PP ? void 0 : PP.pageViewId
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4222-L4257` → after: `L7775-L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7775-L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7775-L7779) · [Before (L4222-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4222-L4257)

```diff
-         Lb._shouldGenerateFlatShading && (Lb.convertToFlatShadedMesh(), Lb._shouldGenerateFlatShading = !1), Lb.computeWorldMatrix(!0), Qb.onMeshImportedObservable.notifyObservers(Lb)
-       }
-       static _CleanMatricesWeights(bb, Lb) {
-         const Qb = .001;
-         if (!fb.b.CleanBoneMatrixWeights) return;
-         let Yb;
-         if (!(bb.skeletonId > -1)) return;
-         {
-           const Qb = Lb.N_().getLastSkeletonById(bb.skeletonId);
-           if (!Qb) return;
-           Yb = Qb.bones.length
-         }
-         const Vb = Lb.getVerticesData(Sb.j.MatricesIndicesKind),
-           Hb = Lb.getVerticesData(Sb.j.MatricesIndicesExtraKind),
-           rb = bb.matricesWeights,
-           mb = bb.matricesWeightsExtra,
- ... (20 more removed lines; see GitHub link above)
+         captureTraceFeedback(PP, JP) {
+           this.capture("$ai_feedback", {
+             $ai_trace_id: String(PP),
+             $ai_feedback_text: JP
+           })
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4259-L4287` → after: `L7781-L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7781-L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7781-L7786) · [Before (L4259-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4259-L4287)

```diff
-         Lb.setVerticesData(Sb.j.MatricesIndicesKind, Vb), bb.matricesWeightsExtra && Lb.setVerticesData(Sb.j.MatricesIndicesExtraKind, Hb)
-       }
-       static Parse(bb, Lb, Qb) {
-         const Vb = new ib(bb.id, Lb, void 0, bb.updatable);
-         return Vb._loadedUniqueId = bb.uniqueId, wb.e && wb.e.AddTagsTo(Vb, bb.tags), bb.delayLoadingFile ? (Vb.delayLoadState = 4, Vb.delayLoadingFile = Qb + bb.delayLoadingFile, Vb._boundingInfo = new mb.b(Yb.l.FromArray(bb.boundingBoxMinimum), Yb.l.FromArray(bb.boundingBoxMaxi … [truncated]
-       }
-     }
-   },
-   44661: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Fb,
-       g: () => Gb
-     });
-     var Yb = Qb(40628),
-       Vb = Qb(42366),
-       Hb = Qb(44630),
- ... (13 more removed lines; see GitHub link above)
+         captureTraceMetric(PP, JP, RP) {
+           this.capture("$ai_metric", {
+             $ai_trace_id: String(PP),
+             $ai_metric_name: JP,
+             $ai_metric_value: String(RP)
+           })
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4289-L4402` → after: `L7788-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7788-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7788-L7791) · [Before (L4289-L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4289-L4402)

```diff
-         this._syncSubMeshes()
-       }
-       getClassName() {
-         return "InstancedMesh"
-       }
-       get lightSources() {
-         return this._sourceMesh._lightSources
-       }
-       _resyncLightSources() {}
-       _resyncLightSource() {}
-       _removeLightSource() {}
-       get receiveShadows() {
-         return this._sourceMesh.receiveShadows
-       }
-       set receiveShadows(bb) {
-         this._sourceMesh?.receiveShadows !== bb && Vb.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
- ... (98 more removed lines; see GitHub link above)
+         _checkLocalStorageForDebug(PP) {
+           const JP = OR(PP) && !PP,
+             RP = vG._is_supported() && "true" === vG._get("ph_debug");
+           return !JP && (!!RP || PP)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4404-L4413` → after: `L7793-L7802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7793-L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7793-L7802) · [Before (L4404-L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4404-L4413)

```diff
-         return !1
-       }
-       _postActivate() {
-         this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceM … [truncated]
-       }
-       getWorldMatrix() {
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== fb.i.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new Yb.c);
-           const bb = this._currentLOD._masterMesh;
-           return this._currentLOD._masterMesh = this, Yb.h.jG[7].qD(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.qD(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.qD(Yb.h.jG[7]), this._currentLOD._masterMesh = … [truncated]
+       };
+     tg.__defaultExtensionClasses = {}, tg._noopLogger = (() => {
+         const PP = () => {};
+         return {
+           trace: PP,
+           debug: PP,
+           info: PP,
+           warn: PP,
+           error: PP,
+           fatal: PP
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4415-L4468` → after: `L7804-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7804-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7804-L7828) · [Before (L4415-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4415-L4468)

```diff
-         return super.getWorldMatrix()
-       }
-       get P_() {
-         return !0
-       }
-       getLOD(bb) {
-         if (!bb) return this;
-         const Lb = this.rFb.getLODLevels();
-         if (Lb && 0 !== Lb.length) {
-           const Lb = this.W9();
-           this._currentLOD = this.rFb.getLOD(bb, Lb.tAb)
-         } else this._currentLOD = this.rFb;
-         return this._currentLOD
-       }
-       _preActivateForIntermediateRendering(bb) {
-         return this.rFb._preActivateForIntermediateRendering(bb)
- ... (38 more removed lines; see GitHub link above)
+       })(),
+       function(PP, JP) {
+         for (let RP = 0; JP.length > RP; RP++) PP.prototype[JP[RP]] = MS(PP.prototype[JP[RP]])
+       }(tg, ["identify"]);
+     var bg = class {
+       constructor(PP) {
+         this.disabled = !1 === PP;
+         const JP = nR(PP) ? PP : {};
+         this.thresholdPx = JP.threshold_px || 30, this.timeoutMs = JP.timeout_ms || 1e3, this.clickCount = JP.click_count || 3, this.clicks = []
+       }
+       isRageClick(PP, JP, RP) {
+         if (this.disabled) return !1;
+         const AP = this.clicks[this.clicks.length - 1];
+         if (AP && Math.abs(PP - AP.x) + Math.abs(JP - AP.y) < this.thresholdPx && this.timeoutMs > RP - AP.timestamp) {
+           if (this.clicks.push({
+               x: PP,
+ ... (9 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4470-L4471` → after: `L7830-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7830-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7830-L7832) · [Before (L4470-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4470-L4471)

```diff
-     }
-     let wb = !1;
+     };
+     const Vg = "$copy_autocapture",
+       Eg = dS("[AutoCapture]");
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4473-L4478` → after: `L7834-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7834-L7835) · [Before (L4473-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4473-L4478)

```diff
-     function Xb(bb, Lb, Qb, Yb, Vb) {
-       for (let Hb = 0; Hb < Lb.length; Hb++) {
-         const Sb = bb[Lb[Hb]] ?? 0,
-           rb = Vb + Qb[Hb];
-         Sb.toArray ? Sb.toArray(Yb, rb) : Sb.copyToArray ? Sb.copyToArray(Yb, rb) : Yb[rb] = Sb
-       }
+     function ug(PP, JP) {
+       return JP.length > PP ? JP.slice(0, PP) + "..." : JP
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4481-L4486` → after: `L7838-L7884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7838-L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7838-L7884) · [Before (L4481-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4481-L4486)

```diff
-     function Gb() {
-       wb || (wb = !0, Sb.b._instancedMeshFactory = (bb, Lb) => {
-         const Qb = new Fb(bb, Lb);
-         if (Lb.o9) {
-           Qb.o9 = {};
-           for (const bb in Lb.o9) Qb.o9[bb] = Lb.o9[bb]
+     function Pj(PP) {
+       if (PP.previousElementSibling) return PP.previousElementSibling;
+       let JP = PP;
+       do {
+         JP = JP.previousSibling
+       } while (JP && !rG(JP));
+       return JP
+     }
+     var Jj = class {
+         _clearPointer() {
+           this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
+         }
+         _isExcludedPointerTarget(PP) {
+           var JP;
+           if (!Gl(PP)) return !0;
+           const RP = null !== (JP = this._refreshConfig().css_selector_ignorelist) && void 0 !== JP ? JP : MG,
+ ... (31 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4488-L4556` → after: `L7886-L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7886-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7886-L7900) · [Before (L4488-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4488-L4556)

```diff
-         return Qb
-       }, Sb.b.prototype.K9 = function(bb, Lb) {
-         if (!this.o9) {
-           this.o9 = {};
-           for (const bb of this.instances) bb.o9 = {}
-         }
-         this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
-           data: {},
-           vertexBuffers: {},
-           strides: {},
-           sizes: {},
-           vertexArrayObjects: this.MG().getCaps().vertexArrayObject ? {} : void 0
-         }), this.o9[bb] = null, this._userInstancedBuffersStorage.strides[bb] = Lb;
-         const Qb = this._userInstancedBuffersStorage;
-         Qb.interleavedKinds = [], Qb.interleavedOffsets = [], Qb.interleavedRowStride = 0;
-         for (const Yb in Qb.strides) Qb.interleavedKinds.push(Yb), Qb.interleavedOffsets.push(Qb.interleavedRowStride), Qb.interleavedRowStride += Qb.strides[Yb];
- ... (53 more removed lines; see GitHub link above)
+         _recoverClickTarget(PP) {
+           var JP;
+           const RP = this._pointerDown;
+           this._clearPointer();
+           const AP = dG(PP);
+           if ((null == RP ? void 0 : RP.released) && RP.target.isConnected && RP.distinctId === (null === (JP = this._client) || void 0 === JP ? void 0 : JP.distinctId) && PP.pointerId === RP.id && (PP.detail > 0 || "touch" === PP.pointerType || "pen" === PP.pointerType) && 0 === … [truncated]
+             var fP;
+             if (RP.excluded) return null;
+             const PP = null !== (fP = this._refreshConfig().css_selector_ignorelist) && void 0 !== fP ? fP : MG;
+             return [AP, null == uJ ? void 0 : uJ.documentElement, null == uJ ? void 0 : uJ.body].some((JP => {
+               if (!JP) return !1;
+               const RP = kG(JP);
+               return jR(RP, "ph-no-capture") || jR(RP, "ph-sensitive") || !Gl(JP) || ll(JP) || PP.some((PP => BG(JP, PP)))
+             })) ? null : RP.target
+           }
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4558-L4615` → after: `L7902-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7902-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L7902-L8307) · [Before (L4558-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4558-L4615)

```diff
-         this._invalidateInstanceVertexArrayObject(), this.o9 = {}
-       }, (0, Ab.e)("BABYLON.InstancedMesh", Fb))
-     }
-   },
-   44600: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => vb,
-       f: () => db,
-       j: () => cb
-     });
-     var Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib = Qb(40655),
-       ab = Qb(44290),
-       lb = Qb(44226),
-       Nb = Qb(42357),
-       sb = Qb(44211),
-       xb = Qb(44605),
- ... (42 more removed lines; see GitHub link above)
+         constructor(PP) {
+           this._configSource = PP, this.name = ng, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
+             enabled: !1,
+             rageclick: !1,
+             maskAllElementAttributes: !1,
+             maskAllText: !1,
+             disableCaptureUrlHashes: !1,
+             remoteRequestsDisabled: !1
+           }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new bg(this._config.rageclick), this._elementSelectors = null
+         }
+         setup(PP) {
+           this._compileUrlPatterns(), this._client = PP;
+           const JP = PP.onRemoteConfig(this.onRemoteConfig.bind(this));
+           this._disposed ? JP.dispose() : (this._remoteConfigSubscription = JP, this.startIfEnabled())
+         }
+         dispose() {
+ ... (390 more added lines; see GitHub link above)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4618-L4621` → after: `L8310-L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8310-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8310-L8323) · [Before (L4618-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4618-L4621)

```diff
-     class Zb {
-       constructor() {
-         this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
-       }
+     const Gj = dS("[TracingHeaders]"),
+       lj = dS("[Web Vitals]"),
+       wj = 9e5,
+       Ij = ["CLS", "FCP", "INP", "LCP"],
+       gj = ["INP", "LCP"],
+       jj = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       vj = "disabled",
+       yj = "lazy_loading",
+       zj = dS("[SessionRecording]"),
+       pj = [mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ],
+       xj = dS("[Heatmaps]");
+ 
+     function Lj(PP) {
+       return nR(PP) && "clientX" in PP && "clientY" in PP && WR(PP.clientX) && WR(PP.clientY)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4623-L4677` → after: `L8325-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8325-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8325-L8358) · [Before (L4623-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4623-L4677)

```diff
-     const nb = {
-       source: null,
-       parent: null,
-       doNotCloneChildren: !1,
-       clonePhysicsImpostor: !0,
-       cloneThinInstances: !1
-     };
-     class vb extends Mb.d {
-       static _GetDefaultSideOrientation(bb) {
-         return bb || vb.FRONTSIDE
-       }
-       get useLODScreenCoverage() {
-         return this._internalMeshDataInfo._useLODScreenCoverage
-       }
-       set useLODScreenCoverage(bb) {
-         this._internalMeshDataInfo._useLODScreenCoverage = bb, this._sortLODLevels()
- ... (39 more removed lines; see GitHub link above)
+     const Hj = dS("[Product Tours]"),
+       Zj = PP => {
+         var JP;
+         return !PP.config.disable_product_tours && !!(null === (JP = PP.persistence) || void 0 === JP ? void 0 : JP.get_property(dP))
+       },
+       nj = ["$set_once", "$set"],
+       Dj = dS("[SiteApps]"),
+       Tj = "Error while initializing PostHog app with config id ",
+       hj = (PP, JP) => (null == PP ? void 0 : PP.then) ? PP.then(JP) : JP(PP),
+       aj = "SDK is not enabled or survey functionality is not yet loaded",
+       Yj = "Disabled. Not loading surveys.";
+     var ij = class {
+       constructor(PP, JP) {
+         this._configSource = PP, this._initialClientState = JP, this.name = hg, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = … [truncated]
+           if (this._disposed) return;
+           if (this._config.disableSurveys) return;
+ ... (18 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4679-L4680` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8360-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8360-L8364) · [Before (L4679-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4679-L4680)

```diff
-       set sideOrientation(bb) {
-         this._internalMeshDataInfo._sideOrientation = bb, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === bb || !this._scene.useRightHandedSystem && 0 === bb
+       dispose() {
+         var PP, JP, RP, AP, fP;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (PP = this._remoteConfigSubscription) || void 0 === PP || PP.dispose(), this._remoteConfigSubscription = void 0, null === (JP = this._surveyEventReceiver) || void 0  … [truncated]
+           PP.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (fP = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === fP || fP.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4682-L4683` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8366-L8367) · [Before (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4682-L4683)

```diff
-       get _effectiveSideOrientation() {
-         return this._internalMeshDataInfo._effectiveSideOrientation
+       get _config() {
+         return this._configSource.get()
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4685-L4686` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8369-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8369-L8370) · [Before (L4685-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4685-L4686)

```diff
-       get overrideMaterialSideOrientation() {
-         return this.sideOrientation
+       initialize() {
+         this.loadIfEnabled()
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4688-L4689` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8372-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8372-L8415) · [Before (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4688-L4689)

```diff
-       set overrideMaterialSideOrientation(bb) {
-         this.sideOrientation = bb, this.material && (this.material.sideOrientation = null)
+       reset() {
+         var PP, JP;
+         null === (PP = this._surveyManager) || void 0 === PP || null === (JP = PP.clearInMemoryInProgressSurveyState) || void 0 === JP || JP.call(PP);
+         try {
+           var RP;
+           null === (RP = this._surveyEventReceiver) || void 0 === RP || RP.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const PP = [];
+           for (let JP = 0; JP < localStorage.length; JP++) {
+             const RP = localStorage.key(JP);
+             ((null == RP ? void 0 : RP.startsWith("seenSurvey_")) || (null == RP ? void 0 : RP.startsWith("inProgressSurvey_"))) && PP.push(RP)
+           }
+           PP.forEach((PP => localStorage.removeItem(PP)))
+         } catch (PP) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4691-L4692` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8417-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8417-L8424) · [Before (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4691-L4692)

```diff
-       get overrideRenderingFillMode() {
-         return this._internalMeshDataInfo._overrideRenderingFillMode
+       _completeSurveyInitialization(PP, JP) {
+         var RP, AP;
+         if (this._disposed) return;
+         this._surveyManager = PP(JP), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const fP = null === (RP = null !== (AP = this._client) && void 0 !== AP ? AP : this._initialClientState) || void 0 === RP ? void 0 : RP.kv.get(SJ);
+         fP && this._registerEventOrActionBasedSurveys(fP), yg.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4694-L4695` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8426-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8426-L8433) · [Before (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4694-L4695)

```diff
-       set overrideRenderingFillMode(bb) {
-         this._internalMeshDataInfo._overrideRenderingFillMode = bb
+       _handleSurveyLoadError(PP, JP) {
+         this._surveyInitializationFailed = !0, yg.error(PP, JP), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: PP
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: PP
+         })
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4697-L4698` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8435-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8435-L8440) · [Before (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4697-L4698)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       onSurveysLoaded(PP) {
+         return this._surveyCallbacks.push(PP), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((JP => JP !== PP))
+         }
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4700-L4701` → after: `L8442-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8442-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8442-L8523) · [Before (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4700-L4701)

```diff
-       set material(bb) {
-         bb && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (bb.sideOrientation = null), this._setMaterial(bb)
+       getSurveys(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var RP;
+         const AP = null !== (RP = this._client) && void 0 !== RP ? RP : this._initialClientState;
+         if (!AP || this._disposed) return;
+         if (this._config.disableSurveys) return yg.info(Yj), PP([]);
+         const fP = AP.kv.get(SJ);
+         if (fP && !JP) return PP(fP, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((JP => {
+           let {
+             surveys: RP,
+             context: AP
+           } = JP;
+           this._disposed || PP(RP, AP)
+ ... (66 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4703-L4704` → after: `L8525-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8525-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8525-L8556) · [Before (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4703-L4704)

```diff
-       get source() {
-         return this._internalMeshDataInfo._source
+       _registerEventOrActionBasedSurveys(PP) {
+         var JP;
+         const RP = PP.filter((PP => function(PP) {
+           return !(!PP.start_date || PP.end_date)
+         }(PP) && (Ag(PP) || function(PP) {
+           var JP;
+           return !!(null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || null === (JP = JP.values) || void 0 === JP ? void 0 : JP.length)
+         }(PP))));
+         null === (JP = this._surveyEventReceiver) || void 0 === JP || JP.replace(RP)
+       }
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
+       }
+       _isSurveyCacheStale() {
+         var PP, JP;
+         const RP = null === (PP = null !== (JP = this._client) && void 0 !== JP ? JP : this._initialClientState) || void 0 === PP ? void 0 : PP.kv.get(GJ);
+ ... (16 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4706-L4707` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8558-L8564) · [Before (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4706-L4707)

```diff
-       get cloneMeshMap() {
-         return this._internalMeshDataInfo.meshMap
+       _notifySurveyCallbacks(PP) {
+         for (const JP of this._surveyCallbacks) try {
+           if (!PP.isLoaded) return JP([], PP);
+           this.getSurveys(JP)
+         } catch (PP) {
+           yg.error("Error in survey callback", PP)
+         }
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4709-L4710` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8566-L8569) · [Before (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4709-L4710)

```diff
-       get isUnIndexed() {
-         return this._unIndexed
+       getActiveMatchingSurveys(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!iR(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(PP, JP);
+         yg.warn("init was not called")
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4712-L4713` → after: `L8571-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8571-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8571-L8611) · [Before (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4712-L4713)

```diff
-       set isUnIndexed(bb) {
-         this._unIndexed !== bb && (this._unIndexed = bb, this._markSubMeshesAsAttributesDirty())
+       onActiveMatchingSurveysChanged(PP) {
+         var JP, RP;
+         if (this._disposed) return () => {};
+         const AP = {
+           callback: PP,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(AP), this._startActiveMatchingSurveyConditions();
+         const fP = null === (JP = null !== (RP = this._client) && void 0 !== RP ? RP : this._initialClientState) || void 0 === JP ? void 0 : JP.kv.get(SJ);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !fP && !iR(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(AP, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(AP), () => {
+           var PP;
+           AP.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((PP => PP !== AP)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (PP = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === PP || PP.call(this), t … [truncated]
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4715-L4717` → after: `L8613-L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8613-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8613-L8629) · [Before (L4715-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4715-L4717)

```diff
-       get worldMatrixInstancedBuffer() {
-         const bb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return bb ? bb.instancesData : void 0
+       _getSurveyById(PP) {
+         let JP = null;
+         return this.getSurveys((RP => {
+           var AP;
+           JP = null !== (AP = RP.find((JP => JP.id === PP))) && void 0 !== AP ? AP : null
+         })), JP
+       }
+       _checkSurveyEligibility(PP) {
+         if (iR(this._surveyManager)) return {
+           eligible: !1,
+           reason: aj
+         };
+         const JP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
+         return JP ? this._surveyManager.checkSurveyEligibility(JP) : {
+           eligible: !1,
+           reason: "Survey not found"
+ ... (1 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4719-L4721` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8631-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8631-L8644) · [Before (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4719-L4721)

```diff
-       get previousWorldMatrixInstancedBuffer() {
-         const bb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return bb ? bb.instancesPreviousData : void 0
+       _checkSurveyRenderability(PP) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+         if (iR(this._surveyManager)) return {
+           eligible: !1,
+           reason: aj
+         };
+         const JP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
+         return JP ? this._surveyManager.checkSurveyRenderability(JP) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4723-L4724` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8646-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8646-L8655) · [Before (L4723-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4723-L4724)

```diff
-       get manualUpdateOfWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.manualUpdate
+       canRenderSurvey(PP) {
+         if (iR(this._surveyManager)) return yg.warn("init was not called"), {
+           visible: !1,
+           disabledReason: aj
+         };
+         const JP = this._checkSurveyRenderability(PP);
+         return {
+           visible: JP.eligible,
+           disabledReason: JP.reason
+         }
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4726-L4727` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8657-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8657-L8676) · [Before (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4726-L4727)

```diff
-       set manualUpdateOfWorldMatrixInstancedBuffer(bb) {
-         this._instanceDataStorage.manualUpdate = bb
+       canRenderSurveyAsync(PP, JP) {
+         return iR(this._surveyManager) ? (yg.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: aj
+         })) : new Promise((RP => {
+           this.getSurveys((JP => {
+             var AP;
+             const fP = null !== (AP = JP.find((JP => JP.id === PP))) && void 0 !== AP ? AP : null;
+             if (fP) {
+               const PP = this._checkSurveyRenderability(fP);
+               RP({
+                 visible: PP.eligible,
+                 disabledReason: PP.reason
+               })
+             } else RP({
+               visible: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4729-L4730` → after: `L8678-L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8678-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8678-L8713) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4729-L4730)

```diff
-       get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.previousManualUpdate
+       renderSurvey(PP, JP, RP) {
+         var AP;
+         if (!this._configSource.isCapturing()) return;
+         if (iR(this._surveyManager)) return void yg.warn("init was not called");
+         const fP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
+         if (!(null == fP ? void 0 : fP.id)) return void yg.warn("Survey not found");
+         if (!pg.includes(fP.type)) return void yg.warn(`Surveys of type ${fP.type} cannot be rendered in the app`);
+         const sP = null == uJ ? void 0 : uJ.querySelector(JP);
+         if (sP) {
+           if (null === (AP = fP.appearance) || void 0 === AP ? void 0 : AP.surveyPopupDelaySeconds) {
+             yg.info(`Rendering survey ${fP.id} with delay of ${fP.appearance.surveyPopupDelaySeconds} seconds`);
+             const PP = setTimeout((() => {
+               var JP, AP;
+               this._renderTimeouts.delete(PP), !this._disposed && this._configSource.isCapturing() && (yg.info(`Rendering survey ${fP.id} with delay of ${null===(JP=fP.appearance)||void 0===JP?void 0:JP.surveyPopupDelaySeconds} seconds`), null === (AP = this._surveyManager) || vo … [truncated]
+             }), 1e3 * fP.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(PP)
+ ... (20 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4732-L4733` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8715-L8716) · [Before (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4732-L4733)

```diff
-       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(bb) {
-         this._instanceDataStorage.previousManualUpdate = bb
+       cancelPendingSurvey(PP) {
+         iR(this._surveyManager) ? yg.warn("init was not called") : this._surveyManager.cancelSurvey(PP)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4735-L4736` → after: `L8718-L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8718-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8718-L8720) · [Before (L4735-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4735-L4736)

```diff
-       get forceWorldMatrixInstancedBufferUpdate() {
-         return this._instanceDataStorage.forceMatrixUpdates
+       handlePageUnload() {
+         var PP, JP;
+         null === (PP = this._surveyManager) || void 0 === PP || null === (JP = PP.handlePageUnload) || void 0 === JP || JP.call(PP)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4738-L4739` → after: `L8722-L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8722-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8722-L8740) · [Before (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4738-L4739)

```diff
-       set forceWorldMatrixInstancedBufferUpdate(bb) {
-         this._instanceDataStorage.forceMatrixUpdates = bb
+     };
+ 
+     function Wj(PP, JP, RP) {
+       if (iR(PP)) return !1;
+       switch (RP) {
+         case "exact":
+           return PP === JP;
+         case "contains": {
+           const RP = JP.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(RP, "i").test(PP)
+         }
+         case "regex":
+           try {
+             return new RegExp(JP).test(PP)
+           } catch (PP) {
+             return !1
+ ... (3 more added lines; see GitHub link above)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4741-L4753` → after: `L8742-L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8742-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8742-L8771) · [Before (L4741-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4741-L4753)

```diff
-       _copySource(bb, Lb) {
-         let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Vb = this.N_();
-         if (bb._geometry && bb._geometry.applyToMesh(this), Nb.d.DeepCopy(bb, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "SFb", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
-           const Lb = bb._ranges;
-           for (const bb in Lb) Object.prototype.hasOwnProperty.call(Lb, bb) && Lb[bb] && this.createAnimationRange(bb, Lb[bb].from, Lb[bb].to)
-         }
-         if (bb.metadata && bb.metadata.clone ? this.metadata = bb.metadata.clone() : this.metadata = bb.metadata, this._internalMetadata = bb._internalMetadata, this.meshBlendingTag = bb.meshBlendingTag, sb.e && sb.e.HasTags(bb) && sb.e.AddTagsTo(this, sb.e.GetTags(bb, !0)), this … [truncated]
-           const Vb = bb.getDescendants(!0);
-           for (let bb = 0; bb < Vb.length; bb++) {
-             const Hb = Vb[bb];
-             Hb._isMesh ? (nb.parent = this, nb.doNotCloneChildren = Lb, nb.clonePhysicsImpostor = Qb, nb.cloneThinInstances = Yb, Hb.clone(this.name + "." + Hb.name, nb)) : Hb.clone && Hb.clone(this.name + "." + Hb.name, this)
+     }
+     var mj = class {
+         constructor(PP) {
+           this._instance = PP, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new bI, this._checkStep = (PP, JP) => this._checkStepEvent(PP, JP) && this._checkStepUrl(PP, JP) && this._checkStepElement(PP, JP) && this._checkStepProperties(P … [truncated]
+         }
+         init() {
+           var PP, JP;
+           TR(null === (PP = this._instance) || void 0 === PP ? void 0 : PP._addCaptureHook) || (this._captureHookUnsubscribe = null === (JP = this._instance) || void 0 === JP ? void 0 : JP._addCaptureHook(((PP, JP) => {
+             this.on(PP, JP)
+           })))
+         }
+         dispose() {
+           var PP, JP;
+           null === (PP = this._captureHookUnsubscribe) || void 0 === PP || PP.call(this), this._captureHookUnsubscribe = void 0, null === (JP = this._instance) || void 0 === JP || null === (JP = JP.autocapture) || void 0 === JP || JP.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(PP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4756-L4762` → after: `L8774-L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8774-L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8774-L8775) · [Before (L4756-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4756-L4762)

```diff
-         if (bb.morphTargetManager && (this.morphTargetManager = bb.morphTargetManager), (0, Cb.c)(Vb.getPhysicsEngine)) {
-           const Lb = Vb.getPhysicsEngine();
-           if (Qb && Lb)
-             if (1 === Lb.getPluginVersion()) {
-               const Qb = Lb.getImpostorForPhysicsObject(bb);
-               Qb && (this.physicsImpostor = Qb.clone(this))
-             } else 2 === Lb.getPluginVersion() && bb.physicsBody && bb.physicsBody.clone(this)
+         replace(PP) {
+           this._actionRegistry.clear(), this._actionEvents.clear(), this.register(PP)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4764-L4766` → after: `L8777-L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8777-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8777-L8780) · [Before (L4764-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4764-L4766)

```diff
-         for (let Hb = 0; Hb < Vb.YC.length; Hb++) {
-           const Lb = Vb.YC[Hb];
-           Lb.emitter === bb && Lb.clone(Lb.name, this)
+         on(PP, JP) {
+           null != JP && 0 != PP.length && (this._actionEvents.has(PP) || this._actionEvents.has(JP.event)) && this._actionRegistry.forEach((PP => {
+             this._checkAction(JP, PP) && this._debugEventEmitter.emit("actionCaptured", PP.name)
+           }))
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4768-L4770` → after: `L8782-L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8782-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8782-L8783) · [Before (L4768-L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4768-L4770)

```diff
-         if (this.skeleton = bb.skeleton, Yb && (bb._thinInstanceDataStorage.matrixData ? (this.yYb("matrix", new Float32Array(bb._thinInstanceDataStorage.matrixData), 16, !bb._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = bb … [truncated]
-           const Lb = bb._userThinInstanceBuffersStorage;
-           for (const bb in Lb.data) this.yYb(bb, new Float32Array(Lb.data[bb]), Lb.strides[bb], !Lb.vertexBuffers?.[bb]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[bb] = Lb.sizes[bb]
+         _addActionHook(PP) {
+           this.onAction("actionCaptured", (JP => PP(JP)))
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4772-L4847` → after: `L8785-L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8785-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8785-L8789) · [Before (L4772-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4772-L4847)

```diff
-         this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
-       }
-       constructor(bb) {
-         let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Hb = arguments.length > 4 ? arguments[4] : void 0,
-           Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         super(bb, Qb), this._internalMeshDataInfo = new Zb, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Ub, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
-           bb && Qb && (this._uniformBuffer ? this.transferToEffect(Lb) : Qb.bindOnlyWorldMatrix(Lb))
-         };
-         let rb = !1;
-         if (Yb && void 0 === Yb._addToSceneRootNodes) {
-           const bb = Yb;
-           Lb = bb.parent ?? null, Vb = bb.source ?? null, Hb = bb.doNotCloneChildren ?? !1, Sb = bb.clonePhysicsImpostor ?? !0, rb = bb.cloneThinInstances ?? !1
-         } else Lb = Yb;
- ... (60 more removed lines; see GitHub link above)
+         _checkAction(PP, JP) {
+           if (null == (null == JP ? void 0 : JP.steps)) return !1;
+           for (const RP of JP.steps)
+             if (this._checkStep(PP, RP)) return !0;
+           return !1
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4849-L4877` → after: `L8791-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8791-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8791-L8841) · [Before (L4849-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4849-L4877)

```diff
-         return null
-       }
-       removeLODLevel(bb) {
-         const Lb = this._internalMeshDataInfo;
-         for (let Qb = 0; Qb < Lb._LODLevels.length; Qb++) Lb._LODLevels[Qb].mesh === bb && (Lb._LODLevels.splice(Qb, 1), bb && (bb._masterMesh = null));
-         return this._sortLODLevels(), this
-       }
-       getLOD(bb, Lb) {
-         const Qb = this._internalMeshDataInfo;
-         if (!Qb._LODLevels || 0 === Qb._LODLevels.length) return this;
-         const Yb = Lb || this.W9().tAb,
-           Vb = bb.mode === zb.d.ORTHOGRAPHIC_CAMERA ? bb.minZ : Yb.centerWorld.subtract(bb.globalPosition).length();
-         let Hb = Vb,
-           Sb = 1;
-         if (Qb._useLODScreenCoverage) {
-           const Lb = bb.screenArea;
- ... (13 more removed lines; see GitHub link above)
+         onAction(PP, JP) {
+           return this._debugEventEmitter.on(PP, JP)
+         }
+         _checkStepUrl(PP, JP) {
+           if (null == JP ? void 0 : JP.url) {
+             var RP;
+             const AP = null == PP || null === (RP = PP.properties) || void 0 === RP ? void 0 : RP.$current_url;
+             if (!AP || "string" != typeof AP) return !1;
+             if (!Wj(AP, JP.url, JP.url_matching || "contains")) return !1
+           }
+           return !0
+         }
+         _checkStepElement(PP, JP) {
+           return !!this._checkStepHref(PP, JP) && !!this._checkStepText(PP, JP) && !!this._checkStepSelector(PP, JP)
+         }
+         _checkStepHref(PP, JP) {
+ ... (35 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4880-L4906` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8845-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8845-L8847) · [Before (L4880-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4880-L4906)

```diff
-         return this.onLODLevelSelection && this.onLODLevelSelection(Hb, this, this), this
-       }
-       get geometry() {
-         return this._geometry
-       }
-       getTotalVertices() {
-         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
-       }
-       getVerticesData(bb, Lb, Qb, Yb) {
-         if (!this._geometry) return null;
-         let Vb = Yb ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[bb]?.getFloatData(this.instances.length + 1, Qb || Lb && 1 !== this._geometry.meshes.length);
-         return Vb || (Vb = this._geometry.getVerticesData(bb, Lb, Qb)), Vb
-       }
-       copyVerticesData(bb, Lb) {
-         this._geometry && this._geometry.copyVerticesData(bb, Lb)
-       }
- ... (11 more removed lines; see GitHub link above)
+         _getElementsList(PP) {
+           var JP;
+           return null == (null == PP || null === (JP = PP.properties) || void 0 === JP ? void 0 : JP.$elements) ? [] : null == PP ? void 0 : PP.properties.$elements
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4908-L4911` → after: `L8849-L8915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8849-L8915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8849-L8915) · [Before (L4908-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4908-L4911)

```diff
-         return this._geometry.isVertexBufferUpdatable(bb)
-       }
-       getVerticesDataKinds(bb) {
-         if (!this._geometry) {
+         _checkStepProperties(PP, JP) {
+           return !(null == JP ? void 0 : JP.properties) || 0 === JP.properties.length || Gg(JP.properties.reduce(((PP, JP) => {
+             const RP = HR(JP.value) ? JP.value.map(String) : null != JP.value ? [String(JP.value)] : [];
+             return PP[JP.key] = {
+               values: RP,
+               operator: JP.operator || "exact"
+             }, PP
+           }), {}), null == PP ? void 0 : PP.properties)
+         }
+       },
+       Oj = class {
+         constructor(PP, JP) {
+           var RP, AP;
+           this._pendingActivatedItems = [], this._instance = PP, this._onActivationChanged = JP, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (RP = this._instance) || void 0 === RP || null = … [truncated]
+         }
+         _shouldPersistArmedActivation(PP) {
+ ... (51 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4913-L4914` → after: `L8917-L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8917-L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L8917-L9101) · [Before (L4913-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4913-L4914)

```diff
-           if (this._delayInfo)
-             for (const Lb of this._delayInfo) bb.push(Lb);
+           RP.forEach((PP => {
+             var JP;
+             null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || JP.values.forEach((JP => {
+               if (fP.push(JP), JP.name) {
+                 var RP;
+                 const AP = null !== (RP = this._actionToItems.get(JP.name)) && void 0 !== RP ? RP : [];
+                 AP.includes(PP.id) || AP.push(PP.id), this._actionToItems.set(JP.name, AP)
+               }
+             }))
+           })), JP ? this._actionMatcher.replace(fP) : this._actionMatcher.register(fP)
+         }
+         _mergeItemMaps(PP, JP) {
+           JP.forEach(((JP, RP) => {
+             var AP;
+             const fP = null !== (AP = PP.get(RP)) && void 0 !== AP ? AP : [];
+             JP.forEach((PP => {
+ ... (169 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4917-L4967` → after: `L9104-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9104-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9104-L9213) · [Before (L4917-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4917-L4967)

```diff
-         const Lb = this._geometry.getVerticesDataKinds();
-         if (!bb && this._userInstancedBuffersStorage)
-           for (const Qb in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Lb.indexOf(Qb) && Lb.push(Qb);
-         return Lb
-       }
-       getTotalIndices() {
-         return this._geometry ? this._geometry.getTotalIndices() : 0
-       }
-       trb(bb, Lb) {
-         return this._geometry ? this._geometry.trb(bb, Lb) : []
-       }
-       get isBlocked() {
-         return null !== this._masterMesh && void 0 !== this._masterMesh
-       }
-       isReady() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
- ... (35 more removed lines; see GitHub link above)
+         _getActivatedSessionKey() {
+           return wJ
+         }
+         _getActivationTimestampsKey() {
+           return IJ
+         }
+         _writeActivationTimestamps(PP) {
+           var JP;
+           null === (JP = this._instance) || void 0 === JP || null === (JP = JP.persistence) || void 0 === JP || JP.register({
+             $surveys_activated_timestamps: PP
+           })
+         }
+         _clearActivationTimestampsStore() {
+           var PP;
+           null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP || PP.unregister("$surveys_activated_timestamps")
+         }
+ ... (94 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4970-L5032` → after: `L9216-L9242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9216-L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9216-L9242) · [Before (L4970-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L4970-L5032)

```diff
-         for (const rb of this._internalMeshDataInfo._LODLevels)
-           if (rb.mesh && !rb.mesh.isReady(Vb)) return !1;
-         return !0
-       }
-       get areNormalsFrozen() {
-         return this._internalMeshDataInfo._areNormalsFrozen
-       }
-       BG() {
-         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
-       }
-       unfreezeNormals() {
-         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
-       }
-       set overridenInstanceCount(bb) {
-         this._instanceDataStorage.overridenInstanceCount = bb
-       }
- ... (47 more removed lines; see GitHub link above)
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
+         }
+         isCapturing() {
+           return this._instance.is_capturing()
+         }
+         getExtensions() {
+           const PP = null == GR ? void 0 : GR.__PosthogExtensions__;
+           if (!PP) return;
+           const {
+             generateSurveys: JP,
+             loadExternalDependency: RP
+           } = PP;
+           return {
+             generateSurveys: JP ? PP => JP(this._instance, PP) : void 0,
+             loadExternalDependency: RP ? PP => RP(this._instance, "surveys", PP) : void 0
+ ... (11 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5034-L5046` → after: `L9244-L9249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9244-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9244-L9249) · [Before (L5034-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5034-L5046)

```diff
-           if (bb) Vb = !0;
-           else
-             for (const bb of this.bC) {
-               if (bb.indexStart + bb.indexCount > Yb) {
-                 Vb = !0;
-                 break
-               }
-               if (bb.verticesStart + bb.verticesCount > Lb) {
-                 Vb = !0;
-                 break
-               }
-             }
-           if (!Vb) return this.bC[0]
+           const fP = this._instance.onFeatureFlags((() => {
+             AP && PP()
+           }));
+           return AP = !0, () => {
+             AP = !1, JP(), fP(), null == bJ || bJ.removeEventListener("PHSurveyShown", RP)
+           }
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5048-L5068` → after: `L9251-L9298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9251-L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9251-L9298) · [Before (L5048-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5048-L5068)

```diff
-         return this.releaseSubMeshes(), new ob.b(0, 0, Lb, 0, this.getTotalIndices() || (this.isUnIndexed ? Lb : 0), this)
-       }
-       subdivide(bb) {
-         if (bb < 1) return;
-         const Lb = this.getTotalIndices();
-         let Qb = Lb / bb | 0,
-           Yb = 0;
-         for (; Qb % 3 !== 0;) Qb++;
-         this.releaseSubMeshes();
-         for (let Vb = 0; Vb < bb && !(Yb >= Lb); Vb++) ob.b.CreateFromIndices(0, Yb, Yb + Qb >= Lb ? Lb - Yb : Qb, this, void 0, !1), Yb += Qb;
-         this.refreshBoundingInfo(), this.synchronizeInstances()
-       }
-       setVerticesData(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Yb = arguments.length > 3 ? arguments[3] : void 0;
-         if (this._geometry) this._geometry.setVerticesData(bb, Lb, Qb, Yb);
- ... (5 more removed lines; see GitHub link above)
+       };
+     const Nj = (null == bJ ? void 0 : bJ.location) ? Ql(bJ.location.hash, "__posthog") || Ql(location.hash, "state") : null,
+       cj = "_postHogToolbarParams",
+       Fj = dS("[Toolbar]"),
+       kj = dS("[FeatureFlags]"),
+       qj = dS("[FeatureFlags]", {
+         debugEnabled: !0
+       }),
+       ej = "\" failed. Feature flags didn't load in time.",
+       dj = [502, 504],
+       Kj = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
+       Bj = "connection_error",
+       Qj = PP => {
+         const JP = {};
+         for (let RP = 0; PP.length > RP; RP++) JP[PP[RP]] = !0;
+         return JP
+ ... (32 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5070` → after: `L9300-L9302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9300-L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9300-L9302) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5070)

```diff
-         return this
+         return this._initializingClient = PP, this._logger = PP.logger.createLogger("[FeatureFlags]"), hj(PP.kv.initialize(), (() => {
+           this._initializingClient === PP && (this._initializingClient = void 0, this._client = PP, this._finishSetup(PP))
+         }))
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5072-L5073` → after: `L9304-L9308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9304-L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9304-L9308) · [Before (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5072-L5073)

```diff
-       removeVerticesData(bb) {
-         this._geometry && this._geometry.removeVerticesData(bb)
+       _finishSetup(PP) {
+         var JP;
+         if (this._client === PP) return this._window && ES(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = PP.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagVal … [truncated]
+           this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
+         })), this._rebuildEventProperties(), this.initialize()
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5075-L5078` → after: `L9310-L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9310-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9310-L9311) · [Before (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5075-L5078)

```diff
-       markVerticesDataAsUpdatable(bb) {
-         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const Qb = this.getVertexBuffer(bb);
-         Qb && Qb.isUpdatable() !== Lb && this.setVerticesData(bb, this.getVerticesData(bb), Lb)
+       _resumeConfiguredInterval() {
+         this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5080-L5083` → after: `L9313-L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9313-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9313-L9321) · [Before (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5080-L5083)

```diff
-       setVerticesBuffer(bb) {
-         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         return this._geometry || (this._geometry = pb.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(bb, Qb, Lb), this
+       _syncAutomaticRefresh() {
+         var PP;
+         const JP = this._config.refreshIntervalMs,
+           RP = !this._config.remoteRequestsDisabled && this._document && !TR(JP) && JP > 0 ? JP : void 0;
+         this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = RP), RP !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), TR(RP) || (this._refreshIntervalMs = RP, this._dueRefreshIntervalMs = RP, this._scheduleNextRefresh(), (null === (PP = this._document) || … [truncated]
+           ES(this._document, PP, this._onUserInteraction, {
+             capture: !0
+           })
+         })))))
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5085-L5086` → after: `L9323-L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9323-L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9323-L9324) · [Before (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5085-L5086)

```diff
-       updateVerticesData(bb, Lb, Qb, Yb) {
-         return this._geometry ? (Yb ? (this.makeGeometryUnique(), this.updateVerticesData(bb, Lb, Qb, !1)) : this._geometry.updateVerticesData(bb, Lb, Qb), this) : this
+       _scheduleNextRefresh() {
+         TR(this._refreshIntervalMs) || (TR(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5088-L5123` → after: `L9326-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9326-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9326-L9333) · [Before (L5088-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5088-L5123)

```diff
-       updateMeshPositions(bb) {
-         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const Qb = this.getVerticesData(eb.j.PositionKind);
-         if (!Qb) return this;
-         if (bb(Qb), this.updateVerticesData(eb.j.PositionKind, Qb, !1, !1), Lb) {
-           const bb = this.trb(),
-             Lb = this.getVerticesData(eb.j.NormalKind);
-           if (!Lb) return this;
-           Kb.c.ComputeNormals(Qb, bb, Lb), this.updateVerticesData(eb.j.NormalKind, Lb, !1, !1)
-         }
-         return this
-       }
-       makeGeometryUnique() {
-         if (!this._geometry) return this;
-         if (1 === this._geometry.meshes.length) return this;
-         const bb = this._geometry,
- ... (20 more removed lines; see GitHub link above)
+       _stopAutomaticRefresh() {
+         var PP, JP;
+         TR(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (PP = this._document) || void 0 === PP || null === (JP = PP.removeEventListener) || void 0 === JP || JP.call(PP, "visibilitychange", this._onVisibilityChange), KS( … [truncated]
+           var JP, RP;
+           null === (JP = this._document) || void 0 === JP || null === (RP = JP.removeEventListener) || void 0 === RP || RP.call(JP, PP, this._onUserInteraction, {
+             capture: !0
+           })
+         }))), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5125-L5127` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9335-L9336) · [Before (L5125-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5125-L5127)

```diff
-       updateIndices(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return this._geometry ? (this._geometry.updateIndices(bb, Lb, Qb), this) : this
+       destroy() {
+         this._dispose()
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5129-L5130` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9338-L9339) · [Before (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5129-L5130)

```diff
-       toLeftHanded() {
-         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
+       dispose() {
+         this._dispose()
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5132-L5151` → after: `L9341-L9343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9341-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9341-L9343) · [Before (L5132-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5132-L5151)

```diff
-       _bind(bb, Lb, Qb) {
-         let Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (!this._geometry) return this;
-         const Vb = this.N_().MG();
-         let Hb;
-         if (this._unIndexed)
-           if (this._getRenderingFillMode(Qb) === jb.c.WireFrameFillMode) Hb = bb._getLinesIndexBuffer(this.trb(), Vb);
-           else Hb = null;
-         else switch (this._getRenderingFillMode(Qb)) {
-           case jb.c.PointFillMode:
-             Hb = null;
-             break;
-           case jb.c.WireFrameFillMode:
-             Hb = bb._getLinesIndexBuffer(this.trb(), Vb);
-             break;
-           default:
- ... (4 more removed lines; see GitHub link above)
+       _dispose() {
+         var PP, JP, RP;
+         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "NR"), this._settleReloads(this._activeReloads, "NR"), this._client && (this._clearDebouncer(), null … [truncated]
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5153-L5163` → after: `L9345-L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9345-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9345-L9346) · [Before (L5153-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5153-L5163)

```diff
-       _bindDirect(bb, Lb) {
-         let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (!this._geometry) return this;
-         if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(bb), Qb && this._userInstancedBuffersStorage && !this.hasThinInstances) {
-           if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
-             const bb = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-             for (const Lb in bb) this._userInstancedBuffersStorage.vertexBuffers[Lb] = bb[Lb]
-           }
-           this._geometry._bind(bb, Lb, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
-         } else this._geometry._bind(bb, Lb);
-         return this
+       get _config() {
+         return this._configSource.get()
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5165-L5171` → after: `L9348-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9348-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9348-L9350) · [Before (L5165-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5165-L5171)

```diff
-       _draw(bb, Lb, Qb) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
-         const Yb = this.N_().MG(),
-           Vb = Yb._currentMaterialContext,
-           Hb = Vb && Vb.useVertexPulling;
-         return this._unIndexed && Lb !== jb.c.WireFrameFillMode || Lb == jb.c.PointFillMode ? Yb.drawArraysType(Lb, bb.verticesStart, bb.verticesCount, this.forcedInstanceCount || Qb) : Lb == jb.c.WireFrameFillMode ? Yb.drawElementsType(Lb, 0, bb._linesIndexCount, this.forcedInst … [truncated]
+       _prop(PP) {
+         var JP;
+         return this._bootstrapState && PP in this._bootstrapState ? this._bootstrapState[PP] : null === (JP = this._client) || void 0 === JP ? void 0 : JP.kv.get(PP)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5173-L5174` → after: `L9352-L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9352-L9353) · [Before (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5173-L5174)

```diff
-       registerBeforeRender(bb) {
-         return this.onBeforeRenderObservable.add(bb), this
+       _clearBootstrapState() {
+         return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5176-L5177` → after: `L9355-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9355-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9355-L9357) · [Before (L5176-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5176-L5177)

```diff
-       unregisterBeforeRender(bb) {
-         return this.onBeforeRenderObservable.removeCallback(bb), this
+       _fallBackToPersistedFlags() {
+         var PP;
+         return !TR(null === (PP = this._client) || void 0 === PP ? void 0 : PP.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5179-L5180` → after: `L9359-L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9359-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9359-L9363) · [Before (L5179-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5179-L5180)

```diff
-       registerAfterRender(bb) {
-         return this.onAfterRenderObservable.add(bb), this
+       _set(PP) {
+         this._persist((() => {
+           var JP;
+           return null === (JP = this._client) || void 0 === JP ? void 0 : JP.kv.set(PP)
+         }))
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5182-L5183` → after: `L9365-L9398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9365-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9365-L9398) · [Before (L5182-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5182-L5183)

```diff
-       unregisterAfterRender(bb) {
-         return this.onAfterRenderObservable.removeCallback(bb), this
+       _markCrossTabFeatureFlagSnapshot(PP, JP, RP) {
+         if (!this._crossTabPersistence || !PP.$enabled_feature_flags) return;
+         const AP = this._prop("$enabled_feature_flags") || {},
+           fP = PP.$enabled_feature_flags || {},
+           sP = JP.flags || JP.featureFlags,
+           SP = JP.flags ? Object.entries(JP.flags).filter((PP => {
+             let [, JP] = PP;
+             return !(null == JP ? void 0 : JP.failed)
+           })).map((PP => {
+             let [JP] = PP;
+             return JP
+           })) : [],
+           wP = !!JP.errorsWhileComputingFlags && !!JP.flags,
+           yP = wP ? SP : RP && !HR(sP) ? Object.keys(sP || {}) : Array.from(new Set([...Object.keys(AP), ...Object.keys(fP)])),
+           zP = this._prop("$feature_flag_payloads") || {},
+           pP = PP.$feature_flag_payloads || {},
+ ... (18 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5185-L5292` → after: `L9400-L9404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9400-L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9400-L9404) · [Before (L5185-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5185-L5292)

```diff
-       _getInstancesRenderList(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Qb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
-         if (this._instanceDataStorage.isFrozen) {
-           if (Lb) return Qb.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[bb] = !1, Qb.batchCacheReplacementModeInFrozenMode.renderSelf[bb] = !0, Qb.batchCacheReplacementModeInFrozenMode;
-           if (Qb.previousBatch) return Qb.previousBatch
-         }
-         const Yb = this.N_(),
-           Vb = Yb._isInIntermediateRendering(),
-           Hb = Vb ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
-           Sb = Qb.batchCache;
-         if (Sb.mustReturn = !1, Sb.renderSelf[bb] = Lb || !Hb && this.isEnabled() && this.isVisible, Sb.visibleInstances[bb] = null, Qb.visibleInstances && !Lb) {
-           const Lb = Qb.visibleInstances,
-             Hb = Yb.getRenderId(),
-             rb = Vb ? Lb.intermediateDefaultRenderId : Lb.defaultRenderId;
-           Sb.visibleInstances[bb] = Lb[Hb], !Sb.visibleInstances[bb] && rb && (Sb.visibleInstances[bb] = Lb[rb])
- ... (92 more removed lines; see GitHub link above)
+       _persist(PP) {
+         try {
+           PP()
+         } catch (PP) {
+           this._logger.error("Failed to update feature flag persistence", PP)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5296-L5311` → after: `L9407-L9411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9407-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9407-L9411) · [Before (L5296-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5296-L5311)

```diff
-       _disposeInstanceDataStorageRenderPass(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         bb?.instancesBuffer && (Lb && bb.instancesBuffer.dispose(), bb.instancesBuffer = null), bb?.instancesPreviousBuffer && (Lb && bb.instancesPreviousBuffer.dispose(), bb.instancesPreviousBuffer = null)
-       }
-       _rebuild() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Lb in this._instanceDataStorage.renderPasses) {
-           const Qb = this._instanceDataStorage.renderPasses[Lb];
-           this._disposeInstanceDataStorageRenderPass(Qb, bb)
-         }
-         if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, bb), this._userInstancedBuffersStorage) {
-           for (const Lb in this._userInstancedBuffersStorage.vertexBuffers) {
-             const Qb = this._userInstancedBuffersStorage.vertexBuffers[Lb];
-             Qb && (bb && Qb.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Lb] = null)
-           }
-           this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
+       _rebuildEventProperties() {
+         const PP = {};
+         for (const AP of [GP, LP, gP, HP]) {
+           const JP = this._prop(AP);
+           TR(JP) || (PP[AP] = JP)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5313` → after: `L9413-L9441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9413-L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9413-L9441) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5313)

```diff
-         this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(bb)
+         this._baseEventProperties = PP;
+         const JP = Lf({}, PP),
+           RP = this._prop(vP);
+         if (RP)
+           for (const [AP, fP] of Object.entries(RP)) JP[`$feature/${AP}`] = fP;
+         this._eventPropertiesWithFlagValues = JP
+       }
+       _isCacheStale() {
+         const PP = this._config.cacheTtlMs;
+         if (!PP || 0 >= PP) return !1;
+         const JP = this._prop(IP);
+         return "number" != typeof JP || Date.now() - JP > PP
+       }
+       _checkAndTriggerStaleRefresh() {
+         return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5315-L5476` → after: `L9443-L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9443-L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9443-L9457) · [Before (L5315-L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5315-L5476)

```diff
-       _releaseRenderPassId(bb) {
-         const Lb = this._instanceDataStorage.renderPasses[bb];
-         if (Lb && (this._disposeInstanceDataStorageRenderPass(Lb, !0), delete this._instanceDataStorage.renderPasses[bb]), this._userInstancedBuffersStorage?.renderPasses) {
-           const Lb = this._userInstancedBuffersStorage.renderPasses[bb];
-           if (Lb)
-             for (const bb in Lb) Lb[bb]?.dispose();
-           delete this._userInstancedBuffersStorage.renderPasses[bb]
-         }
-         const Qb = this._userInstancedBuffersStorage?.interleavedBuffers;
-         Qb?.[bb] && (Qb[bb].buffer.dispose(), delete Qb[bb])
-       }
-       _freeze() {
-         if (this.bC) {
-           for (let bb = 0; bb < this.bC.length; bb++) this._getInstancesRenderList(bb);
-           this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
-         }
- ... (146 more removed lines; see GitHub link above)
+       initialize() {
+         var PP, JP;
+         const RP = this._config,
+           AP = null !== (PP = null === (JP = RP.bootstrap) || void 0 === JP ? void 0 : JP.featureFlags) && void 0 !== PP ? PP : {};
+         if (Object.keys(AP).length) {
+           var fP, sP;
+           const PP = null !== (fP = null === (sP = RP.bootstrap) || void 0 === sP ? void 0 : sP.featureFlagPayloads) && void 0 !== fP ? fP : {},
+             JP = Object.keys(AP).filter((PP => !TR(AP[PP]))).reduce(((PP, JP) => (PP[JP] = AP[JP], PP)), {}),
+             SP = Object.keys(PP).filter((PP => JP[PP])).reduce(((JP, RP) => (JP[RP] = PP[RP], JP)), {});
+           return this._receivedFeatureFlags({
+             featureFlags: JP,
+             featureFlagPayloads: SP
+           }, void 0, {
+             persist: !1
+           })
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5480-L5489` → after: `L9460-L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9460-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9460-L9476) · [Before (L5480-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5480-L5489)

```diff
-       _normalizeSkinWeightsAndExtra() {
-         const bb = this.getVerticesData(eb.j.MatricesWeightsExtraKind),
-           Lb = this.getVerticesData(eb.j.MatricesWeightsKind),
-           Qb = Lb.length;
-         for (let Yb = 0; Yb < Qb; Yb += 4) {
-           let Qb = Lb[Yb] + Lb[Yb + 1] + Lb[Yb + 2] + Lb[Yb + 3];
-           if (Qb += bb[Yb] + bb[Yb + 1] + bb[Yb + 2] + bb[Yb + 3], 0 === Qb) Lb[Yb] = 1;
-           else {
-             const Vb = 1 / Qb;
-             Lb[Yb] *= Vb, Lb[Yb + 1] *= Vb, Lb[Yb + 2] *= Vb, Lb[Yb + 3] *= Vb, bb[Yb] *= Vb, bb[Yb + 1] *= Vb, bb[Yb + 2] *= Vb, bb[Yb + 3] *= Vb
+       updateFlags(PP, JP, RP) {
+         var AP, fP;
+         const sP = (null == RP ? void 0 : RP.merge) && null !== (AP = this._prop("$enabled_feature_flags")) && void 0 !== AP ? AP : {},
+           SP = (null == RP ? void 0 : RP.merge) && null !== (fP = this._prop("$feature_flag_payloads")) && void 0 !== fP ? fP : {},
+           GP = Lf(Lf({}, sP), PP),
+           lP = Lf(Lf({}, SP), JP),
+           wP = {};
+         for (const [IP, gP] of Object.entries(GP)) wP[IP] = {
+           key: IP,
+           enabled: xs(gP),
+           variant: Ls(gP),
+           reason: void 0,
+           metadata: TR(null == lP ? void 0 : lP[IP]) ? void 0 : {
+             id: 0,
+             version: void 0,
+             description: void 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5502-L5539` → after: `L9479-L9484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9479-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9479-L9484) · [Before (L5502-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5502-L5539)

```diff
-         const Qb = Lb.length;
-         let Yb = 0,
-           Vb = 0,
-           Hb = 0,
-           Sb = 0;
-         const rb = null === bb ? 4 : 8,
-           fb = [];
-         for (let Xb = 0; Xb <= rb; Xb++) fb[Xb] = 0;
-         for (let Xb = 0; Xb < Qb; Xb += 4) {
-           let Qb = Lb[Xb],
-             mb = Qb,
-             Ab = 0 === mb ? 0 : 1;
-           for (let Vb = 1; Vb < rb; Vb++) {
-             const Hb = Vb < 4 ? Lb[Xb + Vb] : bb[Xb + Vb - 4];
-             Hb > Qb && Yb++, 0 !== Hb && Ab++, mb += Hb, Qb = Hb
-           }
- ... (22 more removed lines; see GitHub link above)
+         this._receivedFeatureFlags({
+           flags: wP
+         })
+       }
+       get hasLoadedFlags() {
+         return this._hasLoadedFlags
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5541-L5543` → after: `L9486-L9529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9486-L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9486-L9529) · [Before (L5541-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5541-L5543)

```diff
-       _checkDelayState() {
-         const bb = this.N_();
-         return this._geometry ? this._geometry.load(bb) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(bb)), this
+       getFlags() {
+         return Object.keys(this.getFlagVariants())
+       }
+       getFlagsWithDetails() {
+         const PP = this._prop(lP),
+           JP = this._prop(HP),
+           RP = this._prop(ZP);
+         if (!RP && !JP) return PP || {};
+         const AP = QS({}, PP || {}),
+           fP = [...new Set([...Object.keys(RP || {}), ...Object.keys(JP || {})])];
+         for (const GP of fP) {
+           var sP, SP;
+           const PP = AP[GP],
+             fP = null == JP ? void 0 : JP[GP],
+             lP = TR(fP) ? null !== (sP = null == PP ? void 0 : PP.enabled) && void 0 !== sP && sP : !!fP,
+             wP = TR(fP) ? null == PP ? void 0 : PP.variant : "string" == typeof fP ? fP : void 0,
+ ... (28 more added lines; see GitHub link above)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5545-L5548` → after: `L9531-L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9531-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9531-L9558) · [Before (L5545-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5545-L5548)

```diff
-       _queueLoad(bb) {
-         bb.addPendingData(this);
-         const Lb = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
-         return (async () => {
+       getFlagVariants() {
+         const PP = this._prop(vP),
+           JP = this._prop(HP);
+         if (!JP) return PP || {};
+         const RP = QS({}, PP || {}),
+           AP = Object.keys(JP);
+         for (let fP = 0; AP.length > fP; fP++) RP[AP[fP]] = JP[AP[fP]];
+         return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
+           enabledFlags: PP,
+           overriddenFlags: JP,
+           finalFlags: RP
+         }), this._override_warning = !0), RP
+       }
+       getFlagPayloads() {
+         const PP = this._prop(LP),
+           JP = this._prop(ZP);
+ ... (12 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5550-L5553` → after: `L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9560) · [Before (L5550-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5550-L5553)

```diff
-             const Qb = await bb._loadDelayedFileAsync(this.delayLoadingFile, Lb, !0);
-             Qb instanceof ArrayBuffer ? this._delayLoadingFunction(Qb, this) : this._delayLoadingFunction(JSON.parse(Qb), this);
-             for (const bb of this.instances) bb.refreshBoundingInfo(), bb._syncSubMeshes();
-             this.delayLoadState = 1, bb.removePendingData(this)
+             PP()
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5555` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9562) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5555)

```diff
-             bb.removePendingData(this), bb.nC || hb.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Qb}`)
+             this._logger.error("Error while running feature flags reloading callback", PP)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5557` → after: `L9564-L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9564-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9564-L9566) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5557)

```diff
-         })(), this
+         })), this._reloadDebouncer = setTimeout((() => {
+           this._callFlagsEndpoint()
+         }), 5)))
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5559-L5560` → after: `L9568-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9568-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9568-L9573) · [Before (L5559-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5559-L5560)

```diff
-       isInFrustum(bb) {
-         return 2 !== this.delayLoadState && (!!super.isInFrustum(bb) && (this._checkDelayState(), !0))
+       reloadFeatureFlagsAsync() {
+         return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
+           status: "skipped"
+         }) : new Promise((PP => {
+           this._pendingReloads.add(PP), this.reloadFeatureFlags()
+         }))
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5562-L5592` → after: `L9575-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9575-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9575-L9578) · [Before (L5562-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5562-L5592)

```diff
-       setMaterialById(bb) {
-         const Lb = this.N_().materials;
-         let Qb;
-         for (Qb = Lb.length - 1; Qb > -1; Qb--)
-           if (Lb[Qb].id === bb) return this.material = Lb[Qb], this;
-         const Yb = this.N_().multiMaterials;
-         for (Qb = Yb.length - 1; Qb > -1; Qb--)
-           if (Yb[Qb].id === bb) return this.material = Yb[Qb], this;
-         return this
-       }
-       getAnimatables() {
-         const bb = [];
-         return this.material && bb.push(this.material), this.skeleton && bb.push(this.skeleton), bb
-       }
-       bakeTransformIntoVertices(bb) {
-         if (!this.isVerticesDataPresent(eb.j.PositionKind)) return this;
- ... (15 more removed lines; see GitHub link above)
+       _settleReloads(PP, JP) {
+         PP.forEach((PP => PP({
+           status: JP
+         }))), PP.clear()
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5594-L5596` → after: `L9580-L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9580-L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9580-L9581) · [Before (L5594-L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5594-L5596)

```diff
-       bakeCurrentTransformIntoVertices() {
-         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(bb), this
+       _clearDebouncer() {
+         clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5598-L5599` → after: `L9583-L9586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9583-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9583-L9586) · [Before (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5598-L5599)

```diff
-       get _positions() {
-         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
+       onReloading(PP) {
+         return this._reloadingHandlers.push(PP), () => {
+           this._reloadingHandlers = this._reloadingHandlers.filter((JP => JP !== PP))
+         }
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5601-L5602` → after: `L9588-L9589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9588-L9589) · [Before (L5601-L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5601-L5602)

```diff
-       _resetPointsArrayCache() {
-         return this._geometry && this._geometry._resetPointsArrayCache(), this
+       ensureFlagsLoaded() {
+         this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5604-L5605` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9591-L9592) · [Before (L5604-L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5604-L5605)

```diff
-       _generatePointsArray() {
-         return !!this._geometry && this._geometry._generatePointsArray()
+       setAnonymousDistinctId(PP) {
+         this.$anon_distinct_id = PP
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5607-L5616` → after: `L9594-L9595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9594-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9594-L9595) · [Before (L5607-L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5607-L5616)

```diff
-       clone() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Qb = arguments.length > 2 ? arguments[2] : void 0,
-           Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (Lb && void 0 === Lb._addToSceneRootNodes) {
-           const Qb = Lb;
-           return nb.source = this, nb.doNotCloneChildren = Qb.doNotCloneChildren, nb.clonePhysicsImpostor = Qb.clonePhysicsImpostor, nb.cloneThinInstances = Qb.cloneThinInstances, new vb(bb, this.N_(), nb)
-         }
-         return new vb(bb, this.N_(), Lb, this, Qb, Yb)
+       setReloadingPaused(PP) {
+         this._reloadingDisabled = PP
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5618-L5686` → after: `L9597-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9597-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9597-L9598) · [Before (L5618-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5618-L5686)

```diff
-       dispose(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
-         const Qb = this._internalMeshDataInfo;
-         if (Qb._onBeforeDrawObservable && Qb._onBeforeDrawObservable.clear(), Qb._onBeforeBindObservable && Qb._onBeforeBindObservable.clear(), Qb._onBeforeRenderObservable && Qb._onBeforeRenderObservable.clear(), Qb._onAfterRenderObservable && Qb._onAfterRenderObservable.clear() … [truncated]
-           if (Qb.meshMap)
-             for (const bb in Qb.meshMap) {
-               const Lb = Qb.meshMap[bb];
-               Lb && (Lb._internalMeshDataInfo._source = null, Qb.meshMap[bb] = void 0)
-             }
-           Qb._source && Qb._source._internalMeshDataInfo.meshMap && (Qb._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
-         } else {
-           const bb = this.N_().meshes;
-           for (const Lb of bb) {
-             const bb = Lb;
-             bb._internalMeshDataInfo && bb._internalMeshDataInfo._source && bb._internalMeshDataInfo._source === this && (bb._internalMeshDataInfo._source = null)
- ... (53 more removed lines; see GitHub link above)
+       resetFlagCallReported() {
+         this._remove(pP)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5688-L5698` → after: `L9600-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9600-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9600-L9629) · [Before (L5688-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5688-L5698)

```diff
-       _convertToUnIndexedMesh() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lb = this.getVerticesDataKinds().filter((bb => !this.getVertexBuffer(bb)?.getIsInstanced())),
-           Qb = this.trb(!1, !0),
-           Yb = {},
-           Vb = (bb, Lb) => {
-             const Yb = new Float32Array(Qb.length * Lb);
-             let Vb = 0;
-             for (let Hb = 0; Hb < Qb.length; Hb++)
-               for (let Sb = 0; Sb < Lb; Sb++) Yb[Vb++] = bb[Qb[Hb] * Lb + Sb];
-             return Yb
+       _callFlagsEndpoint(PP) {
+         var JP;
+         this._clearDebouncer();
+         const RP = this._client;
+         if (!RP || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
+         if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
+         const AP = {
+           token: RP.projectToken,
+           distinct_id: RP.distinctId,
+           groups: RP.groups,
+           $anon_distinct_id: this.$anon_distinct_id,
+           person_properties: Lf(Lf(Lf({}, RP.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
+             $lib: RP.library.name,
+             $lib_version: RP.library.version
+           }),
+           group_properties: this._prop(yP),
+ ... (14 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5700-L5733` → after: `L9631-L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9631-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9631-L9672) · [Before (L5700-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5700-L5733)

```diff
-           Hb = this.W9(),
-           Sb = this.geometry ? this.bC.slice(0) : [];
-         for (const rb of Lb) Yb[rb] = this.getVerticesData(rb);
-         for (const rb of Lb) {
-           const Lb = this.getVertexBuffer(rb),
-             Hb = Lb.getSize();
-           if (bb && rb === eb.j.NormalKind) {
-             const bb = this._getFlattenedNormals(Qb, Yb[eb.j.PositionKind]);
-             this.setVerticesData(eb.j.NormalKind, bb, Lb.isUpdatable(), Hb)
-           } else this.setVerticesData(rb, Vb(Yb[rb], Hb), Lb.isUpdatable(), Hb)
-         }
-         if (this.morphTargetManager) {
-           for (let Lb = 0; Lb < this.morphTargetManager.numTargets; Lb++) {
-             const Yb = this.morphTargetManager.getTarget(Lb),
-               Hb = Yb.getPositions();
-             Yb.FFb(Vb(Hb, 3));
- ... (18 more removed lines; see GitHub link above)
+           jP = PP => {
+             var JP, RP;
+             const fP = null !== (JP = PP.json) && void 0 !== JP ? JP : {},
+               sP = 200 !== PP.statusCode;
+             if (this._requestInFlight = !1, lP !== this._requestGeneration) return void gP();
+             if (this._trackStatusZeroReachability(PP.statusCode), sP || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), AP.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(IP, "skipped");
+             this._flagsLoadedFromRemote = !sP;
+             const GP = [];
+             PP.error ? GP.push(PP.error instanceof Error && "AbortError" === PP.error.name ? "timeout" : PP.error instanceof Error ? Bj : "unknown_error") : 200 !== PP.statusCode && GP.push(`api_error_${PP.statusCode}`), fP.errorsWhileComputingFlags && GP.push("errors_while_compu … [truncated]
+             const jP = !!(null === (RP = fP.quotaLimited) || void 0 === RP ? void 0 : RP.includes("feature_flags"));
+             jP && GP.push("quota_limited"), this._set({
+               [wP]: GP
+             }), jP ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : AP.disable_flags || this._receivedFeatureFlags … [truncated]
+               partialResponse: SP
+             }), this._settleReloads(IP, AP.disable_flags ? "skipped" : GP.length || !fP.flags && !fP.featureFlags ? "error" : "loaded"), gP()
+           },
+ ... (26 more added lines; see GitHub link above)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5735-L5736` → after: `L9674-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9674-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9674-L9675) · [Before (L5735-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5735-L5736)

```diff
-       convertToFlatShadedMesh() {
-         return this._convertToUnIndexedMesh(!0)
+       _hasStatusZeroCircuitBreakerTripped() {
+         return kl(this._consecutiveStatusZeroFailures, 3)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5738-L5739` → after: `L9677-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9677-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9677-L9678) · [Before (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5738-L5739)

```diff
-       convertToUnIndexedMesh() {
-         return this._convertToUnIndexedMesh()
+       _trackStatusZeroReachability(PP) {
+         this._consecutiveStatusZeroFailures = ql(PP, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5741-L5810` → after: `L9680-L9724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9680-L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9680-L9724) · [Before (L5741-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5741-L5810)

```diff
-       flipFaces() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lb = Kb.c.ExtractFromMesh(this);
-         let Qb;
-         if (bb && this.isVerticesDataPresent(eb.j.NormalKind) && Lb.normals) {
-           for (Qb = 0; Qb < Lb.normals.length; Qb++) Lb.normals[Qb] *= -1;
-           this.setVerticesData(eb.j.NormalKind, Lb.normals, this.isVertexBufferUpdatable(eb.j.NormalKind))
-         }
-         if (Lb.indices) {
-           let bb;
-           for (Qb = 0; Qb < Lb.indices.length; Qb += 3) bb = Lb.indices[Qb + 1], Lb.indices[Qb + 1] = Lb.indices[Qb + 2], Lb.indices[Qb + 2] = bb;
-           this.setIndices(Lb.indices, null, this.isVertexBufferUpdatable(eb.j.PositionKind), !0)
-         }
-         return this
-       }
-       increaseVertices() {
- ... (54 more removed lines; see GitHub link above)
+       getFeatureFlag(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var RP;
+         if (JP.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + PP + ej);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const AP = this.getFeatureFlagResult(PP, JP);
+         return null !== (RP = null == AP ? void 0 : AP.variant) && void 0 !== RP ? RP : null == AP ? void 0 : AP.enabled
+       }
+       getFeatureFlagDetails(PP) {
+         return this.getFlagsWithDetails()[PP]
+       }
+       getFeatureFlagPayload(PP) {
+         const JP = this.getFeatureFlagResult(PP, {
+           send_event: !1
+         });
+ ... (29 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5812-L5851` → after: `L9726-L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9726-L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9726-L9761) · [Before (L5812-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5812-L5851)

```diff
-           const mb = [],
-             Ab = [],
-             Fb = [],
-             wb = [],
-             Xb = [],
-             Gb = [],
-             Tb = [],
-             kb = [];
-           let ib, ab = 0;
-           const lb = {};
-           let Nb, sb;
-           for (let bb = 0; bb < Qb.length; bb += 3) {
-             sb = [Qb[bb], Qb[bb + 1], Qb[bb + 2]], ib = [];
-             for (let bb = 0; bb < 3; bb++) {
-               ib[bb] = "";
-               for (let Lb = 0; Lb < 3; Lb++) Math.abs(Yb[3 * sb[bb] + Lb]) < 1e-8 && (Yb[3 * sb[bb] + Lb] = 0), ib[bb] += Yb[3 * sb[bb] + Lb] + "|"
- ... (24 more removed lines; see GitHub link above)
+           var jP, vP, yP, zP, LP, HP, ZP, nP, DP, TP, hP, aP, YP;
+           HR(IP[PP]) ? IP[PP].push(SP) : IP[PP] = [SP], this._set(Lf({
+             [pP]: IP
+           }, wP ? {
+             [xP]: wP
+           } : {}));
+           const JP = this.getFeatureFlagDetails(PP),
+             RP = [...null !== (jP = this._prop("$feature_flag_errors")) && void 0 !== jP ? jP : []];
+           TR(fP) && RP.push("flag_missing");
+           const AP = {
+             $feature_flag: PP,
+             $feature_flag_response: fP,
+             $feature_flag_payload: null != sP ? sP : null,
+             $feature_flag_request_id: GP,
+             $feature_flag_evaluated_at: lP,
+             $feature_flag_bootstrapped_response: null !== (vP = null === (yP = this._config.bootstrap) || void 0 === yP || null === (yP = yP.featureFlags) || void 0 === yP ? void 0 : yP[PP]) && void 0 !== vP ? vP : null,
+ ... (20 more added lines; see GitHub link above)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5854-L5862` → after: `L9764-L9765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9764-L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9764-L9765) · [Before (L5854-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5854-L5862)

```diff
-       static _instancedMeshFactory(bb, Lb) {
-         throw (0, Cb.h)("InstancedMesh")
-       }
-       static _PhysicsImpostorParser(bb, Lb, Qb) {
-         throw (0, Cb.h)("PhysicsImpostor")
-       }
-       createInstance(bb) {
-         const Lb = vb._instancedMeshFactory(bb, this);
-         return Lb.parent = this.parent, Lb
+       getRemoteConfigPayload(PP, JP) {
+         this._getRemoteConfigPayload(PP, JP)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5864-L5939` → after: `L9767-L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9767-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9767-L9771) · [Before (L5864-L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5864-L5939)

```diff
-       synchronizeInstances() {
-         for (let bb = 0; bb < this.instances.length; bb++) {
-           this.instances[bb]._syncSubMeshes()
-         }
-         return this
-       }
-       optimizeIndices(bb) {
-         const Lb = this.trb(),
-           Qb = this.getVerticesData(eb.j.PositionKind);
-         if (!Qb || !Lb) return this;
-         const Yb = [];
-         for (let Hb = 0; Hb < Qb.length; Hb += 3) Yb.push(Pb.l.FromArray(Qb, Hb));
-         const Vb = [];
-         return ab.e.SyncAsyncForLoop(Yb.length, 40, (bb => {
-           const Lb = Yb.length - 1 - bb,
-             Qb = Yb[Lb];
- ... (60 more removed lines; see GitHub link above)
+       _getRemoteConfigPayload(PP, JP) {
+         var RP = this;
+         return BR((function*() {
+           const AP = RP._client;
+           if (!AP) return;
```
