# Changed — Bundle Modifications Report (Part 025 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `25 / 85` (**335** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 67. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1231` → after: `L1250-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1250-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1250-L1292) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1231)

```diff
-       Nb || (Nb = !0, (0, fb.e)("BABYLON.Texture", lb), ab.b._TextureParser = lb.Parse)
+       if (AP) return AP;
+       const PP = new ArrayBuffer(4),
+         JP = new Float32Array(PP),
+         RP = new Uint32Array(PP),
+         fP = new Uint32Array(512),
+         sP = new Uint32Array(512);
+       for (let AP = 0; AP < 256; ++AP) {
+         const PP = AP - 127;
+         PP < -24 ? (fP[AP] = 0, fP[256 | AP] = 32768, sP[AP] = 24, sP[256 | AP] = 24) : PP < -14 ? (fP[AP] = 1024 >> -PP - 14, fP[256 | AP] = 1024 >> -PP - 14 | 32768, sP[AP] = -PP - 1, sP[256 | AP] = -PP - 1) : PP <= 15 ? (fP[AP] = PP + 15 << 10, fP[256 | AP] = PP + 15 << 10 | 3 … [truncated]
+       }
+       const SP = new Uint32Array(2048),
+         GP = new Uint32Array(64),
+         lP = new Uint32Array(64);
+       for (let AP = 1; AP < 1024; ++AP) {
+         let PP = AP << 13,
+           JP = 0;
+ ... (27 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1234` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1325) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1234)

```diff
-   44197: (bb, Lb, Qb) => {
+   44446: (PP, JP, RP) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1236` → after: `L1327-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1327-L1328) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1236)

```diff
-       c: () => Yb
+       b: () => fP,
+       d: () => SP
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1239-L1240` → after: `L1332-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1332-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1332-L1337) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1239-L1240)

```diff
-       constructor(bb, Lb) {
-         this.width = bb, this.height = Lb
+       static SetImmediate(PP) {
+         0 === AP.length && setTimeout((() => {
+           const PP = AP;
+           AP = [];
+           for (const JP of PP) JP()
+         }), 1), AP.push(PP)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1242-L1243` → after: `L1339-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1339-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1339-L1458) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
+     }
+ 
+     function sP(PP, JP, RP) {
+       try {
+         if (PP()) return JP(), !0
+       } catch (AP) {
+         return RP?.(AP), !0
+       }
+       return !1
+     }
+     const SP = function(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         SP = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && sP(PP, JP, RP)) return null;
+       const GP = setInterval((() => {
+ ... (104 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1245-L1246` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1460-L1461) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       get response() {
+         return this._xhr.response
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1248-L1250` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1463-L1464) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1248-L1250)

```diff
-       getHashCode() {
-         let bb = 0 | this.width;
-         return bb = 397 * bb ^ this.height, bb
+       get responseURL() {
+         return this._xhr.responseURL
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1252-L1253` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1466-L1467) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1252-L1253)

```diff
-       qD(bb) {
-         this.width = bb.width, this.height = bb.height
+       get responseText() {
+         return this._xhr.responseText
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1255-L1256` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1469-L1470) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1255-L1256)

```diff
-       vYb(bb, Lb) {
-         return this.width = bb, this.height = Lb, this
+       get responseType() {
+         return this._xhr.responseType
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1258-L1259` → after: `L1472-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1472-L1473) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1258-L1259)

```diff
-       set(bb, Lb) {
-         return this.vYb(bb, Lb)
+       set responseType(PP) {
+         this._xhr.responseType = PP
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1261-L1262` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1475-L1476) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1261-L1262)

```diff
-       multiplyByFloats(bb, Lb) {
-         return new Yb(this.width * bb, this.height * Lb)
+       get timeout() {
+         return this._xhr.timeout
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1264-L1265` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1478-L1479) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1264-L1265)

```diff
-       clone() {
-         return new Yb(this.width, this.height)
+       set timeout(PP) {
+         this._xhr.timeout = PP
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1267-L1268` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1481-L1482) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1267-L1268)

```diff
-       equals(bb) {
-         return !!bb && (this.width === bb.width && this.height === bb.height)
+       addEventListener(PP, JP, RP) {
+         this._xhr.addEventListener(PP, JP, RP)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1270-L1271` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1484-L1485) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       removeEventListener(PP, JP, RP) {
+         this._xhr.removeEventListener(PP, JP, RP)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1273-L1274` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1487-L1488) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1273-L1274)

```diff
-       static Zero() {
-         return new Yb(0, 0)
+       abort() {
+         this._xhr.abort()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1276-L1277` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1490-L1491) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1276-L1277)

```diff
-       add(bb) {
-         return new Yb(this.width + bb.width, this.height + bb.height)
+       send(PP) {
+         this._xhr.send(PP)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1279-L1280` → after: `L1493-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1493-L1499) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1279-L1280)

```diff
-       subtract(bb) {
-         return new Yb(this.width - bb.width, this.height - bb.height)
+       open(PP, JP, RP) {
+         const {
+           url: fP,
+           headers: sP
+         } = AP._CollectCustomizations(JP, RP);
+         this._requestURL = AP._CleanUrl(fP), this._xhr.open(PP, this._requestURL, !0);
+         for (const AP in sP) this._xhr.setRequestHeader(AP, sP[AP])
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1282-L1283` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1501-L1502) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1282-L1283)

```diff
-       scale(bb) {
-         return new Yb(this.width * bb, this.height * bb)
+       setRequestHeader(PP, JP) {
+         this._xhr.setRequestHeader(PP, JP)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1285-L1288` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1504-L1505) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1285-L1288)

```diff
-       static Lerp(bb, Lb, Qb) {
-         const Vb = bb.width + (Lb.width - bb.width) * Qb,
-           Hb = bb.height + (Lb.height - bb.height) * Qb;
-         return new Yb(Vb, Hb)
+       getResponseHeader(PP) {
+         return this._xhr.getResponseHeader(PP)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L24) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   44437: (bb, Lb, Qb) => {
+   44654: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP
+     });
+     var AP = RP(42702),
+       fP = RP(41014);
+     class sP {
+       static Instantiate(PP) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[PP]) return this.RegisteredExternalClasses[PP];
+         const JP = (0, fP.c)(PP);
+         if (JP) return JP;
+         AP.e.Warn(PP + " not found, you may have missed an import.");
+         const RP = PP.split(".");
+         let sP = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let AP = 0, fP = RP.length; AP < fP; AP++) sP = sP[RP[AP]];
+         return "function" !== typeof sP ? null : sP
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L9-L12` → after: `L28-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L28-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L28-L103) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L9-L12)

```diff
-     var Yb = Qb(42366),
-       Vb = Qb(44202),
-       Hb = Qb(44413),
-       Sb = {};
+     var AP = RP(44414);
+     class fP {
+       static get Now() {
+         return (0, AP.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+       }
+     }
+   },
+   44483: (PP, JP, RP) => {
+     function AP(PP) {
+       let JP = 1;
+       do {
+         JP *= 2
+       } while (JP < PP);
+       return JP === PP
+     }
+ 
+ ... (60 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L14-L15` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L105-L106) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L14-L15)

```diff
-       constructor(bb) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = bb, this.checkInputs = () => {}
+       static get BaseUrl() {
+         return jP.g.BaseUrl
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L17-L19` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L108-L109) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L17-L19)

```diff
-       add(bb) {
-         const Lb = bb.getSimpleName();
-         this.attached[Lb] ? Yb.d.Warn("camera input of type " + Lb + " already exists on camera") : (this.attached[Lb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(t … [truncated]
+       static set BaseUrl(PP) {
+         jP.g.BaseUrl = PP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L21-L25` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L111-L112) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L21-L25)

```diff
-       remove(bb) {
-         for (const Lb in this.attached) {
-           const Qb = this.attached[Lb];
-           if (Qb === bb) return Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], void this.rebuildInputCheck()
-         }
+       static get CleanUrl() {
+         return jP.g.CleanUrl
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L27-L31` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L114-L115) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L27-L31)

```diff
-       removeByType(bb) {
-         for (const Lb in this.attached) {
-           const Qb = this.attached[Lb];
-           Qb.getClassName() === bb && (Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], this.rebuildInputCheck())
-         }
+       static set CleanUrl(PP) {
+         jP.g.CleanUrl = PP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L33-L37` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L117-L118) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L33-L37)

```diff
-       _addCheckInputs(bb) {
-         const Lb = this.checkInputs;
-         return () => {
-           Lb(), bb()
-         }
+       static IsAbsoluteUrl(PP) {
+         return 0 === PP.indexOf("//") || -1 !== PP.indexOf("://") && (-1 !== PP.indexOf(".") && (-1 !== PP.indexOf("/") && (!(PP.indexOf(":") > PP.indexOf("/")) && (PP.indexOf("://") < PP.indexOf(".") || (0 === PP.indexOf("data:") || 0 === PP.indexOf("blob:"))))))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L39-L40` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L120-L121) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L39-L40)

```diff
-       attachInput(bb) {
-         this.attachedToElement && bb.attachControl(this.noPreventDefault)
+       static set ScriptBaseUrl(PP) {
+         jP.g.ScriptBaseUrl = PP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L42-L47` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L123-L124) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L42-L47)

```diff
-       attachElement() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
-           for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
-         }
+       static get ScriptBaseUrl() {
+         return jP.g.ScriptBaseUrl
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L49-L52` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L126-L127) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L49-L52)

```diff
-       detachElement() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
-         this.attachedToElement = !1
+       static set CDNBaseUrl(PP) {
+         AP.ScriptBaseUrl = PP, AP.AssetBaseUrl = PP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L54-L59` → after: `L129-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L129-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L129-L163) · [Before (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L54-L59)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const bb in this.attached) {
-           const Lb = this.attached[bb];
-           Lb.checkInputs && (this.checkInputs = this._addCheckInputs(Lb.checkInputs.bind(Lb)))
-         }
+       static set ScriptPreprocessUrl(PP) {
+         jP.g.ScriptPreprocessUrl = PP
+       }
+       static get ScriptPreprocessUrl() {
+         return jP.g.ScriptPreprocessUrl
+       }
+       static get DefaultRetryStrategy() {
+         return jP.g.DefaultRetryStrategy
+       }
+       static set DefaultRetryStrategy(PP) {
+         jP.g.DefaultRetryStrategy = PP
+       }
+       static get CorsBehavior() {
+         return jP.g.CorsBehavior
+       }
+       static set CorsBehavior(PP) {
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L61-L62` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L165-L167) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       static FetchToRef(PP, JP, RP, AP, fP, sP) {
+         const SP = 4 * ((Math.abs(PP) * RP % RP | 0) + (Math.abs(JP) * AP % AP | 0) * RP);
+         sP.r = fP[SP] / 255, sP.g = fP[SP + 1] / 255, sP.b = fP[SP + 2] / 255, sP.a = fP[SP + 3] / 255
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L64-L69` → after: `L169-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L169-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L169-L243) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L64-L69)

```diff
-       serialize(bb) {
-         const Lb = {};
-         for (const Qb in this.attached) {
-           const bb = this.attached[Qb],
-             Yb = Vb.b.Serialize(bb);
-           Lb[bb.getClassName()] = Yb
+       static Mix(PP, JP, RP) {
+         return 0
+       }
+       static Instantiate(PP) {
+         return yP.d.Instantiate(PP)
+       }
+       static SetImmediate(PP) {
+         vP.b.SetImmediate(PP)
+       }
+       static IsExponentOfTwo(PP) {
+         return !0
+       }
+       static FloatRound(PP) {
+         return Math.fround(PP)
+       }
+       static GetFilename(PP) {
+ ... (59 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L71-L92` → after: `L245-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L245-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L245-L257) · [Before (L71-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L71-L92)

```diff
-         bb.inputsmgr = Lb
-       }
-       parse(bb) {
-         const Lb = bb.inputsmgr;
-         if (Lb) {
-           this.clear();
-           for (const bb in Lb) {
-             const Qb = Sb[bb];
-             if (Qb) {
-               const Yb = Lb[bb],
-                 Hb = Vb.b.Parse((() => new Qb), Yb, null);
-               this.add(Hb)
-             }
-           }
-         } else
-           for (const Qb in this.attached) {
- ... (6 more removed lines; see GitHub link above)
+         return PP
+       }
+       static GetBabylonScriptURL(PP, JP) {
+         if (!PP) return "";
+         if (PP.startsWith(AP._DefaultCdnUrl))
+           if (AP.ScriptBaseUrl) {
+             const JP = AP.ScriptBaseUrl.endsWith("/") ? AP.ScriptBaseUrl.slice(0, -1) : AP.ScriptBaseUrl;
+             PP = PP.replace(AP._DefaultCdnUrl, JP)
+           } else if (AP._CdnVersion) {
+           const JP = `${AP._DefaultCdnUrl}/v${AP._CdnVersion}`;
+           PP.startsWith(JP) || (PP = PP.replace(AP._DefaultCdnUrl, JP))
+         }
+         return PP = AP.ScriptPreprocessUrl(PP), JP && !AP.IsAbsoluteUrl(PP) && (PP = AP.GetAbsoluteUrl(PP)), PP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L94-L246` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L259-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L259-L269) · [Before (L94-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L94-L246)

```diff
-     }
-   },
-   45239: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => lb
-     });
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(44076),
-       Sb = Qb(40628),
-       rb = Qb(44180),
-       fb = Qb(44671),
-       mb = Qb(40674),
-       Ab = Qb(40655),
-       Fb = Qb(44202),
-       wb = Qb(44007),
- ... (137 more removed lines; see GitHub link above)
+       static LoadBabylonScript(PP, JP, RP, fP) {
+         PP = AP.GetBabylonScriptURL(PP), AP.LoadScript(PP, JP, RP)
+       }
+       static async LoadBabylonScriptAsync(PP) {
+         return PP = AP.GetBabylonScriptURL(PP), await AP.LoadScriptAsync(PP)
+       }
+       static _LoadScriptNative(PP, JP, RP, fP) {
+         if (_native) {
+           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
+             const PP = "Loading a script as an ES module is not supported in Babylon Native";
+             return void RP?.(PP, new Error(PP))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L248-L266` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L271-L275) · [Before (L248-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L248-L266)

```diff
-           updateURL(bb) {
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
-             this.name && !this.name.startsWith("data:") || (this.name = bb), this.url = bb, Lb && (this._forcedExtension = Lb);
-             const mb = bb.lastIndexOf("."),
-               Ab = Lb || (mb > -1 ? bb.substring(mb).toLowerCase() : ""),
-               Fb = 0 === Ab.indexOf(".dds"),
-               wb = 0 === Ab.indexOf(".env"),
-               Xb = 0 === Ab.indexOf(".basis");
-             if (wb ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Yb, Yb && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), rb) this._files = rb;
- ... (3 more removed lines; see GitHub link above)
+           AP.LoadFile(PP, (PP => {
+             try {
+               Function(PP).apply(null), JP && JP()
+             } catch (AP) {
+               RP && RP("LoadScript Error", AP)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L268-L311` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L277-L288) · [Before (L268-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L268-L311)

```diff
-             this._buffer = fb, Sb ? (this.delayLoadState = 4, this._delayedOnLoad = Qb, this._delayedOnError = Vb) : this._loadTexture(Qb, Vb)
-           }
-           delayLoad(bb) {
-             4 === this.delayLoadState && (bb && (this._forcedExtension = bb), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
-           }
-           getReflectionTextureMatrix() {
-             return this._textureMatrix
-           }
-           setReflectionTextureMatrix(bb) {
-             if (bb.updateFlag === this._textureMatrix.updateFlag) return;
-             if (bb.isIdentity() !== this._textureMatrix.isIdentity() && this.N_()?.markAllMaterialsAsDirty(1, (bb => -1 !== bb.getActiveTextures().indexOf(this))), this._textureMatrix = bb, !this.N_()?.useRightHandedSystem) return;
-             const Lb = Sb.h.jG[0],
-               Qb = Sb.h.Quaternion[0],
-               Yb = Sb.h.jG[1];
-             this._textureMatrix.decompose(Lb, Qb, Yb), Qb.z *= -1, Qb.w *= -1, Sb.c.ComposeToRef(Lb, Qb, Yb, this._textureMatrixRefraction)
-           }
- ... (28 more removed lines; see GitHub link above)
+           }), void 0, void 0, !1, ((PP, JP) => {
+             RP && RP("LoadScript Error", JP)
+           }))
+         }
+       }
+       static _LoadScriptWeb(PP, JP, RP, AP) {
+         let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(PP), JP && JP()
+           } catch (lP) {
+             RP?.(`Unable to load script '${PP}' in worker`, lP)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L313-L462` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L290) · [Before (L313-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L313-L462)

```diff
-         }, (() => {
-           const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(gb[Symbol.metadata] ?? null) : void 0;
-           Lb = [(0, Vb.E)()], Qb = [(0, Vb.A)()], mb = [(0, Vb.A)()], lb = [(0, Vb.E)("rotationY")], Nb = [(0, Vb.E)("files")], sb = [(0, Vb.E)("forcedExtension")], xb = [(0, Vb.E)("extensions")], zb = [(0, Vb.r)("textureMatrix")], Pb = [(0, Vb.r)("textureMatrixRefraction")], (0, … [truncated]
-             kind: "getter",
-             name: "boundingBoxSize",
-             static: !1,
-             private: !1,
-             access: {
-               has: bb => "boundingBoxSize" in bb,
-               get: bb => bb.boundingBoxSize
-             },
-             metadata: Hb
-           }, null, Jb), (0, Yb.i)(bb, null, lb, {
-             kind: "setter",
-             name: "rotationY",
-             static: !1,
- ... (134 more removed lines; see GitHub link above)
+           return
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L464-L491` → after: `L292-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L292-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L292-L398) · [Before (L464-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L464-L491)

```diff
-       return Yb
-     }
-     Nb || (Nb = !0, lb.CreateFromImages = sb, lb.CreateFromPrefilteredData = xb, lb.Parse = zb, fb.f._CubeTextureParser = zb, (0, mb.e)("BABYLON.CubeTexture", lb))
-   },
-   45284: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => mb
-     });
-     var Yb = Qb(42366),
-       Vb = Qb(44671),
-       Hb = Qb(44115),
-       Sb = Qb(44018),
-       rb = Qb(44007);
-     let fb = !1;
-     class mb extends Vb.f {
-       constructor(bb, Lb, Qb) {
- ... (12 more removed lines; see GitHub link above)
+         if (!(0, sP.i)()) return void RP?.(`Cannot load script '${PP}' outside of a window or a worker`);
+         const SP = document.getElementsByTagName("head")[0],
+           GP = document.createElement("script");
+         fP ? (GP.setAttribute("type", "module"), GP.innerText = PP) : (GP.setAttribute("type", "text/javascript"), GP.setAttribute("src", PP)), AP && (GP.id = AP), GP.onload = () => {
+           JP && JP()
+         }, GP.onerror = JP => {
+           RP && RP(`Unable to load script '${PP}'`, JP)
+         }, SP.appendChild(GP)
+       }
+       static async LoadScriptAsync(PP, JP) {
+         return await new Promise(((RP, AP) => {
+           this.LoadScript(PP, (() => {
+             RP()
+           }), ((PP, JP) => {
+             AP(JP || new Error(PP))
+           }), JP)
+ ... (91 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L493-L508` → after: `L400-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L400-L403) · [Before (L493-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L493-L508)

```diff
-           const Sb = this._gl,
-             rb = Sb.TEXTURE_2D,
-             fb = this._bindTextureDirectly(rb, bb, !0, Hb);
-           this._unpackFlipY(void 0 === Qb ? bb.invertY : Qb), Yb && Sb.pixelStorei(Sb.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
-           const mb = this._getWebGLTextureType(bb.type),
-             Ab = this._getInternalFormat(Vb || bb.format),
-             Fb = this._getRGBABufferInternalSizedFormat(bb.type, Ab);
-           Sb.texImage2D(rb, 0, Fb, Ab, mb, Lb), bb.generateMipMaps && Sb.generateMipmap(rb), fb || this._bindTextureDirectly(rb, null), Yb && Sb.pixelStorei(Sb.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Vb && (bb.format = Vb), bb._dynamicTextureSource = Lb, bb._premulAlpha = Yb, bb.inve … [truncated]
-         }), this.name = bb, this.wrapU = Vb.f.CLAMP_ADDRESSMODE, this.wrapV = Vb.f.CLAMP_ADDRESSMODE, this._generateMipMaps = Yb;
-         const Xb = this._getEngine();
-         if (!Xb) return;
-         if (Lb.getContext) this._canvas = Lb, this._ownCanvas = !1, this._texture = Xb.createDynamicTexture(this._canvas.width, this._canvas.height, Yb, mb);
-         else {
-           this._canvas = Xb.createCanvas(1, 1), this._ownCanvas = !0;
-           const bb = Lb;
-           bb.width || 0 === bb.width ? this._texture = Xb.createDynamicTexture(bb.width, bb.height, Yb, mb) : this._texture = Xb.createDynamicTexture(Lb, Lb, Yb, mb)
+           const AP = RP.document.createElement("img");
+           AP.onload = function() {
+             URL.revokeObjectURL(JP)
+           }, AP.src = JP, RP.document.body.appendChild(AP)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L513-L514` → after: `L406-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L406-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L406-L427) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L513-L514)

```diff
-       getClassName() {
-         return "DynamicTexture"
+       static EncodeScreenshotCanvasData(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           fP = arguments.length > 3 ? arguments[3] : void 0,
+           sP = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof fP && JP) {
+           if (JP) {
+             if (AP._IsOffScreenCanvas(PP)) return void PP.convertToBlob({
+               type: RP,
+               quality: sP
+             }).then((PP => {
+               const RP = new FileReader;
+               RP.readAsDataURL(PP), RP.onloadend = () => {
+                 const PP = RP.result;
+                 JP(PP)
+               }
+             }));
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L516-L517` → after: `L429-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L429-L435) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L516-L517)

```diff
-       get canRescale() {
-         return !0
+       static Download(PP, JP) {
+         if ("undefined" === typeof URL) return;
+         const RP = window.URL.createObjectURL(PP),
+           AP = document.createElement("a");
+         document.body.appendChild(AP), AP.style.display = "none", AP.href = RP, AP.download = JP, AP.addEventListener("click", (() => {
+           AP.parentElement && AP.parentElement.removeChild(AP)
+         })), AP.click(), window.URL.revokeObjectURL(RP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L519-L520` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L437-L438) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L519-L520)

```diff
-       _recreate(bb) {
-         this._canvas.width = bb.width, this._canvas.height = bb.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(bb.width, bb.height, this._generateMipMaps, this.samplingMode)
+       static BackCompatCameraNoPreventDefault(PP) {
+         return "boolean" === typeof PP[0] ? PP[0] : "boolean" === typeof PP[1] && PP[1]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L522-L524` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L440-L441) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L522-L524)

```diff
-       scale(bb) {
-         const Lb = this.getSize();
-         Lb.width *= bb, Lb.height *= bb, this._recreate(Lb)
+       static CreateScreenshot(PP, JP, RP, AP) {
+         throw (0, wP.m)("ScreenshotTools")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L526-L528` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L443-L444) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L526-L528)

```diff
-       scaleTo(bb, Lb) {
-         const Qb = this.getSize();
-         Qb.width = bb, Qb.height = Lb, this._recreate(Qb)
+       static async CreateScreenshotAsync(PP, JP, RP) {
+         throw (0, wP.m)("ScreenshotTools")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L530-L531` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L446-L447) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+       static CreateScreenshotUsingRenderTarget(PP, JP, RP, AP) {
+         throw (0, wP.m)("ScreenshotTools")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L533-L535` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L449-L450) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L533-L535)

```diff
-       clear(bb) {
-         const Lb = this.getSize();
-         bb && (this._context.fillStyle = bb), this._context.clearRect(0, 0, Lb.width, Lb.height)
+       static async CreateScreenshotUsingRenderTargetAsync(PP, JP, RP) {
+         throw (0, wP.m)("ScreenshotTools")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L537-L551` → after: `L452-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L452-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L452-L491) · [Before (L537-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L537-L551)

```diff
-       update(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === bb || bb, Lb, this._format || void 0, void 0, Qb)
-       }
-       drawText(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-         let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const fb = this.getSize();
-         if (Hb && (this._context.fillStyle = Hb, this._context.fillRect(0, 0, fb.width, fb.height)), this._context.font = Yb, null === Lb || void 0 === Lb) {
-           const Qb = this._context.measureText(bb);
-           Lb = (fb.width - Qb.width) / 2
-         }
-         if (null === Qb || void 0 === Qb) {
-           const bb = parseInt(Yb.replace(/\D/g, ""));
-           Qb = fb.height / 2 + bb / 3.65
+       static RandomId() {
+         return (0, zP.e)()
+       }
+       static IsBase64(PP) {
+         return (0, jP.j)(PP)
+       }
+       static DecodeBase64(PP) {
+         return (0, jP.c)(PP)
+       }
+       static get errorsCount() {
+         return SP.e.errorsCount
+       }
+       static Log(PP) {
+         SP.e.Log(PP)
+       }
+       static Warn(PP) {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L553` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L493) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L553)

```diff
-         this._context.fillStyle = Vb || "", this._context.fillText(bb, Lb, Qb), rb && this.update(Sb)
+         JP && AP._Performance.mark && AP._Performance.mark(PP + "-Begin")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L555-L556` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L495-L496) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L555-L556)

```diff
-       dispose() {
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+       static _EndUserMark(PP) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && AP._Performance.mark && (AP._Performance.mark(PP + "-End"), AP._Performance.measure(PP, PP + "-Begin", PP + "-End"))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L558-L563` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L498-L500) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L558-L563)

```diff
-       clone() {
-         const bb = this.N_();
-         if (!bb) return this;
-         const Lb = this.getSize(),
-           Qb = new mb(this.name, Lb, bb, this._generateMipMaps);
-         return Qb.hasAlpha = this.hasAlpha, Qb.level = this.level, Qb.wrapU = this.wrapU, Qb.wrapV = this.wrapV, Qb
+       static _StartPerformanceConsole(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         JP && (AP._StartUserMark(PP, JP), console.time && console.time(PP))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L565-L569` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L502-L504) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L565-L569)

```diff
-       serialize() {
-         const bb = this.N_();
-         bb && !bb.isReady() && Yb.d.Warn("The scene must be ready before serializing the dynamic texture");
-         const Lb = super.serialize();
-         return mb._IsCanvasElement(this._canvas) && (Lb.base64String = this._canvas.toDataURL()), Lb.invertY = this._invertY, Lb.samplingMode = this.samplingMode, Lb
+       static _EndPerformanceConsole(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         JP && (AP._EndUserMark(PP, JP), console.timeEnd(PP))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L571-L572` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L506-L512) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L571-L572)

```diff
-       static _IsCanvasElement(bb) {
-         return void 0 !== bb.toDataURL
+       static _StartMarkNative(PP) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (AP._NativePerformanceCounterHandles.has(PP)) AP.Warn(`Performance counter with name ${PP} is already started.`);
+           else {
+             const JP = _native.startPerformanceCounter(PP);
+             AP._NativePerformanceCounterHandles.set(PP, JP)
+           }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L574-L575` → after: `L514-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L514-L518) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L574-L575)

```diff
-       _rebuild() {
-         this.update()
+       static _EndMarkNative(PP) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const JP = AP._NativePerformanceCounterHandles.get(PP);
+           JP ? (_native.endPerformanceCounter(JP), AP._NativePerformanceCounterHandles.delete(PP)) : AP.Warn(`Performance counter with name ${PP} was not started.`)
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L577-L586` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L520-L521) · [Before (L577-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L577-L586)

```diff
-     }
-   },
-   45254: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Vb
-     });
-     var Yb = Qb(44671);
-     class Vb extends Yb.f {
-       get depth() {
-         return this._depth
+       static get Now() {
+         return lP.e.Now
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L588-L595` → after: `L523-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L523-L533) · [Before (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L588-L595)

```diff
-       constructor(bb, Lb, Qb, Vb, Hb, Sb) {
-         let rb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Yb.f.TRILINEAR_SAMPLINGMODE,
-           Ab = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           Fb = arguments.length > 10 ? arguments[10] : void 0,
-           wb = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, Sb, !rb, fb), this.format = Hb, this._texture = Sb.MG().createRawTexture2DArray(bb, Lb, Qb, Vb, Hb, rb, fb, mb, null, Ab, Fb ?? 0, wb), this._depth = Vb, this.is2DArray = !0
+       static GetClassName(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = null;
+         if (!JP && PP.getClassName) RP = PP.getClassName();
+         else {
+           if (PP instanceof Object) {
+             RP = (JP ? PP : Object.getPrototypeOf(PP)).constructor.__bjsclassName__
+           }
+           RP || (RP = typeof PP)
+         }
+         return RP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L597-L598` → after: `L535-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L535-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L535-L538) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L597-L598)

```diff
-       update(bb) {
-         this.updateMipLevel(bb, 0)
+       static First(PP, JP) {
+         for (const RP of PP)
+           if (JP(RP)) return RP;
+         return null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L600-L601` → after: `L540-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L540-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L540-L559) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L600-L601)

```diff
-       updateMipLevel(bb, Lb) {
-         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, bb, this._texture.format, this._texture.invertY, null, this._texture.type, Lb)
+       static getFullClassName(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = null,
+           AP = null;
+         if (!JP && PP.getClassName) RP = PP.getClassName();
+         else {
+           if (PP instanceof Object) {
+             const fP = JP ? PP : Object.getPrototypeOf(PP);
+             RP = fP.constructor.__bjsclassName__, AP = fP.constructor.__bjsmoduleName__
+           }
+           RP || (RP = typeof PP)
+         }
+         return RP ? (null != AP ? AP + "." : "") + RP : null
+       }
+       static async DelayAsync(PP) {
+         await new Promise((JP => {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L603-L604` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L561-L562) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L603-L604)

```diff
-       static CreateRGBATexture(bb, Lb, Qb, Yb, Hb) {
-         return new Vb(bb, Lb, Qb, Yb, 5, Hb, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
+       static IsSafari() {
+         return !!(0, sP.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L607-L620` → after: `L565-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L565-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/325.js#L565-L613) · [Before (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/325.js#L607-L620)

```diff
-   },
-   45250: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Yb.c
-     });
-     var Yb = Qb(44556);
-     (0, Yb.g)()
-   },
-   44275: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Yb.g
-     });
-     var Yb = Qb(44283);
-     (0, Yb.c)()
+ 
+     function LP(PP, JP) {
+       return RP => {
+         RP.__bjsclassName__ = PP, RP.__bjsmoduleName__ = null != JP ? JP : null
+       }
+     }
+     AP = xP, xP.AssetBaseUrl = "", xP.UseCustomRequestHeaders = !1, xP.CustomRequestHeaders = IP.e.CustomRequestHeaders, xP.GetDOMTextContent = sP.d, xP._DefaultCdnUrl = "https://cdn.babylonjs.com", xP._CdnVersion = "9.28.0", xP._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
+       const JP = document.createElement("a");
+       return JP.href = PP, JP.href
+     } : "function" === typeof URL && "object" === typeof location ? PP => new URL(PP, location.origin).href : () => {
+       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
+     }, xP.NoneLogLevel = SP.e.NoneLogLevel, xP.MessageLogLevel = SP.e.MessageLogLevel, xP.WarningLogLevel = SP.e.WarningLogLevel, xP.ErrorLogLevel = SP.e.ErrorLogLevel, xP.AllLogLevel = SP.e.AllLogLevel, xP.IsWindowObjectExist = sP.i, xP.PerformanceNoneLogLevel = 0, xP.Performanc … [truncated]
+     class HP {
+       constructor(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.iterations = PP, this.index = AP - 1, this._done = !1, this._fn = JP, this._successCallback = RP
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L4)

```diff
-   44397: (bb, Lb, Qb) => {
+   44984: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP
+     });
+     let AP = !1
+   },
+   44543: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L14` → after: `L14-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L14-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L14-L96) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L14)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(40628),
-       Sb = Qb(44404),
-       rb = Qb(44437),
-       fb = Qb(44384),
-       mb = Qb(44290);
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40997),
+       SP = RP(40968),
+       GP = RP(40988),
+       lP = RP(41835),
+       wP = RP(44570);
+     class IP {
+       get wrapU() {
+         return this._wrapU
+       }
+       set wrapU(PP) {
+         this._wrapU = PP
+       }
+       get wrapV() {
+         return this._wrapV
+ ... (67 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L17` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L99-L109) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L17)

```diff
-       let Lb, Qb, Sb, rb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib = [],
+       let JP, RP, wP, gP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP = IP,
+         cP = [],
+         FP = [],
+         kP = [],
+         qP = [],
+         eP = [],
+         dP = [],
+         KP = [],
+         BP = [],
+         QP = [],
+         CP = [],
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L39-L41` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L131-L133) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L39-L41)

```diff
-       return bb = class {
-         constructor() {
-           this.keysUp = (0, Yb.l)(this, ib, [38]), this.keysUpward = ((0, Yb.l)(this, ab), (0, Yb.l)(this, lb, [33])), this.keysDown = ((0, Yb.l)(this, Nb), (0, Yb.l)(this, sb, [40])), this.keysDownward = ((0, Yb.l)(this, xb), (0, Yb.l)(this, zb, [34])), this.keysLeft = ((0, Yb.l … [truncated]
+       return PP = class extends NP {
+         set hasAlpha(PP) {
+           this._hasAlpha = PP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L43-L57` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L135-L136) · [Before (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L43-L57)

```diff
-         attachControl(bb) {
-           bb = mb.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.N_(), this._engine = this._scene.MG(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lb => {
-             const Qb = Lb.event;
-             if (!Qb.metaKey)
-               if (Lb.type === fb.b.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysUpward.indexOf(Qb.keyCode) || -1 !== this.keysDownward.indexOf(Qb.key … [truncated]
-                   -1 === this._keys.indexOf(Qb.keyCode) && this._keys.push(Qb.keyCode), bb || Qb.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysUpward.indexOf(Qb.keyCode) || -1 !== this.keysDownward.indexOf(Q … [truncated]
-               const Lb = this._keys.indexOf(Qb.keyCode);
-               Lb >= 0 && this._keys.splice(Lb, 1), bb || Qb.preventDefault()
-             }
-           })))
+         get hasAlpha() {
+           return this._hasAlpha
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L59-L60` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L138-L139) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         set getAlphaFromRGB(PP) {
+           this._getAlphaFromRGB !== PP && (this._getAlphaFromRGB = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L62-L76` → after: `L141-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L141-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L141-L195) · [Before (L62-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L62-L76)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const bb = this.camera,
-               Lb = bb.movement.input,
-               Qb = Lb.getEntry("keyboard", "translate"),
-               Yb = Lb.getEntry("keyboard", "rotate"),
-               Vb = Yb?.sensitivity ?? 1,
-               Sb = bb._localDirection.vYb(0, 0, 0);
-             for (let Hb = 0; Hb < this._keys.length; Hb++) {
-               const Lb = this._keys[Hb]; - 1 !== this.keysLeft.indexOf(Lb) ? Sb.x -= 1 : -1 !== this.keysUp.indexOf(Lb) ? Sb.z += 1 : -1 !== this.keysRight.indexOf(Lb) ? Sb.x += 1 : -1 !== this.keysDown.indexOf(Lb) ? Sb.z -= 1 : -1 !== this.keysUpward.indexOf(Lb) ? Sb.y += 1 : -1 … [truncated]
-             }
-             if (Qb && (0 !== Sb.x || 0 !== Sb.y || 0 !== Sb.z)) {
-               const Lb = bb._computeLocalCameraSpeed() * (Qb.sensitivity ?? 1);
-               Sb.normalize().scaleInPlace(Lb), bb.N_().useRightHandedSystem && (Sb.z *= -1), bb.getViewMatrix().invertToRef(bb._cameraTransformMatrix), Hb.l.TransformNormalToRef(Sb, bb._cameraTransformMatrix, bb._transformedDirection), bb.cameraDirection.addInPlace(bb._transforme … [truncated]
-             }
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
+         }
+         set coordinatesIndex(PP) {
+           this._coordinatesIndex !== PP && (this._coordinatesIndex = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
+         }
+         get coordinatesIndex() {
+           return this._coordinatesIndex
+         }
+         set coordinatesMode(PP) {
+           this._coordinatesMode !== PP && (this._coordinatesMode = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
+         }
+         get coordinatesMode() {
+           return this._coordinatesMode
+         }
+         get wrapU() {
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L80` → after: `L239-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L239-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L239-L264) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L80)

```diff
-           return "FreeCameraKeyboardMoveInput"
+           return "BaseTexture"
+         }
+         set onDispose(PP) {
+           this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
+         }
+         get isBlocking() {
+           return !0
+         }
+         get loadingError() {
+           return this._loadingError
+         }
+         get errorObject() {
+           return this._errorObject
+         }
+         constructor(JP) {
+           let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L82-L83` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L266-L267) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         getReflectionTextureMatrix() {
+           return SP.d.IdentityReadOnly
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L85-L86` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L269-L270) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         getRefractionTextureMatrix() {
+           return this.getReflectionTextureMatrix()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L88-L90` → after: `L272-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L272-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L272-L387) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const bb = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * bb
+         isReadyOrNotBlocking() {
+           return !this.isBlocking || this.isReady() || this.loadingError
+         }
+         scale(PP) {}
+         get canRescale() {
+           return !1
+         }
+         _getFromCache(PP, JP, RP, AP, fP, sP) {
+           const SP = this._getEngine();
+           if (!SP) return null;
+           const GP = SP._getUseSRGBBuffer(!!fP, JP),
+             lP = SP.getLoadedTexturesCache();
+           for (let wP = 0; wP < lP.length; wP++) {
+             const SP = lP[wP];
+             if ((void 0 === fP || GP === SP._useSRGBBuffer) && (void 0 === AP || AP === SP.invertY) && SP.url === PP && SP.generateMipMaps === !JP && (!RP || RP === SP.samplingMode) && (void 0 === sP || sP === SP.isCube)) return SP.incrementReferences(), SP
+           }
+ ... (100 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L93-L96` → after: `L390-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L390-L393) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L93-L96)

```diff
-         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], rb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], kb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
-           kind: "field",
-           name: "keysUp",
+         const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(NP[Symbol.metadata] ?? null) : void 0;
+         JP = [(0, fP.F)()], RP = [(0, fP.F)()], wP = [(0, fP.F)()], gP = [(0, fP.F)()], vP = [(0, fP.F)("hasAlpha")], yP = [(0, fP.F)("getAlphaFromRGB")], zP = [(0, fP.F)()], pP = [(0, fP.F)("coordinatesIndex")], xP = [(0, fP.F)()], LP = [(0, fP.F)("coordinatesMode")], HP = [(0,  … [truncated]
+           kind: "getter",
+           name: "wrapU",
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L100-L104` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L397-L398) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L100-L104)

```diff
-             has: bb => "keysUp" in bb,
-             get: bb => bb.keysUp,
-             set: (bb, Lb) => {
-               bb.keysUp = Lb
-             }
+             has: PP => "wrapU" in PP,
+             get: PP => PP.wrapU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L107-L109` → after: `L401-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L401-L403) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L107-L109)

```diff
-         }, ib, ab), (0, Yb.i)(null, null, Qb, {
-           kind: "field",
-           name: "keysUpward",
+         }, null, cP), (0, AP.j)(PP, null, ZP, {
+           kind: "getter",
+           name: "wrapV",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L113-L117` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L407-L408) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L113-L117)

```diff
-             has: bb => "keysUpward" in bb,
-             get: bb => bb.keysUpward,
-             set: (bb, Lb) => {
-               bb.keysUpward = Lb
-             }
+             has: PP => "wrapV" in PP,
+             get: PP => PP.wrapV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L120-L122` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L411-L413) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L120-L122)

```diff
-         }, lb, Nb), (0, Yb.i)(null, null, Sb, {
-           kind: "field",
-           name: "keysDown",
+         }, null, cP), (0, AP.j)(PP, null, TP, {
+           kind: "getter",
+           name: "isCube",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L126-L130` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L417-L418) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L126-L130)

```diff
-             has: bb => "keysDown" in bb,
-             get: bb => bb.keysDown,
-             set: (bb, Lb) => {
-               bb.keysDown = Lb
-             }
+             has: PP => "isCube" in PP,
+             get: PP => PP.isCube
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L133-L135` → after: `L421-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L421-L423) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L133-L135)

```diff
-         }, sb, xb), (0, Yb.i)(null, null, rb, {
-           kind: "field",
-           name: "keysDownward",
+         }, null, cP), (0, AP.j)(PP, null, hP, {
+           kind: "getter",
+           name: "is3D",
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L139-L143` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L427-L428) · [Before (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L139-L143)

```diff
-             has: bb => "keysDownward" in bb,
-             get: bb => bb.keysDownward,
-             set: (bb, Lb) => {
-               bb.keysDownward = Lb
-             }
+             has: PP => "is3D" in PP,
+             get: PP => PP.is3D
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L146-L148` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L431-L433) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L146-L148)

```diff
-         }, zb, Pb), (0, Yb.i)(null, null, Ab, {
-           kind: "field",
-           name: "keysLeft",
+         }, null, cP), (0, AP.j)(PP, null, aP, {
+           kind: "getter",
+           name: "is2DArray",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L152-L156` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L437-L438) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L152-L156)

```diff
-             has: bb => "keysLeft" in bb,
-             get: bb => bb.keysLeft,
-             set: (bb, Lb) => {
-               bb.keysLeft = Lb
-             }
+             has: PP => "is2DArray" in PP,
+             get: PP => PP.is2DArray
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L159-L161` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L441-L443) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L159-L161)

```diff
-         }, gb, Jb), (0, Yb.i)(null, null, Fb, {
-           kind: "field",
-           name: "keysRight",
+         }, null, cP), (0, AP.j)(PP, null, YP, {
+           kind: "getter",
+           name: "gammaSpace",
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L165-L169` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L447-L448) · [Before (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L165-L169)

```diff
-             has: bb => "keysRight" in bb,
-             get: bb => bb.keysRight,
-             set: (bb, Lb) => {
-               bb.keysRight = Lb
-             }
+             has: PP => "gammaSpace" in PP,
+             get: PP => PP.gammaSpace
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L172-L174` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L451-L453) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L172-L174)

```diff
-         }, eb, Kb), (0, Yb.i)(null, null, wb, {
-           kind: "field",
-           name: "rotationSpeed",
+         }, null, cP), (0, AP.j)(PP, null, mP, {
+           kind: "getter",
+           name: "lodGenerationOffset",
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L178-L182` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L457-L458) · [Before (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L178-L182)

```diff
-             has: bb => "rotationSpeed" in bb,
-             get: bb => bb.rotationSpeed,
-             set: (bb, Lb) => {
-               bb.rotationSpeed = Lb
-             }
+             has: PP => "lodGenerationOffset" in PP,
+             get: PP => PP.lodGenerationOffset
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L185-L187` → after: `L461-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L461-L463) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L185-L187)

```diff
-         }, pb, Mb), (0, Yb.i)(null, null, Xb, {
-           kind: "field",
-           name: "keysRotateLeft",
+         }, null, cP), (0, AP.j)(PP, null, OP, {
+           kind: "getter",
+           name: "lodGenerationScale",
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L191-L195` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L467-L468) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L191-L195)

```diff
-             has: bb => "keysRotateLeft" in bb,
-             get: bb => bb.keysRotateLeft,
-             set: (bb, Lb) => {
-               bb.keysRotateLeft = Lb
-             }
+             has: PP => "lodGenerationScale" in PP,
+             get: PP => PP.lodGenerationScale
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L198-L200` → after: `L471-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L471-L473) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L198-L200)

```diff
-         }, ob, jb), (0, Yb.i)(null, null, Gb, {
-           kind: "field",
-           name: "keysRotateRight",
+         }, null, cP), (0, AP.j)(PP, null, rP, {
+           kind: "getter",
+           name: "linearSpecularLOD",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L204-L208` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L477-L478) · [Before (L204-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L204-L208)

```diff
-             has: bb => "keysRotateRight" in bb,
-             get: bb => bb.keysRotateRight,
-             set: (bb, Lb) => {
-               bb.keysRotateRight = Lb
-             }
+             has: PP => "linearSpecularLOD" in PP,
+             get: PP => PP.linearSpecularLOD
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L211-L213` → after: `L481-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L481-L483) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L211-L213)

```diff
-         }, Ib, Eb), (0, Yb.i)(null, null, Tb, {
-           kind: "field",
-           name: "keysRotateUp",
+         }, null, cP), (0, AP.j)(PP, null, XP, {
+           kind: "getter",
+           name: "irradianceTexture",
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L217-L221` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L487-L488) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L217-L221)

```diff
-             has: bb => "keysRotateUp" in bb,
-             get: bb => bb.keysRotateUp,
-             set: (bb, Lb) => {
-               bb.keysRotateUp = Lb
-             }
+             has: PP => "irradianceTexture" in PP,
+             get: PP => PP.irradianceTexture
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L224` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L491) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L224)

```diff
-         }, Ob, Bb), (0, Yb.i)(null, null, kb, {
+         }, null, cP), (0, AP.j)(null, null, JP, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L226` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L493) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L226)

```diff
-           name: "keysRotateDown",
+           name: "uniqueId",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L230-L231` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L497-L498) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L230-L231)

```diff
-             has: bb => "keysRotateDown" in bb,
-             get: bb => bb.keysRotateDown,
+             has: PP => "uniqueId" in PP,
+             get: PP => PP.uniqueId,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L233` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L500) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L233)

```diff
-               bb.keysRotateDown = Lb
+               PP.uniqueId = JP
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L237-L333` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L504) · [Before (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L237-L333)

```diff
-         }, hb, tb), Hb && Object.defineProperty(bb, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Hb
-         })
-       })(), bb
-     })();
-     rb.b.FreeCameraKeyboardMoveInput = Ab;
-     var Fb = Qb(40655),
-       wb = Qb(44382);
-     let Xb = (() => {
-       var bb;
-       let Lb, Qb, Hb = [],
-         Sb = [],
-         rb = [],
- ... (81 more removed lines; see GitHub link above)
+         }, FP, kP), (0, AP.j)(null, null, RP, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L335` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L506) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L335)

```diff
-           name: "buttons",
+           name: "name",
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L339-L340` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L510-L511) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L339-L340)

```diff
-             has: bb => "buttons" in bb,
-             get: bb => bb.buttons,
+             has: PP => "name" in PP,
+             get: PP => PP.name,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L342` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L513) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L342)

```diff
-               bb.buttons = Lb
+               PP.name = JP
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L346` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L517) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L346)

```diff
-         }, Hb, Sb), (0, Yb.i)(null, null, Qb, {
+         }, qP, eP), (0, AP.j)(null, null, wP, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L348` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L519) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L348)

```diff
-           name: "angularSensibility",
+           name: "displayName",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L352-L353` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L523-L524) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L352-L353)

```diff
-             has: bb => "angularSensibility" in bb,
-             get: bb => bb.angularSensibility,
+             has: PP => "displayName" in PP,
+             get: PP => PP.displayName,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L355` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L526) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L355)

```diff
-               bb.angularSensibility = Lb
+               PP.displayName = JP
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L359-L407` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L530) · [Before (L359-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L359-L407)

```diff
-         }, rb, fb), mb && Object.defineProperty(bb, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: mb
-         })
-       })(), bb
-     })();
-     rb.b.FreeCameraMouseInput = Xb;
-     var Gb = Qb(44391);
-     let Tb = (() => {
-       var bb;
-       let Lb, Qb, Hb, Sb = [],
-         rb = [],
-         fb = [],
-         Ab = [],
- ... (33 more removed lines; see GitHub link above)
+         }, dP, KP), (0, AP.j)(null, null, gP, {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L409` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L532) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L409)

```diff
-           name: "wheelPrecisionX",
+           name: "metadata",
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L413-L414` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L536-L537) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L413-L414)

```diff
-             has: bb => "wheelPrecisionX" in bb,
-             get: bb => bb.wheelPrecisionX,
+             has: PP => "metadata" in PP,
+             get: PP => PP.metadata,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L416` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L539) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L416)

```diff
-               bb.wheelPrecisionX = Lb
+               PP.metadata = JP
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L420` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L543) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L420)

```diff
-         }, Sb, rb), (0, Yb.i)(null, null, Qb, {
+         }, BP, QP), (0, AP.j)(null, null, vP, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L422` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L545) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L422)

```diff
-           name: "wheelPrecisionY",
+           name: "_hasAlpha",
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L426-L427` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L549-L550) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L426-L427)

```diff
-             has: bb => "wheelPrecisionY" in bb,
-             get: bb => bb.wheelPrecisionY,
+             has: PP => "_hasAlpha" in PP,
+             get: PP => PP._hasAlpha,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L429` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L552) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L429)

```diff
-               bb.wheelPrecisionY = Lb
+               PP._hasAlpha = JP
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L433` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L556) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L433)

```diff
-         }, fb, Ab), (0, Yb.i)(null, null, Hb, {
+         }, CP, MP), (0, AP.j)(null, null, yP, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L435` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L558) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L435)

```diff
-           name: "wheelPrecisionZ",
+           name: "_getAlphaFromRGB",
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L439-L440` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L562-L563) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L439-L440)

```diff
-             has: bb => "wheelPrecisionZ" in bb,
-             get: bb => bb.wheelPrecisionZ,
+             has: PP => "_getAlphaFromRGB" in PP,
+             get: PP => PP._getAlphaFromRGB,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L442` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L565) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L442)

```diff
-               bb.wheelPrecisionZ = Lb
+               PP._getAlphaFromRGB = JP
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L446-L587` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L569-L571) · [Before (L446-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L446-L587)

```diff
-         }, Xb, Tb), mb && Object.defineProperty(bb, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: mb
-         })
-       })(), bb
-     })();
-     var kb;
-     ! function(bb) {
-       bb[bb.MoveRelative = 0] = "MoveRelative", bb[bb.RotateRelative = 1] = "RotateRelative", bb[bb.MoveScene = 2] = "MoveScene"
-     }(kb || (kb = {}));
-     let ib = (() => {
-       var bb;
-       let Lb, Qb, Sb, rb, fb, mb, Ab, Fb, wb, Xb = Tb,
-         Gb = [];
- ... (126 more removed lines; see GitHub link above)
+         }, UP, tP), (0, AP.j)(null, null, zP, {
+           kind: "field",
+           name: "level",
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L591` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L575-L576) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L591)

```diff
-             has: bb => "wheelZMoveRelative" in bb,
+             has: PP => "level" in PP,
+             get: PP => PP.level,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L593` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L578) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L593)

```diff
-               bb.wheelZMoveRelative = Lb
+               PP.level = JP
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L597-L599` → after: `L582-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L582-L584) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L597-L599)

```diff
-         }, null, Gb), (0, Yb.i)(bb, null, rb, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
+         }, bP, VP), (0, AP.j)(null, null, pP, {
+           kind: "field",
+           name: "_coordinatesIndex",
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L603` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L588-L589) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L603)

```diff
-             has: bb => "wheelXRotateRelative" in bb,
+             has: PP => "_coordinatesIndex" in PP,
+             get: PP => PP._coordinatesIndex,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L605` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L591) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L605)

```diff
-               bb.wheelXRotateRelative = Lb
+               PP._coordinatesIndex = JP
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L609-L611` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L595-L597) · [Before (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L609-L611)

```diff
-         }, null, Gb), (0, Yb.i)(bb, null, fb, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
+         }, EP, uP), (0, AP.j)(null, null, xP, {
+           kind: "field",
+           name: "optimizeUVAllocation",
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L615` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L601-L602) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L615)

```diff
-             has: bb => "wheelYRotateRelative" in bb,
+             has: PP => "optimizeUVAllocation" in PP,
+             get: PP => PP.optimizeUVAllocation,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L617` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L604) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L617)

```diff
-               bb.wheelYRotateRelative = Lb
+               PP.optimizeUVAllocation = JP
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L621-L623` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L608-L610) · [Before (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L621-L623)

```diff
-         }, null, Gb), (0, Yb.i)(bb, null, mb, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
+         }, PJ, JJ), (0, AP.j)(null, null, LP, {
+           kind: "field",
+           name: "_coordinatesMode",
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L627` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L614-L615) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L627)

```diff
-             has: bb => "wheelZRotateRelative" in bb,
+             has: PP => "_coordinatesMode" in PP,
+             get: PP => PP._coordinatesMode,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L629` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L617) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L629)

```diff
-               bb.wheelZRotateRelative = Lb
+               PP._coordinatesMode = JP
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L633-L635` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L621-L623) · [Before (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L633-L635)

```diff
-         }, null, Gb), (0, Yb.i)(bb, null, Ab, {
-           kind: "setter",
-           name: "wheelXMoveScene",
+         }, RJ, AJ), (0, AP.j)(null, null, nP, {
+           kind: "field",
+           name: "wrapR",
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L639` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L627-L628) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L639)

```diff
-             has: bb => "wheelXMoveScene" in bb,
+             has: PP => "wrapR" in PP,
+             get: PP => PP.wrapR,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L641` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L630) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L641)

```diff
-               bb.wheelXMoveScene = Lb
+               PP.wrapR = JP
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L645-L647` → after: `L634-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L634-L636) · [Before (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L645-L647)

```diff
-         }, null, Gb), (0, Yb.i)(bb, null, Fb, {
-           kind: "setter",
-           name: "wheelYMoveScene",
+         }, fJ, sJ), (0, AP.j)(null, null, DP, {
+           kind: "field",
+           name: "anisotropicFilteringLevel",
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L651` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L640-L641) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L651)

```diff
-             has: bb => "wheelYMoveScene" in bb,
+             has: PP => "anisotropicFilteringLevel" in PP,
+             get: PP => PP.anisotropicFilteringLevel,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L653` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L643) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L653)

```diff
-               bb.wheelYMoveScene = Lb
+               PP.anisotropicFilteringLevel = JP
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L657-L659` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L647-L649) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L657-L659)

```diff
-         }, null, Gb), (0, Yb.i)(bb, null, wb, {
-           kind: "setter",
-           name: "wheelZMoveScene",
+         }, SJ, GJ), (0, AP.j)(null, null, iP, {
+           kind: "field",
+           name: "invertZ",
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L663` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L653-L654) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L663)

```diff
-             has: bb => "wheelZMoveScene" in bb,
+             has: PP => "invertZ" in PP,
+             get: PP => PP.invertZ,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L665` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L656) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L665)

```diff
-               bb.wheelZMoveScene = Lb
+               PP.invertZ = JP
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L669-L757` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L660) · [Before (L669-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L669-L757)

```diff
-         }, null, Gb), Hb && Object.defineProperty(bb, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Hb
-         })
-       })(), bb
-     })();
-     rb.b.FreeCameraMouseWheelInput = ib;
-     let ab = (() => {
-       var bb;
-       let Lb, Qb, Sb = [],
-         rb = [],
-         fb = [],
-         Ab = [];
-       return bb = class {
- ... (73 more removed lines; see GitHub link above)
+         }, lJ, wJ), (0, AP.j)(null, null, WP, {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L759` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L662) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L759)

```diff
-           name: "touchAngularSensibility",
+           name: "lodLevelInAlpha",
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L763-L764` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L666-L667) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L763-L764)

```diff
-             has: bb => "touchAngularSensibility" in bb,
-             get: bb => bb.touchAngularSensibility,
+             has: PP => "lodLevelInAlpha" in PP,
+             get: PP => PP.lodLevelInAlpha,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L766` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L669) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L766)

```diff
-               bb.touchAngularSensibility = Lb
+               PP.lodLevelInAlpha = JP
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L770` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L673) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L770)

```diff
-         }, Sb, rb), (0, Yb.i)(null, null, Qb, {
+         }, IJ, gJ), (0, AP.j)(null, null, oP, {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L772` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L675) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L772)

```diff
-           name: "touchMoveSensibility",
+           name: "isRenderTarget",
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L776-L777` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L679-L680) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L776-L777)

```diff
-             has: bb => "touchMoveSensibility" in bb,
-             get: bb => bb.touchMoveSensibility,
+             has: PP => "isRenderTarget" in PP,
+             get: PP => PP.isRenderTarget,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L779` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L682) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L779)

```diff
-               bb.touchMoveSensibility = Lb
+               PP.isRenderTarget = JP
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L789` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L692) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L789)

```diff
-       })(), bb
+       })(), PP.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, PP
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L791-L814` → after: `L694-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L694-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L694-L724) · [Before (L791-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L791-L814)

```diff
-     rb.b.FreeCameraTouchInput = ab;
-     var lb, Nb, sb, xb = Qb(44066);
-     class zb extends rb.e {
-       constructor(bb) {
-         super(bb), this._mouseInput = null, this._mouseWheelInput = null
-       }
-       addKeyboard() {
-         return this.add(new Ab), this
-       }
-       addMouse() {
-         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new Xb(bb), this.add(this._mouseInput)), this
-       }
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
-       }
- ... (8 more removed lines; see GitHub link above)
+     (gP = yP.prototype).forceSphericalPolynomialsRecompute ?? (gP.forceSphericalPolynomialsRecompute = (0, vP.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(yP.prototype, "sphericalPolynomial") || Object.defineProperty(yP.prototype, "sph … [truncated]
+   },
+   45023: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => nP,
+       h: () => HP
+     });
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40997),
+       SP = RP(40968),
+       GP = RP(44543),
+       lP = RP(41014),
+       wP = RP(44430),
+       IP = RP(44446),
+       gP = RP(44654),
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L816-L817` → after: `L726-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L726-L735) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       const sP = document.createElement("canvas");
+       sP.width = AP, sP.height = fP;
+       const SP = sP.getContext("2d");
+       if (!SP) return null;
+       const GP = SP.createImageData(AP, fP);
+       if (GP.data.set(PP), SP.putImageData(GP, 0, 0), RP) {
+         const PP = document.createElement("canvas");
+         PP.width = AP, PP.height = fP;
+         const JP = PP.getContext("2d");
+         return JP ? (JP.translate(0, fP), JP.scale(1, -1), JP.drawImage(sP, 0, 0), PP.toDataURL("image/png")) : null
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L819-L821` → after: `L737-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L737-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L737-L757) · [Before (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L819-L821)

```diff
-     }(lb = zb.prototype).addDeviceOrientation ?? (lb.addDeviceOrientation = (0, xb.e)("FreeCameraInputsManager", "addDeviceOrientation")), (Nb = zb.prototype).addVirtualJoystick ?? (Nb.addVirtualJoystick = (0, xb.e)("FreeCameraInputsManager", "addVirtualJoystick")), (sb = zb.prot … [truncated]
-     var Pb = Qb(44085),
-       gb = Qb(40674);
+       return sP.toDataURL("image/png")
+     }
+ 
+     function zP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const AP = PP.getInternalTexture();
+       if (!AP) return null;
+       const fP = PP._readPixelsSync(JP, RP);
+       return fP ? yP(fP, PP.getSize(), AP.invertY) : null
+     }
+     async function pP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const AP = PP.getInternalTexture();
+       if (!AP) return null;
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L824` → after: `L760-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L760-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L760-L777) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L824)

```diff
-         let Lb, Qb, rb, fb, Ab = Sb.d,
+         let JP, RP, yP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP = GP.e,
+           OP = [],
+           rP = [],
+           XP = [],
+           oP = [],
+           NP = [],
+           cP = [],
+           FP = [],
+           kP = [],
+           qP = [],
+           eP = [],
+           dP = [],
+           KP = [],
+           BP = [],
+           QP = [],
+           CP = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L834-L864` → after: `L787-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L787-L789) · [Before (L834-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L834-L864)

```diff
-           get angularSensibility() {
-             const bb = this.inputs.attached.mouse;
-             return bb ? bb.angularSensibility : 0
-           }
-           set angularSensibility(bb) {
-             const Lb = this.inputs.attached.mouse;
-             Lb && (Lb.angularSensibility = bb)
-           }
-           get keysUp() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysUp : []
-           }
-           set keysUp(bb) {
-             const Lb = this.inputs.attached.keyboard;
-             Lb && (Lb.keysUp = bb)
-           }
- ... (15 more removed lines; see GitHub link above)
+           static _CreateVideoTexture(JP, RP, AP) {
+             arguments.length > 5 && void 0 !== arguments[5] || PP.TRILINEAR_SAMPLINGMODE;
+             throw (0, wP.m)("VideoTexture")
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L866-L868` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L791-L792) · [Before (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L866-L868)

```diff
-           get keysDownward() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysDownward : []
+           get noMipmap() {
+             return this._noMipmap
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L870-L872` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L794-L795) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L870-L872)

```diff
-           set keysDownward(bb) {
-             const Lb = this.inputs.attached.keyboard;
-             Lb && (Lb.keysDownward = bb)
+           get mimeType() {
+             return this._mimeType
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L874-L876` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L797-L798) · [Before (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L874-L876)

```diff
-           get keysLeft() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysLeft : []
+           set isBlocking(PP) {
+             this._isBlocking = PP
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L878-L880` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L800-L801) · [Before (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L878-L880)

```diff
-           set keysLeft(bb) {
-             const Lb = this.inputs.attached.keyboard;
-             Lb && (Lb.keysLeft = bb)
+           get isBlocking() {
+             return this._isBlocking
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L882-L884` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L803-L804) · [Before (L882-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L882-L884)

```diff
-           get keysRight() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysRight : []
+           get invertY() {
+             return this._invertY
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L886-L904` → after: `L806-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L806-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L806-L852) · [Before (L886-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L886-L904)

```diff
-           set keysRight(bb) {
-             const Lb = this.inputs.attached.keyboard;
-             Lb && (Lb.keysRight = bb)
-           }
-           get keysRotateLeft() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysRotateLeft : []
-           }
-           set keysRotateLeft(bb) {
-             const Lb = this.inputs.attached.keyboard;
-             Lb && (Lb.keysRotateLeft = bb)
-           }
-           get keysRotateRight() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysRotateRight : []
-           }
- ... (3 more removed lines; see GitHub link above)
+           constructor(JP, RP, fP, SP) {
+             let GP, lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PP.TRILINEAR_SAMPLINGMODE,
+               wP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               gP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               jP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               vP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               yP = arguments.length > 9 ? arguments[9] : void 0,
+               zP = arguments.length > 10 ? arguments[10] : void 0,
+               pP = arguments.length > 11 ? arguments[11] : void 0,
+               LP = arguments.length > 12 ? arguments[12] : void 0,
+               HP = arguments.length > 13 ? arguments[13] : void 0;
+             super(RP), this.url = ((0, AP.l)(this, OP), (0, AP.l)(this, rP, null)), this.uOffset = ((0, AP.l)(this, XP), (0, AP.l)(this, oP, 0)), this.vOffset = ((0, AP.l)(this, NP), (0, AP.l)(this, cP, 0)), this.uScale = ((0, AP.l)(this, FP), (0, AP.l)(this, kP, 1)), this.vScale … [truncated]
+             let ZP = !1,
+               nP = null,
+               DP = !0;
+             "object" === typeof fP && null !== fP ? (GP = fP.noMipmap ?? !1, SP = fP.invertY ?? !xP.d, lP = fP.samplingMode ?? PP.TRILINEAR_SAMPLINGMODE, wP = fP.onLoad ?? null, gP = fP.onError ?? null, jP = fP.buffer ?? null, vP = fP.deleteBuffer ?? !1, yP = fP.format, zP = fP.m … [truncated]
+ ... (31 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L906-L908` → after: `L854-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L854-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L854-L862) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L906-L908)

```diff
-           get keysRotateUp() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysRotateUp : []
+           updateURL(PP) {
+             let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               RP = arguments.length > 2 ? arguments[2] : void 0,
+               AP = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.YM().markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = PP), this.url = PP, this._buffer = JP, this._forcedExtension = AP, this.delayLoadState = 4;
+             const fP = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               fP ? fP() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), RP && RP()
+             }, this.delayLoad()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L910-L912` → after: `L864-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L864-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L864-L869) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L910-L912)

```diff
-           set keysRotateUp(bb) {
-             const Lb = this.inputs.attached.keyboard;
-             Lb && (Lb.keysRotateUp = bb)
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const PP = this.YM();
+             if (!PP) return;
+             let JP = this.url;
+             !JP && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (JP = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(JP, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L914-L916` → after: `L871-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L871-L872) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L914-L916)

```diff
-           get keysRotateDown() {
-             const bb = this.inputs.attached.keyboard;
-             return bb ? bb.keysRotateDown : []
+           _prepareRowForTextureGeneration(PP, JP, RP, AP) {
+             PP *= this._cachedUScale, JP *= this._cachedVScale, PP -= this.uRotationCenter * this._cachedUScale, JP -= this.vRotationCenter * this._cachedVScale, RP -= this.wRotationCenter, SP.s.TransformCoordinatesFromFloatsToRef(PP, JP, RP, this._rowGenerationMatrix, AP), AP.x  … [truncated]
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L918-L920` → after: `L874-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L874-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L874-L881) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L918-L920)

```diff
-           set keysRotateDown(bb) {
-             const Lb = this.inputs.attached.keyboard;
-             Lb && (Lb.keysRotateDown = bb)
+           getTextureMatrix() {
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * PP === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
+             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * PP, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
+             const JP = this.YM();
+             if (!JP) return this._cachedTextureMatrix;
+             const RP = this._cachedIdentity3x2;
+             return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && RP !== this._cachedIdentity3x2 && JP.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))), this._cachedTextureMatrix
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L922-L927` → after: `L883-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L883-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L883-L905) · [Before (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L922-L927)

```diff
-           constructor(bb, Lb, Qb) {
-             var Vb;
-             super(bb, Lb, Qb, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Vb = this, this.ellipsoid = (0, Yb.l)(this, Fb, new Hb.l(.5, 1, .5)), this.ellipsoidOffset = ((0, Yb.l)(this, wb), (0, Yb.l)(this, Xb, new Hb.l(0, 0, 0))), this.checkCollisions = (( … [truncated]
-               let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               Vb._newPosition.qD(Lb), Vb._newPosition.subtractToRef(Vb._oldPosition, Vb._diffPosition), Vb._diffPosition.length() > Pb.e.CollisionsEpsilon && (Vb.position.addToRef(Vb._diffPosition, Vb._deferredPositionUpdate), Vb._deferOnly ? Vb._deferredUpdated = !0 : Vb.positio … [truncated]
-             }, this.inputs = new zb(this), this.inputs.addKeyboard().addMouse()
+           getReflectionTextureMatrix() {
+             const JP = this.YM();
+             if (!JP) return this._cachedReflectionTextureMatrix;
+             if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
+               if (this.coordinatesMode !== PP.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
+               if (this._cachedReflectionProjectionMatrixId === JP.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
+             }
+             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = SP.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = SP.d.Zero());
+             const RP = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
+               case PP.PLANAR_MODE:
+                 SP.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
+                 break;
+               case PP.PROJECTION_MODE: {
+                 SP.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+                 const PP = JP.getProjectionMatrix();
+ ... (7 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L929-L930` → after: `L907-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L907-L922) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L929-L930)

```diff
-           attachControl(bb, Lb) {
-             Lb = mb.g.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Lb)
+           clone() {
+             const JP = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return LP.d.Clone((() => new PP(this._texture ? this._texture.url : null, this.YM(), JP)), this)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L932-L933` → after: `L924-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L924-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L924-L935) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L932-L933)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this.cameraDirection = new Hb.l(0, 0, 0), this.cameraRotation = new Hb.i(0, 0)
+           serialize() {
+             const JP = this.name;
+             PP.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const RP = super.serialize(PP._SerializeInternalTextureUniqueId);
+             if (!RP) return null;
+             if (PP.SerializeBuffers || PP.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) RP.base64String = this._buffer, RP.name = RP.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const PP = this.mimeType || "image/png";
+               RP.base64String = `data:${PP};base64,${(0,vP.i)(this._buffer)}`
+             } else(PP.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (RP.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? zP(this) : pP(this));
+             return RP.invertY = this._invertY, RP.samplingMode = this.samplingMode, RP._creationFlags = this._creationFlags, RP._useSRGBBuffer = this._useSRGBBuffer, PP._SerializeInternalTextureUniqueId && (RP.internalTextureUniqueId = this._texture?.uniqueId), RP.internalTexture … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L935-L936` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L937-L938) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L935-L936)

```diff
-           get collisionMask() {
-             return this._collisionMask
+           getClassName() {
+             return "Texture"
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L938-L939` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L940-L941) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L938-L939)

```diff
-           set collisionMask(bb) {
-             this._collisionMask = isNaN(bb) ? -1 : bb
+           dispose() {
+             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L941` → after: `L943-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L943-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L943-L950) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L941)

```diff
-           _collideWithWorld(bb) {
+           static Parse(JP, RP, AP) {
+             if (JP.customType) {
+               const PP = gP.d.Instantiate(JP.customType).Parse(JP, RP, AP);
+               return JP.samplingMode && PP.updateSamplingMode && PP._samplingMode && PP._samplingMode !== JP.samplingMode && PP.updateSamplingMode(JP.samplingMode), PP
+             }
+             if (JP.isCube && !JP.isRenderTarget) return PP._CubeTextureParser(JP, RP, AP);
+             const fP = void 0 !== JP.internalTextureUniqueId;
+             if (!JP.name && !JP.isRenderTarget && !fP) return null;
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L943-L962` → after: `L952-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L952-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L952-L1028) · [Before (L943-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L943-L962)

```diff
-             Lb = this.parent ? Hb.l.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Lb.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const Qb = this.N_().collisionCoordinator;
-             this._collider || (this._collider = Qb.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
-             let Yb = bb;
-             this.applyGravity && (Yb = bb.add(this.N_().gravity)), Qb.getNewPosition(this._oldPosition, Yb, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
-           }
-           _checkInputs() {
-             this._localDirection || (this._localDirection = Hb.l.Zero(), this._transformedDirection = Hb.l.Zero()), this.inputs.checkInputs(), super._checkInputs()
-           }
-           set needMoveForGravity(bb) {
-             this._needMoveForGravity = bb
-           }
-           get needMoveForGravity() {
-             return this._needMoveForGravity
-           }
-           _decideIfNeedsToMove() {
- ... (4 more removed lines; see GitHub link above)
+             if (fP) {
+               const PP = RP.Ky().getLoadedTexturesCache();
+               for (const RP of PP)
+                 if (RP.uniqueId === JP.internalTextureUniqueId) {
+                   sP = RP;
+                   break
+                 }
+             }
+             const SP = PP => {
+               if (PP && PP._texture && (PP._texture._cachedWrapU = null, PP._texture._cachedWrapV = null, PP._texture._cachedWrapR = null), JP.samplingMode) {
+                 const RP = JP.samplingMode;
+                 PP && PP.samplingMode !== RP && PP.updateSamplingMode(RP)
+               }
+               if (PP && JP.animations)
+                 for (let RP = 0; RP < JP.animations.length; RP++) {
+                   const AP = JP.animations[RP],
+ ... (61 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L964-L965` → after: `L1030-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1030-L1032) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L964-L965)

```diff
-           dispose() {
-             this.inputs.clear(), super.dispose()
+           static CreateFromBase64String(JP, RP, AP, fP, sP) {
+             let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : PP.TRILINEAR_SAMPLINGMODE;
+             return new PP("data:" + RP, AP, fP, sP, SP, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, JP, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L967-L968` → after: `L1034-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1034-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1034-L1044) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L967-L968)

```diff
-           getClassName() {
-             return "FreeCamera"
+           static LoadFromDataString(JP, RP, AP) {
+             let fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               sP = arguments.length > 4 ? arguments[4] : void 0,
+               SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+               GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : PP.TRILINEAR_SAMPLINGMODE,
+               lP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+               IP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+               gP = arguments.length > 10 ? arguments[10] : void 0,
+               jP = arguments.length > 11 ? arguments[11] : void 0;
+             return "data:" !== JP.substring(0, 5) && (JP = "data:" + JP), new PP(JP, AP, sP, SP, GP, lP, wP, RP, fP, IP, void 0, void 0, gP, jP)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L972` → after: `L1048-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1048-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1048-L1097) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L972)

```diff
-           Lb = [(0, Vb.A)()], Qb = [(0, Vb.A)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
+           JP = [(0, fP.F)()], RP = [(0, fP.F)()], yP = [(0, fP.F)()], HP = [(0, fP.F)()], ZP = [(0, fP.F)()], nP = [(0, fP.F)()], DP = [(0, fP.F)()], TP = [(0, fP.F)()], hP = [(0, fP.F)()], aP = [(0, fP.F)()], YP = [(0, fP.F)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], (0, AP.j)( … [truncated]
+             kind: "getter",
+             name: "isBlocking",
+             static: !1,
+             private: !1,
+             access: {
+               has: PP => "isBlocking" in PP,
+               get: PP => PP.isBlocking
+             },
+             metadata: sP
+           }, null, OP), (0, AP.j)(null, null, JP, {
+             kind: "field",
+             name: "url",
+             static: !1,
+             private: !1,
+             access: {
+ ... (34 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L974` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1099) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L974)

```diff
-             name: "ellipsoid",
+             name: "uScale",
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L978-L979` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1103-L1104) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L978-L979)

```diff
-               has: bb => "ellipsoid" in bb,
-               get: bb => bb.ellipsoid,
+               has: PP => "uScale" in PP,
+               get: PP => PP.uScale,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L981` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1106) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L981)

```diff
-                 bb.ellipsoid = Lb
+                 PP.uScale = JP
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L985` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1110) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L985)

```diff
-           }, Fb, wb), (0, Yb.i)(null, null, Qb, {
+           }, kP, qP), (0, AP.j)(null, null, ZP, {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L987` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1112) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L987)

```diff
-             name: "ellipsoidOffset",
+             name: "vScale",
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L991-L992` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1116-L1117) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L991-L992)

```diff
-               has: bb => "ellipsoidOffset" in bb,
-               get: bb => bb.ellipsoidOffset,
+               has: PP => "vScale" in PP,
+               get: PP => PP.vScale,
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L994` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1119) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L994)

```diff
-                 bb.ellipsoidOffset = Lb
+                 PP.vScale = JP
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L998` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1123) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L998)

```diff
-           }, Xb, Gb), (0, Yb.i)(null, null, rb, {
+           }, eP, dP), (0, AP.j)(null, null, nP, {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1000` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1125) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1000)

```diff
-             name: "checkCollisions",
+             name: "uAng",
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1004-L1005` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1129-L1130) · [Before (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1004-L1005)

```diff
-               has: bb => "checkCollisions" in bb,
-               get: bb => bb.checkCollisions,
+               has: PP => "uAng" in PP,
+               get: PP => PP.uAng,
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1007` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1132) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1007)

```diff
-                 bb.checkCollisions = Lb
+                 PP.uAng = JP
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1011` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1136) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1011)

```diff
-           }, Tb, kb), (0, Yb.i)(null, null, fb, {
+           }, KP, BP), (0, AP.j)(null, null, DP, {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1013` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1138) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1013)

```diff
-             name: "applyGravity",
+             name: "vAng",
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1017-L1018` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1142-L1143) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1017-L1018)

```diff
-               has: bb => "applyGravity" in bb,
-               get: bb => bb.applyGravity,
+               has: PP => "vAng" in PP,
+               get: PP => PP.vAng,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1020` → after: `L1145-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1145-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1145-L1210) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1020)

```diff
-                 bb.applyGravity = Lb
+                 PP.vAng = JP
+               }
+             },
+             metadata: sP
+           }, QP, CP), (0, AP.j)(null, null, TP, {
+             kind: "field",
+             name: "wAng",
+             static: !1,
+             private: !1,
+             access: {
+               has: PP => "wAng" in PP,
+               get: PP => PP.wAng,
+               set: (PP, JP) => {
+                 PP.wAng = JP
+               }
+             },
+ ... (50 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1030` → after: `L1220-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1220-L1226) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1030)

```diff
-         })(), bb
+         })(), PP.SerializeBuffers = !0, PP.ForceSerializeBuffers = !1, PP.OnTextureLoadErrorObservable = new sP.b, PP._SerializeInternalTextureUniqueId = !1, PP._CubeTextureParser = (PP, JP, RP) => {
+           throw (0, wP.m)("CubeTexture")
+         }, PP._CreateMirror = (PP, JP, RP, AP) => {
+           throw (0, wP.m)("MirrorTexture")
+         }, PP._CreateRenderTargetTexture = (PP, JP, RP, AP, fP) => {
+           throw (0, wP.m)("RenderTargetTexture")
+         }, PP.NEAREST_SAMPLINGMODE = 1, PP.NEAREST_NEAREST_MIPLINEAR = 8, PP.BILINEAR_SAMPLINGMODE = 2, PP.LINEAR_LINEAR_MIPNEAREST = 11, PP.TRILINEAR_SAMPLINGMODE = 3, PP.LINEAR_LINEAR_MIPLINEAR = 3, PP.NEAREST_NEAREST_MIPNEAREST = 4, PP.NEAREST_LINEAR_MIPNEAREST = 5, PP.NEAREST … [truncated]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1033` → after: `L1229-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1229-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/326.js#L1229-L1290) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/326.js#L1033)

```diff
-     eb || (eb = !0, (0, gb.e)("BABYLON.FreeCamera", Jb))
+ 
+     function nP() {
+       ZP || (ZP = !0, (0, lP.f)("BABYLON.Texture", HP), LP.d._TextureParser = HP.Parse)
+     }
+   },
+   44570: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP
+     });
+     class AP {
+       constructor(PP, JP) {
+         this.width = PP, this.height = JP
+       }
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
+       }
+ ... (46 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L4)

```diff
-   44450: (bb, Lb, Qb) => {
+   44792: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L142` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L9-L24) · [Before (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L142)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(40628),
-       Sb = Qb(40749),
-       rb = Qb(44415),
-       fb = Qb(44326),
-       mb = Qb(40674),
-       Ab = Qb(44395),
-       Fb = Qb(44202);
-     let wb = (() => {
-       var bb, Lb;
-       let Qb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb = rb.d,
-         gb = [],
-         Jb = [],
-         eb = [],
-         Kb = [],
- ... (119 more removed lines; see GitHub link above)
+     var AP = RP(42702),
+       fP = RP(44574),
+       sP = RP(44764),
+       SP = {};
+     class GP {
+       constructor(PP) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = PP, this.checkInputs = () => {}
+       }
+       add(PP) {
+         const JP = PP.getSimpleName();
+         this.attached[JP] ? AP.e.Warn("camera input of type " + JP + " already exists on camera") : (this.attached[JP] = PP, PP.camera = this.camera, PP.checkInputs && (this.checkInputs = this._addCheckInputs(PP.checkInputs.bind(PP))), this.attachedToElement && PP.attachControl(t … [truncated]
+       }
+       remove(PP) {
+         for (const JP in this.attached) {
+           const RP = this.attached[JP];
+           if (RP === PP) return RP.detachControl(), RP.camera = null, delete this.attached[JP], void this.rebuildInputCheck()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L144-L146` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L26-L30) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L144-L146)

```diff
-         getShadowGenerator() {
-           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return null === this._shadowGenerators ? null : this._shadowGenerators.get(bb) ?? null
+       }
+       removeByType(PP) {
+         for (const JP in this.attached) {
+           const RP = this.attached[JP];
+           RP.getClassName() === PP && (RP.detachControl(), RP.camera = null, delete this.attached[JP], this.rebuildInputCheck())
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L148-L149` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L32-L36) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L148-L149)

```diff
-         getShadowGenerators() {
-           return this._shadowGenerators
+       }
+       _addCheckInputs(PP) {
+         const JP = this.checkInputs;
+         return () => {
+           JP(), PP()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L151-L152` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L38-L46) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L151-L152)

```diff
-         getAbsolutePosition() {
-           return Hb.l.Zero()
+       }
+       attachInput(PP) {
+         this.attachedToElement && PP.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           PP = !sP.e.ForceAttachControlToAlwaysPreventDefault && PP, this.attachedToElement = !0, this.noPreventDefault = PP;
+           for (const JP in this.attached) this.attached[JP].attachControl(PP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L154-L155` → after: `L48-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L48-L58) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L154-L155)

```diff
-         canAffectMesh(bb) {
-           return !bb || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(bb)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(bb)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
+       }
+       detachElement() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const JP in this.attached) this.attached[JP].detachControl(), PP && (this.attached[JP].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const PP in this.attached) {
+           const JP = this.attached[PP];
+           JP.checkInputs && (this.checkInputs = this._addCheckInputs(JP.checkInputs.bind(JP)))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L157-L162` → after: `L60-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L60-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L60-L82) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L157-L162)

```diff
-         dispose(bb) {
-           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._shadowGenerators) {
-             const bb = this._shadowGenerators.values();
-             for (let Lb = bb.next(); !0 !== Lb.done; Lb = bb.next()) {
-               Lb.value.dispose()
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(PP) {
+         const JP = {};
+         for (const RP in this.attached) {
+           const PP = this.attached[RP],
+             AP = fP.d.Serialize(PP);
+           JP[PP.getClassName()] = AP
+         }
+         PP.inputsmgr = JP
+       }
+       parse(PP) {
+         const JP = PP.inputsmgr;
+         if (JP) {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L170-L211` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L85-L90) · [Before (L170-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L170-L211)

```diff
-           for (const Qb of this.N_().meshes) Qb._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.N_().removeLight(this), super.dispose(bb, Lb)
-         }
-         getTypeID() {
-           return 0
-         }
-         getScaledIntensity() {
-           return this._photometricScale * this.intensity
-         }
-         clone(Lb) {
-           let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           const Yb = bb.GetConstructorFromName(this.getTypeID(), Lb, this.N_());
-           if (!Yb) return null;
-           const Vb = Fb.b.Clone(Yb, this);
-           return Lb && (Vb.name = Lb), Qb && (Vb.parent = Qb), Vb.NK(this.isEnabled()), this.onClonedObservable.notifyObservers(Vb), Vb
-         }
- ... (26 more removed lines; see GitHub link above)
+         } else
+           for (const RP in this.attached) {
+             const JP = SP[this.attached[RP].getClassName()];
+             if (JP) {
+               const AP = fP.d.Parse((() => new JP), PP, null);
+               this.remove(this.attached[RP]), this.add(AP)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L215-L476` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L93-L94) · [Before (L215-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L215-L476)

```diff
-           return Lb.autoAnimate && Qb.beginAnimation(Hb, Lb.autoAnimateFrom, Lb.autoAnimateTo, Lb.autoAnimateLoop, Lb.autoAnimateSpeed || 1), void 0 !== Lb.isEnabled && Hb.NK(Lb.isEnabled), Hb._onParsed(Lb, Qb, Yb), Hb
-         }
-         _onParsed(bb, Lb) {}
-         _hookArrayForExcluded(bb) {
-           var Lb = this;
-           const Qb = bb.push;
-           bb.push = function() {
-             for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
-             const Sb = Qb.apply(bb, Vb);
-             if (Lb._clusteredContainer) return Sb;
-             for (const bb of Vb) bb._resyncLightSource(Lb);
-             return Sb
-           };
-           const Yb = bb.splice;
-           bb.splice = (Lb, Qb) => {
-             const Vb = Yb.call(bb, Lb, Qb ?? bb.length);
- ... (246 more removed lines; see GitHub link above)
+       }
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L478` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L96) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L478)

```diff
-   44415: (bb, Lb, Qb) => {
+   45650: (PP, JP, RP) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L480` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L98) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L480)

```diff
-       d: () => Fb
+       c: () => HP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L482-L493` → after: `L100-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L100-L115) · [Before (L482-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L482-L493)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(40628),
-       Hb = Qb(44189),
-       Sb = Qb(40655),
-       rb = Qb(40647),
-       fb = Qb(44066),
-       mb = Qb(44202);
-     class Ab {
-       constructor() {
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Sb.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
-       }
-     }
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(44446),
+       SP = RP(40968),
+       GP = RP(44543),
+       lP = RP(45023),
+       wP = RP(41014),
+       IP = RP(40997),
+       gP = RP(44574),
+       jP = RP(44389),
+       vP = RP(42702),
+       yP = RP(44591),
+       zP = RP(41835),
+       pP = RP(44629);
+     var xP = RP(44448);
+     let LP = !1;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L495-L533` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L117-L139) · [Before (L495-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L495-L533)

```diff
-       var bb;
-       let Lb, Qb, Fb, wb, Xb, Gb = [],
-         Tb = [],
-         kb = [],
-         ib = [],
-         ab = [],
-         lb = [],
-         Nb = [],
-         sb = [],
-         xb = [],
-         zb = [];
-       return bb = class {
-         static AddNodeConstructor(bb, Lb) {
-           this._NodeConstructors[bb] = Lb
-         }
-         static Construct(bb, Lb, Qb, Yb) {
- ... (23 more removed lines; see GitHub link above)
+         var PP;
+         let JP, RP, wP, HP, ZP, nP, DP, TP, hP, aP = GP.e,
+           YP = [],
+           iP = [],
+           WP = [],
+           mP = [],
+           OP = [],
+           rP = [],
+           XP = [],
+           oP = [],
+           NP = [],
+           cP = [],
+           FP = [],
+           kP = [],
+           qP = [],
+           eP = [],
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L535-L562` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L141-L142) · [Before (L535-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L535-L562)

```diff
-           this._parentNode = bb, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Lb || this._removeFromSceneRootNodes()), this … [truncated]
-         }
-         get parent() {
-           return this._parentNode
-         }
-         get inheritVisibility() {
-           return this._nodeDataStorage._inheritVisibility
-         }
-         set inheritVisibility(bb) {
-           this._nodeDataStorage._inheritVisibility = bb
-         }
-         get isVisible() {
-           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
-         }
-         set isVisible(bb) {
-           this._nodeDataStorage._isVisible = bb
- ... (12 more removed lines; see GitHub link above)
+           get boundingBoxSize() {
+             return this._boundingBoxSize
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L564-L667` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L144-L145) · [Before (L564-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L564-L667)

```diff
-         }
-         get animationPropertiesOverride() {
-           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
-         }
-         set animationPropertiesOverride(bb) {
-           this._animationPropertiesOverride = bb
-         }
-         getClassName() {
-           return "Node"
-         }
-         set onDispose(bb) {
-           this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
-         }
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
-         }
- ... (88 more removed lines; see GitHub link above)
+           set rotationY(PP) {
+             this._rotationY = PP, this.setReflectionTextureMatrix(SP.d.RotationY(this._rotationY))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L669-L676` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L147-L148) · [Before (L669-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L669-L676)

```diff
-         }
-         NK(bb) {
-           if (this._nodeDataStorage._isEnabled === bb) return;
-           const Lb = this._hasEffectiveEnabledStateObservers(),
-             Qb = Lb ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isEnabled = bb, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(bb), Lb) {
-             const bb = this.isEnabled();
-             bb !== Qb && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(bb)
+           get rotationY() {
+             return this._rotationY
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L678-L709` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L150-L151) · [Before (L678-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L678-L709)

```diff
-         }
-         isDescendantOf(bb) {
-           return !!this.parent && (this.parent === bb || this.parent.isDescendantOf(bb))
-         }
-         _getDescendants(bb) {
-           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             Qb = arguments.length > 2 ? arguments[2] : void 0;
-           if (this._children)
-             for (let Yb = 0; Yb < this._children.length; Yb++) {
-               const Vb = this._children[Yb];
-               Qb && !Qb(Vb) || bb.push(Vb), Lb || Vb._getDescendants(bb, !1, Qb)
-             }
-         }
-         getDescendants(bb, Lb) {
-           const Qb = [];
-           return this._getDescendants(Qb, bb, Lb), Qb
- ... (16 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L711-L716` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L153-L154) · [Before (L711-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L711-L716)

```diff
-           return null
-         }
-         createAnimationRange(Lb, Qb, Yb) {
-           if (!this._ranges[Lb]) {
-             this._ranges[Lb] = bb._AnimationRangeFactory(Lb, Qb, Yb);
-             for (let bb = 0, Vb = this.animations.length; bb < Vb; bb++) this.animations[bb] && this.animations[bb].createRange(Lb, Qb, Yb)
+           get forcedExtension() {
+             return this._forcedExtension
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L718-L733` → after: `L156-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L156-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L156-L266) · [Before (L718-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L718-L733)

```diff
-         }
-         deleteAnimationRange(bb) {
-           let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           for (let Qb = 0, Yb = this.animations.length; Qb < Yb; Qb++) this.animations[Qb] && this.animations[Qb].deleteRange(bb, Lb);
-           this._ranges[bb] = null
-         }
-         getAnimationRange(bb) {
-           return this._ranges[bb] || null
-         }
-         clone(Lb, Qb, Yb) {
-           const Vb = mb.b.Clone((() => new bb(Lb, this.N_())), this);
-           if (Qb && (Vb.parent = Qb), !Yb) {
-             const bb = this.getDescendants(!0);
-             for (let Qb = 0; Qb < bb.length; Qb++) {
-               const Yb = bb[Qb];
-               Yb.clone(Lb + "." + Yb.name, Vb)
+           constructor(PP, JP) {
+             let RP, fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               sP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               wP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               gP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               HP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
+               ZP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               nP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
+               DP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+               TP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
+               hP = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
+               aP = arguments.length > 13 ? arguments[13] : void 0,
+               KP = arguments.length > 14 ? arguments[14] : void 0;
+             super(JP), this._delayedOnLoad = (0, AP.l)(this, YP), this.onLoadObservable = new IP.b, this.url = (0, AP.l)(this, iP, void 0), this.boundingBoxPosition = ((0, AP.l)(this, WP), (0, AP.l)(this, mP, SP.s.Zero())), this._boundingBoxSize = (0, AP.l)(this, OP), this._rotat … [truncated]
+               let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+ ... (95 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L736-L754` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L270-L271) · [Before (L736-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L736-L754)

```diff
-           return Vb
-         }
-         getAnimationRanges() {
-           const bb = [];
-           let Lb;
-           for (Lb in this._ranges) bb.push(this._ranges[Lb]);
-           return bb
-         }
-         beginAnimation(bb, Lb, Qb, Yb) {
-           const Vb = this.getAnimationRange(bb);
-           return Vb ? this._scene.beginAnimation(this, Vb.from, Vb.to, Lb, Qb, Yb) : null
-         }
-         serializeAnimationRanges() {
-           const bb = [];
-           for (const Lb in this._ranges) {
-             const Qb = this._ranges[Lb];
- ... (3 more removed lines; see GitHub link above)
+           delayLoad(PP) {
+             4 === this.delayLoadState && (PP && (this._forcedExtension = PP), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L756-L765` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L273-L274) · [Before (L756-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L756-L765)

```diff
-           return bb
-         }
-         computeWorldMatrix(bb) {
-           return this._worldMatrix || (this._worldMatrix = Vb.c.Identity()), this._worldMatrix
-         }
-         dispose(bb) {
-           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._nodeDataStorage._isDisposed = !0, !bb) {
-             const Qb = this.getDescendants(!0);
-             for (const Yb of Qb) Yb.dispose(bb, Lb)
+           getReflectionTextureMatrix() {
+             return this._textureMatrix
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L767-L797` → after: `L276-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L276-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L276-L282) · [Before (L767-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L767-L797)

```diff
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.x_.notifyObservers(this), this.x_.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
-           for (const Qb of this._behaviors) Qb.detach();
-           this._behaviors.length = 0, this.metadata = null
-         }
-         static ParseAnimationRanges(bb, Lb, Qb) {
-           if (Lb.mk)
-             for (let Yb = 0; Yb < Lb.mk.length; Yb++) {
-               const Qb = Lb.mk[Yb];
-               bb.createAnimationRange(Qb.name, Qb.from, Qb.to)
-             }
-         }
-         getHierarchyBoundingVectors() {
-           let bb, Lb, Qb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           this.N_().incrementRenderId(), this.computeWorldMatrix(!0);
-           const Hb = this;
- ... (15 more removed lines; see GitHub link above)
+           setReflectionTextureMatrix(PP) {
+             if (PP.updateFlag === this._textureMatrix.updateFlag) return;
+             if (PP.isIdentity() !== this._textureMatrix.isIdentity() && this.YM()?.markAllMaterialsAsDirty(1, (PP => -1 !== PP.getActiveTextures().indexOf(this))), this._textureMatrix = PP, !this.YM()?.useRightHandedSystem) return;
+             const JP = SP.m.Cy[0],
+               RP = SP.m.Quaternion[0],
+               AP = SP.m.Cy[1];
+             this._textureMatrix.decompose(JP, RP, AP), RP.z *= -1, RP.w *= -1, SP.d.ComposeToRef(JP, RP, AP, this._textureMatrixRefraction)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L799-L801` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L284-L285) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L799-L801)

```diff
-           return {
-             min: bb,
-             max: Lb
+           getRefractionTextureMatrix() {
+             return this.YM()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L803-L880` → after: `L287-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L287-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/327.js#L287-L620) · [Before (L803-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/327.js#L803-L880)

```diff
-         }
-       }, (() => {
-         const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Lb = [(0, Hb.E)()], Qb = [(0, Hb.E)()], Fb = [(0, Hb.E)()], wb = [(0, Hb.E)()], Xb = [(0, Hb.E)()], (0, Yb.i)(null, null, Lb, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "name" in bb,
-             get: bb => bb.name,
-             set: (bb, Lb) => {
-               bb.name = Lb
-             }
-           },
-           metadata: Vb
- ... (62 more removed lines; see GitHub link above)
+           _loadTexture() {
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+               JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+             const RP = this.YM(),
+               AP = this._texture;
+             this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
+             const fP = () => {
+                 this.onLoadObservable.notifyObservers(this), AP && (AP.dispose(), this.YM()?.markAllMaterialsAsDirty(1)), PP && PP()
+               },
+               SP = (PP, RP) => {
+                 this._loadingError = !0, this._errorObject = {
+                   message: PP,
+                   exception: RP
+                 }, JP && JP(PP, RP), lP.h.OnTextureLoadErrorObservable.notifyObservers(this)
+               };
+             this._texture ? this._texture.isReady ? sP.b.SetImmediate((() => fP())) : this._texture.onLoadedObservable.add((() => fP())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, RP, this._lodScale, this._lodOffset, PP, SP, th … [truncated]
+ ... (318 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   45190: (bb, Lb, Qb) => {
+   44754: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L6)

```diff
-       b: () => Cb
+       c: () => YP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L753` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L14) · [Before (L8-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L753)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(40655),
-       Sb = Qb(40628),
-       rb = Qb(40659),
-       fb = Qb(44415),
-       mb = Qb(44600),
-       Ab = Qb(44382),
-       Fb = Qb(44091),
-       wb = Qb(40630);
-     class Xb {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (730 more removed lines; see GitHub link above)
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(44758),
+       GP = RP(44792),
+       lP = RP(44731),
+       wP = RP(44651);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L779-L806` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L379) · [Before (L779-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L779-L806)

```diff
-           this.camera = (0, Yb.l)(this, Tb), this.keysUp = (0, Yb.l)(this, kb, [38]), this.keysDown = ((0, Yb.l)(this, ib), (0, Yb.l)(this, ab, [40])), this.keysLeft = ((0, Yb.l)(this, lb), (0, Yb.l)(this, Nb, [37])), this.keysRight = ((0, Yb.l)(this, xb), (0, Yb.l)(this, zb, [39 … [truncated]
-             ctrl: !1,
-             alt: !1
-           }, this._keyboardConditions = {
-             modifiers: this._keyboardModifiers
-           }, this._rotateDirection = new Sb.i, this._panDirection = new Sb.i
-         }
-         get useAltToZoom() {
-           return this._useAltToZoom
-         }
-         set useAltToZoom(bb) {
-           this._useAltToZoom = bb, this._applyUseAltToZoomToInputMap()
-         }
-         _applyUseAltToZoomToInputMap() {
-           if (!this.camera?.movement) return;
-           const bb = this.camera.movement.input,
- ... (12 more removed lines; see GitHub link above)
+           this.wheelPrecisionX = (0, AP.l)(this, SP, 3), this.wheelPrecisionY = ((0, AP.l)(this, GP), (0, AP.l)(this, lP, 3)), this.wheelPrecisionZ = ((0, AP.l)(this, IP), (0, AP.l)(this, vP, 3)), this.onChangedObservable = ((0, AP.l)(this, zP), new gP.b), this._wheelDeltaX = 0,  … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L809-L822` → after: `L382-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L382-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L382-L387) · [Before (L809-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L809-L822)

```diff
-           bb = sb.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.N_(), this._engine = this._scene.MG(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lb => {
-             const Qb = Lb.event;
-             if (!Qb.metaKey)
-               if (Lb.type === gb.b.KEYDOWN) {
-                 if (this._ctrlPressed = Qb.ctrlKey, this._altPressed = Qb.altKey, -1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysReset.i … [truncated]
-                   -1 === this._keys.indexOf(Qb.keyCode) && this._keys.push(Qb.keyCode), Qb.preventDefault && (bb || Qb.preventDefault())
-                 }
-               } else if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysReset.indexOf(Qb.keyCode) || -1 !== this.keysZoomIn.indexOf(Qb.k … [truncated]
-               const Lb = this._keys.indexOf(Qb.keyCode);
-               Lb >= 0 && this._keys.splice(Lb, 1), Qb.preventDefault && (bb || Qb.preventDefault())
-             }
-           })))
+           PP = wP.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = JP => {
+             if (JP.type !== jP.b.POINTERWHEEL) return;
+             const RP = JP.event,
+               AP = RP.deltaMode === yP.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+             this._wheelDeltaX += this.wheelPrecisionX * AP * RP.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * AP * RP.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * AP * RP.deltaZ / this._normalize, RP.preventDefault && (PP || RP.pre … [truncated]
+           }, this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._wheel, jP.b.POINTERWHEEL)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L825` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L390) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L825)

```diff
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+           this._observer && (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L828-L848` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L393-L397) · [Before (L828-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L828-L848)

```diff
-           if (this._onKeyboardObserver) {
-             const bb = this.camera,
-               Lb = bb.movement.input;
-             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
-             const Qb = this._rotateDirection.set(0, 0),
-               Yb = this._panDirection.set(0, 0);
-             let Vb = 0,
-               Hb = 0;
-             for (let Sb = 0; Sb < this._keys.length; Sb++) {
-               const rb = this._keys[Sb];
-               if (this._keyboardConditions.key = rb, -1 === this.keysReset.indexOf(rb)) {
-                 const bb = Lb.resolveInteraction("keyboard", this._keyboardConditions);
-                 if (bb)
-                   if ("pan" === bb.interaction) Hb = Math.max(Hb, bb.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(rb) ? Yb.x -= 1 : -1 !== this.keysRight.indexOf(rb) ? Yb.x += 1 : -1 !== this.keysUp.indexOf(rb) ? Yb.y += 1 : -1 !== this.keysDown.index … [truncated]
-                   else if ("zoom" === bb.interaction) {
-                   const Qb = bb.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(rb) || -1 !== this.keysZoomIn.indexOf(rb) ? Lb.handlers.zoom(Qb) : -1 === this.keysDown.indexOf(rb) && -1 === this.keysZoomOut.indexOf(rb) || Lb.handlers.zoom(-Qb)
- ... (5 more removed lines; see GitHub link above)
+           this.onChangedObservable.notifyObservers({
+             wheelDeltaX: this._wheelDeltaX,
+             wheelDeltaY: this._wheelDeltaY,
+             wheelDeltaZ: this._wheelDeltaZ
+           }), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L851` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L400) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L851)

```diff
-           return "ArcRotateCameraKeyboardMoveInput"
+           return "BaseCameraMouseWheelInput"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L854` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L403) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L854)

```diff
-           return "keyboard"
+           return "mousewheel"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L858-L860` → after: `L407-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L407-L409) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L858-L860)

```diff
-         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Gb, {
-           kind: "getter",
-           name: "useAltToZoom",
+         JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
+           kind: "field",
+           name: "wheelPrecisionX",
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L864-L865` → after: `L413-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L413-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L413-L417) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L864-L865)

```diff
-             has: bb => "useAltToZoom" in bb,
-             get: bb => bb.useAltToZoom
+             has: PP => "wheelPrecisionX" in PP,
+             get: PP => PP.wheelPrecisionX,
+             set: (PP, JP) => {
+               PP.wheelPrecisionX = JP
+             }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L868` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L420) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L868)

```diff
-         }, null, Tb), (0, Yb.i)(null, null, Lb, {
+         }, SP, GP), (0, AP.j)(null, null, RP, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L870` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L422) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L870)

```diff
-           name: "keysUp",
+           name: "wheelPrecisionY",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L874-L875` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L426-L427) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L874-L875)

```diff
-             has: bb => "keysUp" in bb,
-             get: bb => bb.keysUp,
+             has: PP => "wheelPrecisionY" in PP,
+             get: PP => PP.wheelPrecisionY,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L877` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L429) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L877)

```diff
-               bb.keysUp = Lb
+               PP.wheelPrecisionY = JP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L881` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L433) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L881)

```diff
-         }, kb, ib), (0, Yb.i)(null, null, Qb, {
+         }, lP, IP), (0, AP.j)(null, null, sP, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L883` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L435) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L883)

```diff
-           name: "keysDown",
+           name: "wheelPrecisionZ",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L887-L888` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L439-L440) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L887-L888)

```diff
-             has: bb => "keysDown" in bb,
-             get: bb => bb.keysDown,
+             has: PP => "wheelPrecisionZ" in PP,
+             get: PP => PP.wheelPrecisionZ,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L890` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L442) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L890)

```diff
-               bb.keysDown = Lb
+               PP.wheelPrecisionZ = JP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L894-L896` → after: `L446-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L446-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L446-L563) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L894-L896)

```diff
-         }, ab, lb), (0, Yb.i)(null, null, Hb, {
-           kind: "field",
-           name: "keysLeft",
+         }, vP, zP), wP && Object.defineProperty(PP, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: wP
+         })
+       })(), PP
+     })();
+     var pP;
+     ! function(PP) {
+       PP[PP.MoveRelative = 0] = "MoveRelative", PP[PP.RotateRelative = 1] = "RotateRelative", PP[PP.MoveScene = 2] = "MoveScene"
+     }(pP || (pP = {}));
+     let xP = (() => {
+       var PP;
+       let JP, RP, SP, GP, lP, wP, IP, gP, jP, vP = zP,
+         yP = [];
+ ... (102 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L900-L901` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L567) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L900-L901)

```diff
-             has: bb => "keysLeft" in bb,
-             get: bb => bb.keysLeft,
+             has: PP => "wheelXMoveRelative" in PP,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L903` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L569) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L903)

```diff
-               bb.keysLeft = Lb
+               PP.wheelXMoveRelative = JP
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L907-L909` → after: `L573-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L573-L575) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L907-L909)

```diff
-         }, Nb, xb), (0, Yb.i)(null, null, rb, {
-           kind: "field",
-           name: "keysRight",
+         }, null, yP), (0, AP.j)(PP, null, RP, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L913-L914` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L579) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L913-L914)

```diff
-             has: bb => "keysRight" in bb,
-             get: bb => bb.keysRight,
+             has: PP => "wheelYMoveRelative" in PP,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L916` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L581) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L916)

```diff
-               bb.keysRight = Lb
+               PP.wheelYMoveRelative = JP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L920-L922` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L585-L587) · [Before (L920-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L920-L922)

```diff
-         }, zb, Pb), (0, Yb.i)(null, null, fb, {
-           kind: "field",
-           name: "keysReset",
+         }, null, yP), (0, AP.j)(PP, null, SP, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L926-L927` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L591) · [Before (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L926-L927)

```diff
-             has: bb => "keysReset" in bb,
-             get: bb => bb.keysReset,
+             has: PP => "wheelZMoveRelative" in PP,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L929` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L593) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L929)

```diff
-               bb.keysReset = Lb
+               PP.wheelZMoveRelative = JP
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L933-L935` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L597-L599) · [Before (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L933-L935)

```diff
-         }, Jb, eb), (0, Yb.i)(null, null, mb, {
-           kind: "field",
-           name: "keysZoomIn",
+         }, null, yP), (0, AP.j)(PP, null, GP, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L939-L940` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L603) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L939-L940)

```diff
-             has: bb => "keysZoomIn" in bb,
-             get: bb => bb.keysZoomIn,
+             has: PP => "wheelXRotateRelative" in PP,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L942` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L605) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L942)

```diff
-               bb.keysZoomIn = Lb
+               PP.wheelXRotateRelative = JP
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L946-L948` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L609-L611) · [Before (L946-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L946-L948)

```diff
-         }, Kb, pb), (0, Yb.i)(null, null, Ab, {
-           kind: "field",
-           name: "keysZoomOut",
+         }, null, yP), (0, AP.j)(PP, null, lP, {
+           kind: "setter",
+           name: "wheelYRotateRelative",
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L952-L953` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L615) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L952-L953)

```diff
-             has: bb => "keysZoomOut" in bb,
-             get: bb => bb.keysZoomOut,
+             has: PP => "wheelYRotateRelative" in PP,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L955` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L617) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L955)

```diff
-               bb.keysZoomOut = Lb
+               PP.wheelYRotateRelative = JP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L959-L961` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L621-L623) · [Before (L959-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L959-L961)

```diff
-         }, Mb, ob), (0, Yb.i)(null, null, Fb, {
-           kind: "field",
-           name: "panningSensibility",
+         }, null, yP), (0, AP.j)(PP, null, wP, {
+           kind: "setter",
+           name: "wheelZRotateRelative",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L965-L966` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L627) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L965-L966)

```diff
-             has: bb => "panningSensibility" in bb,
-             get: bb => bb.panningSensibility,
+             has: PP => "wheelZRotateRelative" in PP,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L968` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L629) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L968)

```diff
-               bb.panningSensibility = Lb
+               PP.wheelZRotateRelative = JP
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L972-L974` → after: `L633-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L633-L635) · [Before (L972-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L972-L974)

```diff
-         }, jb, Ib), (0, Yb.i)(null, null, wb, {
-           kind: "field",
-           name: "zoomingSensibility",
+         }, null, yP), (0, AP.j)(PP, null, IP, {
+           kind: "setter",
+           name: "wheelXMoveScene",
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L978-L979` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L639) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L978-L979)

```diff
-             has: bb => "zoomingSensibility" in bb,
-             get: bb => bb.zoomingSensibility,
+             has: PP => "wheelXMoveScene" in PP,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L981` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L641) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L981)

```diff
-               bb.zoomingSensibility = Lb
+               PP.wheelXMoveScene = JP
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L985-L987` → after: `L645-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L645-L647) · [Before (L985-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L985-L987)

```diff
-         }, Eb, Ob), (0, Yb.i)(null, null, Xb, {
-           kind: "field",
-           name: "angularSpeed",
+         }, null, yP), (0, AP.j)(PP, null, gP, {
+           kind: "setter",
+           name: "wheelYMoveScene",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L991-L992` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L651) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L991-L992)

```diff
-             has: bb => "angularSpeed" in bb,
-             get: bb => bb.angularSpeed,
+             has: PP => "wheelYMoveScene" in PP,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L994` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L653) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L994)

```diff
-               bb.angularSpeed = Lb
+               PP.wheelYMoveScene = JP
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L998` → after: `L657-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L657-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L657-L669) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L998)

```diff
-         }, Bb, hb), Sb && Object.defineProperty(bb, Symbol.metadata, {
+         }, null, yP), (0, AP.j)(PP, null, jP, {
+           kind: "setter",
+           name: "wheelZMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "wheelZMoveScene" in PP,
+             set: (PP, JP) => {
+               PP.wheelZMoveScene = JP
+             }
+           },
+           metadata: sP
+         }, null, yP), sP && Object.defineProperty(PP, Symbol.metadata, {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1006-L1008` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L677) · [Before (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1006-L1008)

```diff
-     Nb.b.ArcRotateCameraKeyboardMoveInput = Jb;
-     var eb = Qb(41349),
-       Kb = Qb(44391);
+     GP.c.FreeCameraMouseWheelInput = xP;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1011-L1013` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L680) · [Before (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1011-L1013)

```diff
-       let Lb, Qb, Hb, fb = [],
-         mb = [],
-         Fb = [],
+       let JP, RP, SP = [],
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1019-L1024` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L686-L687) · [Before (L1019-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1019-L1024)

```diff
-           this.wheelPrecision = (0, Yb.l)(this, fb, 3), this.zoomToMouseLocation = ((0, Yb.l)(this, mb), (0, Yb.l)(this, Fb, !1)), this.wheelDeltaPercentage = ((0, Yb.l)(this, Xb), (0, Yb.l)(this, Gb, 0)), this.customComputeDeltaFromMouseWheel = ((0, Yb.l)(this, Tb), null), this. … [truncated]
-         }
-         _computeDeltaFromMouseWheelLegacyEvent(bb, Lb) {
-           let Qb;
-           const Yb = .01 * bb * this.wheelDeltaPercentage * Lb;
-           return Qb = bb > 0 ? Yb / (1 + this.wheelDeltaPercentage) : Yb * (1 + this.wheelDeltaPercentage), Qb
+           let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           this.allowMouse = PP, this.touchAngularSensibility = (0, AP.l)(this, SP, 2e5), this.touchMoveSensibility = ((0, AP.l)(this, GP), (0, AP.l)(this, lP, 250)), this.singleFingerRotate = ((0, AP.l)(this, IP), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1027-L1040` → after: `L690-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L690-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L690-L713) · [Before (L1027-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1027-L1040)

```diff
-           bb = sb.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Lb => {
-             if (Lb.type !== Ab.c.POINTERWHEEL) return;
-             const Qb = Lb.event;
-             let Yb;
-             const Vb = Qb.deltaMode === Kb.b.DOM_DELTA_LINE ? 40 : 1,
-               Hb = -Qb.deltaY * Vb;
-             if (this.customComputeDeltaFromMouseWheel) Yb = this.customComputeDeltaFromMouseWheel(Hb, this, Qb);
-             else if (this.wheelDeltaPercentage) {
-               if (Yb = this._computeDeltaFromMouseWheelLegacyEvent(Hb, this.camera.radius), Yb > 0) {
-                 const bb = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
-                 let Lb = this.camera.radius,
-                   Qb = bb + Yb;
-                 for (let Yb = 0; Yb < 20 && !(Lb <= Qb) && !(Math.abs(Qb * this.camera.inertia) < .001); Yb++) Lb -= Qb, Qb *= this.camera.inertia;
-                 Lb = (0, rb.Clamp)(Lb, 0, Number.MAX_VALUE), Yb = this._computeDeltaFromMouseWheelLegacyEvent(Hb, Lb)
+           PP = wP.e.BackCompatCameraNoPreventDefault(arguments);
+           let JP = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = RP => {
+               const AP = RP.event,
+                 fP = "mouse" === AP.pointerType || this._isSafari && "undefined" === typeof AP.pointerType;
+               if (this.allowMouse || !fP)
+                 if (RP.type === jP.b.POINTERDOWN) {
+                   if (PP || AP.preventDefault(), this._pointerPressed.push(AP.pointerId), 1 !== this._pointerPressed.length) return;
+                   JP = {
+                     x: AP.clientX,
+                     y: AP.clientY
+                   }
+                 } else if (RP.type === jP.b.POINTERUP) {
+                 PP || AP.preventDefault();
+ ... (8 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1042-L1047` → after: `L715-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L715-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L715-L718) · [Before (L1042-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1042-L1047)

```diff
-             } else {
-               const bb = this.camera.movement.input.getEntry("wheel", "zoom");
-               Yb = Hb * (bb?.sensitivity ?? 1 / (40 * this.wheelPrecision))
-             }
-             Yb && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Yb)) : this.camera.movement.zoomAccumulatedPixels += Yb), Qb.preventDefault && (bb || Qb.preventDefault())
-           }, this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._wheel, Ab.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.sYb(0)
+             }), this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._pointerInput, jP.b.POINTERDOWN | jP.b.POINTERUP | jP.b.POINTERMOVE), this._onLostFocus) {
+             const PP = this.camera.Ky().getInputElement();
+             PP && PP.addEventListener("blur", this._onLostFocus)
+           }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1050` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L721-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L721-L727) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1050)

```diff
-           this._observer && (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const PP = this.camera.Ky().getInputElement();
+               PP && PP.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1053-L1058` → after: `L730-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L730-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L730-L746) · [Before (L1053-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1053-L1058)

```diff
-           if (!this.zoomToMouseLocation) return;
-           const bb = this.camera;
-           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(bb.inertialAlphaOffset) + Math.abs(bb.inertialBetaOffset) + Math.abs(bb.inertialRadiusOffset)) {
-             this._updateHitPlane(), bb.target.addInPlace(this._inertialPanning), bb.radius -= this._zoomToMouseRadiusOffset;
-             const Lb = bb.movement.getFrameIndependentDecay(bb.inertia);
-             this._inertialPanning.scaleInPlace(Lb), this._zoomToMouseRadiusOffset *= Lb, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < wb.b && (this._zoomToMouseRadiusOffset = 0)
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const PP = this.camera,
+             JP = PP.movement.input,
+             RP = JP.getEntry("touch", "rotate"),
+             AP = JP.getEntry("touch", "translate"),
+             fP = PP._calculateHandednessMultiplier(),
+             SP = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (RP) {
+             const JP = RP.sensitivity ?? 1 / this.touchAngularSensibility;
+             PP.cameraRotation.y = this._offsetX * fP * JP, SP && (PP.cameraRotation.x = -this._offsetY * fP * JP)
+           }
+           if (!SP && AP) {
+             const JP = PP._computeLocalCameraSpeed(),
+               RP = AP.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
+               fP = sP.m.Cy[0];
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1062` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L750) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1062)

```diff
-           return "ArcRotateCameraMouseWheelInput"
+           return "FreeCameraTouchInput"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1065-L1098` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L753) · [Before (L1065-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1065-L1098)

```diff
-           return "mousewheel"
-         }
-         _updateHitPlane() {
-           const bb = this.camera,
-             Lb = bb.target.subtract(bb.position);
-           this._hitPlane = eb.e.FromPositionAndNormal(bb.target, Lb)
-         }
-         _getPosition() {
-           const bb = this.camera,
-             Lb = bb.N_(),
-             Qb = Lb.createPickingRay(Lb.pointerX, Lb.pointerY, Sb.c.Identity(), bb, !1);
-           0 === bb.targetScreenOffset.x && 0 === bb.targetScreenOffset.y || (this._viewOffset.set(bb.targetScreenOffset.x, bb.targetScreenOffset.y, 0), bb.getViewMatrix().invertToRef(bb._cameraTransformMatrix), this._globalOffset = Sb.l.TransformNormal(this._viewOffset, bb._camer … [truncated]
-           let Yb = 0;
-           return this._hitPlane && (Yb = Qb.intersectsPlane(this._hitPlane) ?? 0), Qb.origin.addInPlace(Qb.direction.scaleInPlace(Yb))
-         }
-         _zoomToMouse(bb) {
- ... (18 more removed lines; see GitHub link above)
+           return "touch"
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1102-L1115` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L757) · [Before (L1102-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1102-L1115)

```diff
-         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
-           kind: "field",
-           name: "wheelPrecision",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "wheelPrecision" in bb,
-             get: bb => bb.wheelPrecision,
-             set: (bb, Lb) => {
-               bb.wheelPrecision = Lb
-             }
-           },
-           metadata: Sb
-         }, fb, mb), (0, Yb.i)(null, null, Qb, {
+         JP = [(0, fP.F)()], RP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1117` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L759) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1117)

```diff
-           name: "zoomToMouseLocation",
+           name: "touchAngularSensibility",
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1121-L1122` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L763-L764) · [Before (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1121-L1122)

```diff
-             has: bb => "zoomToMouseLocation" in bb,
-             get: bb => bb.zoomToMouseLocation,
+             has: PP => "touchAngularSensibility" in PP,
+             get: PP => PP.touchAngularSensibility,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1124` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L766) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1124)

```diff
-               bb.zoomToMouseLocation = Lb
+               PP.touchAngularSensibility = JP
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1128` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L770) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1128)

```diff
-         }, Fb, Xb), (0, Yb.i)(null, null, Hb, {
+         }, SP, GP), (0, AP.j)(null, null, RP, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1130` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L772) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1130)

```diff
-           name: "wheelDeltaPercentage",
+           name: "touchMoveSensibility",
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1134-L1135` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L776-L777) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1134-L1135)

```diff
-             has: bb => "wheelDeltaPercentage" in bb,
-             get: bb => bb.wheelDeltaPercentage,
+             has: PP => "touchMoveSensibility" in PP,
+             get: PP => PP.touchMoveSensibility,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1137` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L779) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1137)

```diff
-               bb.wheelDeltaPercentage = Lb
+               PP.touchMoveSensibility = JP
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1149-L1150` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L791-L792) · [Before (L1149-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1149-L1150)

```diff
-     Nb.b.ArcRotateCameraMouseWheelInput = pb;
-     var Mb, ob, jb = Qb(44066);
+     GP.c.FreeCameraTouchInput = LP;
+     var HP, ZP, nP, DP = RP(44430);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1153` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L795) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1153)

```diff
-         super(bb)
+         super(PP), this._mouseInput = null, this._mouseWheelInput = null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1155` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L797) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1155)

```diff
-       addMouseWheel() {
+       addKeyboard() {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1158-L1159` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L800-L802) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1158-L1159)

```diff
-       addPointers() {
-         return this.add(new Pb), this
+       addMouse() {
+         let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new vP(PP), this.add(this._mouseInput)), this
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1161-L1162` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L804-L805) · [Before (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1161-L1162)

```diff
-       addKeyboard() {
-         return this.add(new Jb), this
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1164-L1180` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L807-L808) · [Before (L1164-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1164-L1180)

```diff
-     }(Mb = Ib.prototype).addVRDeviceOrientation ?? (Mb.addVRDeviceOrientation = (0, jb.e)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (ob = Ib.prototype).addGamepad ?? (ob.addGamepad = (0, jb.e)("ArcRotateCameraInputsManager", "addGamepad"));
-     var Eb = Qb(40674),
-       Ob = Qb(44426),
-       Bb = Qb(44429);
-     class hb extends Ob.c {
-       constructor(bb, Lb, Qb) {
-         super(bb, Lb, Qb), this.input = new Bb.b({
-           pan: (bb, Lb) => {
-             this.panAccumulatedPixels.x += bb, this.panAccumulatedPixels.y += Lb
-           },
-           rotate: (bb, Lb) => {
-             this.rotationAccumulatedPixels.x += bb, this.rotationAccumulatedPixels.y += Lb
-           },
-           zoom: bb => {
-             this.zoomAccumulatedPixels += bb
-           }
- ... (1 more removed lines; see GitHub link above)
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new xP, this.add(this._mouseWheelInput)), this
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1182-L1220` → after: `L810-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L810-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L810-L817) · [Before (L1182-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1182-L1220)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           button: 0,
-           modifiers: {
-             ctrl: !0
-           },
-           interaction: "pan"
-         }, {
-           source: "pointer",
-           button: 0,
-           interaction: "rotate"
-         }, {
-           source: "pointer",
-           button: 2,
-           interaction: "pan"
- ... (23 more removed lines; see GitHub link above)
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       }
+       addTouch() {
+         return this.add(new LP), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1222-L1226` → after: `L819-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L819-L821) · [Before (L1222-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1222-L1226)

```diff
-     }
- 
-     function tb(bb, Lb) {
-       return isNaN(bb) ? Lb : bb
-     }
+     }(HP = TP.prototype).addDeviceOrientation ?? (HP.addDeviceOrientation = (0, DP.j)("FreeCameraInputsManager", "addDeviceOrientation")), (ZP = TP.prototype).addVirtualJoystick ?? (ZP.addVirtualJoystick = (0, DP.j)("FreeCameraInputsManager", "addVirtualJoystick")), (nP = TP.prot … [truncated]
+     var hP = RP(44448),
+       aP = RP(41014);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1229-L1268` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L824) · [Before (L1229-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1229-L1268)

```diff
-         let Lb, Qb, fb, Ab, Fb, Gb, Tb, Nb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Eb, Ob, Bb, Cb, qb, ub, cb, yb, Wb, Db = lb.d,
-           Ub = [],
-           Zb = [],
-           nb = [],
-           vb = [],
-           Rb = [],
-           db = [],
-           bL = [],
-           LL = [],
-           QL = [],
-           YL = [],
-           VL = [],
-           HL = [],
-           SL = [],
-           rL = [],
-           fL = [],
- ... (24 more removed lines; see GitHub link above)
+         let JP, RP, GP, lP, IP = SP.g,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1278-L1294` → after: `L834-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L834-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L834-L836) · [Before (L1278-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1278-L1294)

```diff
-           get target() {
-             return this.MF
-           }
-           set target(bb) {
-             this.setTarget(bb)
-           }
-           get targetHost() {
-             return this._targetHost
-           }
-           set targetHost(bb) {
-             bb && this.setTarget(bb)
-           }
-           getTarget() {
-             return this.target
-           }
-           get position() {
- ... (1 more removed lines; see GitHub link above)
+           get angularSensibility() {
+             const PP = this.inputs.attached.mouse;
+             return PP ? PP.angularSensibility : 0
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1296-L1393` → after: `L838-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L838-L840) · [Before (L1296-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1296-L1393)

```diff
-           set position(bb) {
-             this.setPosition(bb)
-           }
-           set upVector(bb) {
-             this._upToYMatrix || (this._yToUpMatrix = new Sb.c, this._upToYMatrix = new Sb.c, this._upVector = Sb.l.Zero()), bb.normalize(), this._upVector.qD(bb), this.setMatUp()
-           }
-           get upVector() {
-             return this._upVector
-           }
-           setMatUp() {
-             Sb.c.RotationAlignToRef(Sb.l.UpReadOnly, this._upVector, this._yToUpMatrix), Sb.c.RotationAlignToRef(this._upVector, Sb.l.UpReadOnly, this._upToYMatrix)
-           }
-           get inertialAlphaOffset() {
-             if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
-             if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
-             const bb = this.movement.rotationDeltaCurrentFrame.x;
- ... (82 more removed lines; see GitHub link above)
+           set angularSensibility(PP) {
+             const JP = this.inputs.attached.mouse;
+             JP && (JP.angularSensibility = PP)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1427-L1558` → after: `L890-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L890-L892) · [Before (L1427-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1427-L1558)

```diff
-           get wheelPrecision() {
-             const bb = this.inputs.attached.mousewheel;
-             return bb ? bb.wheelPrecision : 0
-           }
-           set wheelPrecision(bb) {
-             const Lb = this.inputs.attached.mousewheel;
-             Lb && (Lb.wheelPrecision = bb)
-           }
-           get zoomToMouseLocation() {
-             const bb = this.inputs.attached.mousewheel;
-             return !!bb && bb.zoomToMouseLocation
-           }
-           set zoomToMouseLocation(bb) {
-             const Lb = this.inputs.attached.mousewheel;
-             Lb && (Lb.zoomToMouseLocation = bb)
-           }
- ... (116 more removed lines; see GitHub link above)
+           get keysRotateLeft() {
+             const PP = this.inputs.attached.keyboard;
+             return PP ? PP.keysRotateLeft : []
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1560-L1561` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L894-L896) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1560-L1561)

```diff
-           stopInterpolation() {
-             this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
+           set keysRotateLeft(PP) {
+             const JP = this.inputs.attached.keyboard;
+             JP && (JP.keysRotateLeft = PP)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1563-L1570` → after: `L898-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L898-L900) · [Before (L1563-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1563-L1570)

```diff
-           interpolateTo() {
-             let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
-               Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
-               Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
-               Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
-               Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
-               Hb = arguments.length > 5 ? arguments[5] : void 0;
-             this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Hb ? this._currentInterpolationFactor = Hb : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolation … [truncated]
+           get keysRotateRight() {
+             const PP = this.inputs.attached.keyboard;
+             return PP ? PP.keysRotateRight : []
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1572-L1573` → after: `L902-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L902-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L902-L904) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1572-L1573)

```diff
-           _isSynchronizedViewMatrix() {
-             return !!super._isSynchronizedViewMatrix() && (this._cache.MF.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset … [truncated]
+           set keysRotateRight(PP) {
+             const JP = this.inputs.attached.keyboard;
+             JP && (JP.keysRotateRight = PP)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1575-L1581` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L906-L908) · [Before (L1575-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1575-L1581)

```diff
-           attachControl(bb, Lb) {
-             let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-               Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
-             const Vb = arguments;
-             Lb = sb.g.BackCompatCameraNoPreventDefault(Vb), this._useCtrlForPanning = Qb, this._panningMouseButton = Yb, "boolean" === typeof Vb[0] && (Vb.length > 1 && (this._useCtrlForPanning = Vb[1]), Vb.length > 2 && (this._panningMouseButton = Vb[2])), this.inputs.attachElem … [truncated]
-               this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
-             }
+           get keysRotateUp() {
+             const PP = this.inputs.attached.keyboard;
+             return PP ? PP.keysRotateUp : []
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1583-L1584` → after: `L910-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L910-L912) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1583-L1584)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this._reset && this._reset()
+           set keysRotateUp(PP) {
+             const JP = this.inputs.attached.keyboard;
+             JP && (JP.keysRotateUp = PP)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1586-L1589` → after: `L914-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L914-L916) · [Before (L1586-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1586-L1589)

```diff
-           _applyRotationAndZoomDelta(bb, Lb, Qb) {
-             const Yb = this.invertRotation ? -1 : 1;
-             let Vb = bb * this._calculateHandednessMultiplier();
-             this.beta < 0 && (Vb *= -1), this.alpha += Vb * Yb, this.beta += Lb * Yb, this.radius -= Qb
+           get keysRotateDown() {
+             const PP = this.inputs.attached.keyboard;
+             return PP ? PP.keysRotateDown : []
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1591-L1608` → after: `L918-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L918-L920) · [Before (L1591-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1591-L1608)

```diff
-           _applyPanDelta(bb, Lb) {
-             const Qb = Sb.h.jG[0].vYb(bb, Lb, Lb);
-             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Qb.multiplyInPlace(this.panningAxis), Sb.l.TransformNormalToRef(Qb, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
-               const bb = this.upVector,
-                 Lb = Sb.l.CrossToRef(this._transformedDirection, bb, this._transformedDirection);
-               Sb.l.CrossToRef(bb, Lb, this._transformedDirection)
-             } else this.panningAxis.y || (this._transformedDirection.y = 0);
-             if (!this._targetHost)
-               if (null !== this.panningDistanceLimit) {
-                 this._transformedDirection.addInPlace(this.MF);
-                 Sb.l.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.MF.qD(this._transformedDirection)
-               } else {
-                 if (this.parent) {
-                   const bb = Sb.h.Matrix[0];
-                   this.parent.getWorldMatrix().getRotationMatrixToRef(bb), bb.transposeToRef(bb), Sb.l.TransformCoordinatesToRef(this._transformedDirection, bb, this._transformedDirection)
-                 }
- ... (2 more removed lines; see GitHub link above)
+           set keysRotateDown(PP) {
+             const JP = this.inputs.attached.keyboard;
+             JP && (JP.keysRotateDown = PP)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1610-L1651` → after: `L922-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L922-L927) · [Before (L1610-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1610-L1651)

```diff
-           _checkInputs() {
-             if (this._collisionTriggered) return;
-             this.inputs.checkInputs();
-             let bb = !1;
-             this.movement.computeCurrentFrameDeltas();
-             const Lb = this.movement.rotationDeltaCurrentFrame,
-               Qb = this.movement.zoomDeltaCurrentFrame,
-               Yb = this.movement.panDeltaCurrentFrame;
-             if (0 === Lb.x && 0 === Lb.y && 0 === Qb && 0 === Yb.x && 0 === Yb.y || (bb = !0, 0 === Lb.x && 0 === Lb.y && 0 === Qb || this._applyRotationAndZoomDelta(Lb.x, Lb.y, Qb), 0 === Yb.x && 0 === Yb.y || this._applyPanDelta(Yb.x, Yb.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
-               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
-               const Lb = this._panningEpsilon;
-               Math.abs(this.inertialPanningX) < Lb && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Lb && (this.inertialPanningY = 0), bb = !0
-             }
-             if (bb) this.stopInterpolation();
-             else if (this._isInterpolating) {
-               let bb = !1;
- ... (26 more removed lines; see GitHub link above)
+           constructor(PP, JP, RP) {
+             var fP;
+             super(PP, JP, RP, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), fP = this, this.ellipsoid = (0, AP.l)(this, gP, new sP.s(.5, 1, .5)), this.ellipsoidOffset = ((0, AP.l)(this, jP), (0, AP.l)(this, vP, new sP.s(0, 0, 0))), this.checkCollisions = (( … [truncated]
+               let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+               fP._newPosition.Wk(JP), fP._newPosition.subtractToRef(fP._oldPosition, fP._diffPosition), fP._diffPosition.length() > hP.d.CollisionsEpsilon && (fP.position.addToRef(fP._diffPosition, fP._deferredPositionUpdate), fP._deferOnly ? fP._deferredUpdated = !0 : fP.positio … [truncated]
+             }, this.inputs = new TP(this), this.inputs.addKeyboard().addMouse()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1653-L1654` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L929-L930) · [Before (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1653-L1654)

```diff
-           _checkLimits() {
-             null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === thi … [truncated]
+           attachControl(PP, JP) {
+             JP = wP.e.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(JP)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1656-L1665` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L932-L933) · [Before (L1656-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1656-L1665)

```diff
-           rebuildAnglesAndRadius() {
-             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Sb.l.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
-             const bb = this.alpha;
-             var Lb, Qb;
-             this.alpha = function(bb) {
-               let Lb = Math.PI / 2;
-               return 0 === bb.x && 0 === bb.z || (Lb = Math.acos(bb.x / Math.sqrt(Math.pow(bb.x, 2) + Math.pow(bb.z, 2)))), bb.z < 0 && (Lb = 2 * Math.PI - Lb), Lb
-             }(this._computationVector), this.beta = (Lb = this._computationVector.y, Qb = this.radius, Math.acos(Lb / Qb));
-             const Yb = Math.round((bb - this.alpha) / (2 * Math.PI));
-             this.alpha += 2 * Yb * Math.PI, this._checkLimits()
+           detachControl() {
+             this.inputs.detachElement(), this.cameraDirection = new sP.s(0, 0, 0), this.cameraRotation = new sP.o(0, 0)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1667-L1668` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L935-L936) · [Before (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1667-L1668)

```diff
-           setPosition(bb) {
-             this._position.equals(bb) || (this._position.qD(bb), this.rebuildAnglesAndRadius())
+           get collisionMask() {
+             return this._collisionMask
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1670-L1681` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L938-L939) · [Before (L1670-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1670-L1681)

```diff
-           setTarget(bb) {
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-               Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-             if (Yb = this.overrideCloneAlphaBetaRadius ?? Yb, bb.computeWorldMatrix) Lb && bb.W9 ? this._targetBoundingCenter = bb.W9().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, bb.computeWorldMatrix(), this._targetHost = bb, this.MF = this._getTargetPo … [truncated]
-             else {
-               const Lb = bb,
-                 Yb = this._getTargetPosition();
-               if (Yb && !Qb && Yb.equals(Lb)) return;
-               this._targetHost = null, this.MF = Lb, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
-             }
-             Yb || this.rebuildAnglesAndRadius()
+           set collisionMask(PP) {
+             this._collisionMask = isNaN(PP) ? -1 : PP
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1683-L1698` → after: `L941-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L941-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L941-L947) · [Before (L1683-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1683-L1698)

```diff
-           _getViewMatrix() {
-             const bb = Math.cos(this.alpha),
-               Lb = Math.sin(this.alpha),
-               Qb = Math.cos(this.beta);
-             let Yb = Math.sin(this.beta);
-             0 === Yb && (Yb = 1e-4), 0 === this.radius && (this.radius = 1e-4);
-             const Vb = this._getTargetPosition();
-             if (this._computationVector.vYb(this.radius * bb * Yb, this.radius * Qb, this.radius * Lb * Yb), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Sb.l.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
-               const bb = this.N_().collisionCoordinator;
-               this._collider || (this._collider = bb.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, bb.getNewPosition(this._position, this._collisionVelocit … [truncated]
-             } else {
-               this._position.qD(this._newPosition);
-               let bb = this.upVector;
-               this.allowUpsideDown && Yb < 0 && (bb = bb.dT()), this._computeViewMatrix(this._position, Vb, bb), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
-             }
-             return this._currentTarget.qD(Vb), this._viewMatrix
+           _collideWithWorld(PP) {
+             let JP;
+             JP = this.parent ? sP.s.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, JP.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
+             const RP = this.YM().collisionCoordinator;
+             this._collider || (this._collider = RP.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
+             let AP = PP;
+             this.applyGravity && (AP = PP.add(this.YM().gravity)), RP.getNewPosition(this._oldPosition, AP, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1700-L1714` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L949-L950) · [Before (L1700-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1700-L1714)

```diff
-           zoomOn(bb) {
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             bb = bb || this.N_().meshes;
-             const Qb = mb.b.MinMax(bb);
-             let Yb = this._calculateLowerRadiusFromModelBoundingSphere(Qb.min, Qb.max);
-             if (Yb = Math.max(Math.min(Yb, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Yb * this.zoomOnFactor, this.mode === ab.d.ORTHOGRAPHIC_CAMERA) {
-               const bb = this.N_().MG().getAspectRatio(this),
-                 Lb = Yb * this.zoomOnFactor / 2;
-               this.orthoLeft = -Lb * bb, this.orthoRight = Lb * bb, this.orthoBottom = -Lb, this.orthoTop = Lb
-             }
-             this.focusOn({
-               min: Qb.min,
-               max: Qb.max,
-               distance: Yb
-             }, Lb)
+           _checkInputs() {
+             this._localDirection || (this._localDirection = sP.s.Zero(), this._transformedDirection = sP.s.Zero()), this.inputs.checkInputs(), super._checkInputs()
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1716-L1724` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L952-L953) · [Before (L1716-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1716-L1724)

```diff
-           focusOn(bb) {
-             let Lb, Qb, Yb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (void 0 === bb.min) {
-               const Yb = bb || this.N_().meshes;
-               Lb = mb.b.MinMax(Yb), Qb = Sb.l.Distance(Lb.min, Lb.max)
-             } else {
-               Lb = bb, Qb = bb.distance
-             }
-             this.MF = mb.b.Center(Lb), Yb || (this.maxZ = 2 * Qb)
+           set needMoveForGravity(PP) {
+             this._needMoveForGravity = PP
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1726-L1740` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L955-L956) · [Before (L1726-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1726-L1740)

```diff
-           createRigCamera(Lb, Qb) {
-             let Yb = 0;
-             switch (this.cameraRigMode) {
-               case ab.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case ab.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case ab.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
-               case ab.d.RIG_MODE_VR:
-                 Yb = this._cameraRigParams.stereoHalfAngle * (0 === Qb ? 1 : -1);
-                 break;
-               case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-                 Yb = this._cameraRigParams.stereoHalfAngle * (0 === Qb ? -1 : 1)
-             }
-             const Vb = new bb(Lb, this.alpha + Yb, this.beta, this.radius, this.MF, this.N_());
-             return Vb._cameraRigParams = {}, Vb.isRigCamera = !0, Vb.rigParent = this, Vb.upVector = this.upVector, Vb.mode = this.mode, Vb.orthoLeft = this.orthoLeft, Vb.orthoRight = this.orthoRight, Vb.orthoBottom = this.orthoBottom, Vb.orthoTop = this.orthoTop, Vb
+           get needMoveForGravity() {
+             return this._needMoveForGravity
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1742-L1756` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L958-L959) · [Before (L1742-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1742-L1756)

```diff
-           _updateRigCameras() {
-             const bb = this._rigCameras[0],
-               Lb = this._rigCameras[1];
-             switch (bb.beta = Lb.beta = this.beta, this.cameraRigMode) {
-               case ab.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case ab.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case ab.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
-               case ab.d.RIG_MODE_VR:
-                 bb.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Lb.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
-                 break;
-               case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-                 bb.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Lb.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
-             }
-             super._updateRigCameras()
+           _decideIfNeedsToMove() {
+             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1758-L1767` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L961-L962) · [Before (L1758-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1758-L1767)

```diff
-           _calculateLowerRadiusFromModelBoundingSphere(bb, Lb) {
-             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             const Yb = Sb.l.Distance(bb, Lb),
-               Vb = this.N_().MG().getAspectRatio(this),
-               Hb = Math.tan(this.fov / 2),
-               rb = Hb * Vb,
-               fb = .5 * Yb * Qb,
-               mb = fb * Math.sqrt(1 + 1 / (rb * rb)),
-               Ab = fb * Math.sqrt(1 + 1 / (Hb * Hb));
-             return Math.max(mb, Ab)
+           _updatePosition() {
+             this.checkCollisions && this.YM().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1773` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L968) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1773)

```diff
-             return "ArcRotateCamera"
+             return "FreeCamera"
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1777-L2100` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L972) · [Before (L1777-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L1777-L2100)

```diff
-           Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], fb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.A)("target")], Gb = [(0, Vb.s)("targetHost")], Tb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.E)()], Pb = [(0, Vb.E)()], gb = [(0, Vb.E)()], Jb = [(0,  … [truncated]
-             kind: "getter",
-             name: "inertialAlphaOffset",
-             static: !1,
-             private: !1,
-             access: {
-               has: bb => "inertialAlphaOffset" in bb,
-               get: bb => bb.inertialAlphaOffset
-             },
-             metadata: Hb
-           }, null, Ub), (0, Yb.i)(bb, null, Nb, {
-             kind: "getter",
-             name: "inertialBetaOffset",
-             static: !1,
-             private: !1,
-             access: {
- ... (308 more removed lines; see GitHub link above)
+           JP = [(0, fP.D)()], RP = [(0, fP.D)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2102` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L974) · [Before (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2102)

```diff
-             name: "useInputToRestoreState",
+             name: "ellipsoid",
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2106-L2107` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L978-L979) · [Before (L2106-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2106-L2107)

```diff
-               has: bb => "useInputToRestoreState" in bb,
-               get: bb => bb.useInputToRestoreState,
+               has: PP => "ellipsoid" in PP,
+               get: PP => PP.ellipsoid,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2109` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L981) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2109)

```diff
-                 bb.useInputToRestoreState = Lb
+                 PP.ellipsoid = JP
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2113` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L985) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2113)

```diff
-           }, hL, tL), (0, Yb.i)(null, null, Wb, {
+           }, gP, jP), (0, AP.j)(null, null, RP, {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2115` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L987) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2115)

```diff
-             name: "restoreStateInterpolationFactor",
+             name: "ellipsoidOffset",
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2119-L2120` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L991-L992) · [Before (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2119-L2120)

```diff
-               has: bb => "restoreStateInterpolationFactor" in bb,
-               get: bb => bb.restoreStateInterpolationFactor,
+               has: PP => "ellipsoidOffset" in PP,
+               get: PP => PP.ellipsoidOffset,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2122` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L994) · [Before (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2122)

```diff
-                 bb.restoreStateInterpolationFactor = Lb
+                 PP.ellipsoidOffset = JP
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2126-L2198` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L998) · [Before (L2126-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2126-L2198)

```diff
-           }, CL, qL), Hb && Object.defineProperty(bb, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Hb
-           })
-         })(), bb
-       })(),
-       qb = !1;
-     qb || (qb = !0, fb.d.AddNodeConstructor("ArcRotateCamera", ((bb, Lb) => () => new Cb(bb, 0, 0, 1, Sb.l.Zero(), Lb))), (0, Eb.e)("BABYLON.ArcRotateCamera", Cb))
-   },
-   44442: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Yb.b
-     });
-     var Yb = Qb(44444);
- ... (57 more removed lines; see GitHub link above)
+           }, vP, yP), (0, AP.j)(null, null, GP, {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2200` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1000) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2200)

```diff
-             name: "groundColor",
+             name: "checkCollisions",
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2204-L2205` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1004-L1005) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2204-L2205)

```diff
-               has: bb => "groundColor" in bb,
-               get: bb => bb.groundColor,
+               has: PP => "checkCollisions" in PP,
+               get: PP => PP.checkCollisions,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2207` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1007) · [Before (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2207)

```diff
-                 bb.groundColor = Lb
+                 PP.checkCollisions = JP
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2211` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1011) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2211)

```diff
-           }, mb, Ab), (0, Yb.i)(null, null, Qb, {
+           }, zP, pP), (0, AP.j)(null, null, lP, {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2213` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1013) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2213)

```diff
-             name: "direction",
+             name: "applyGravity",
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2217-L2218` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1017-L1018) · [Before (L2217-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2217-L2218)

```diff
-               has: bb => "direction" in bb,
-               get: bb => bb.direction,
+               has: PP => "applyGravity" in PP,
+               get: PP => PP.applyGravity,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2220` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1020) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2220)

```diff
-                 bb.direction = Lb
+                 PP.applyGravity = JP
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L2233-L2236` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/328.js#L1033) · [Before (L2233-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/328.js#L2233-L2236)

```diff
- 
-     function wb() {
-       Fb || (Fb = !0, fb.d.AddNodeConstructor("Light_Type_3", ((bb, Lb) => () => new Ab(bb, Hb.l.Zero(), Lb))), (0, mb.e)("BABYLON.HemisphericLight", Ab))
-     }
+     iP || (iP = !0, (0, aP.f)("BABYLON.FreeCamera", YP))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L4)

```diff
-   44592: (bb, Lb, Qb) => {
+   44813: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L6)

```diff
-       c: () => Vb
+       d: () => jP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L26` → after: `L8-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L8-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L43) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L26)

```diff
-     var Yb = Qb(44191);
- 
-     function Vb(bb) {
-       return class extends bb {
-         constructor() {
-           super(...arguments);
-           const bb = new.target;
-           if (!bb[Symbol.metadata]) {
-             const Lb = Object.getPrototypeOf(bb)?.[Symbol.metadata];
-             bb[Symbol.metadata] = Lb ? Object.create(Lb) : {}
-           }
-           const Lb = (0, Yb.e)(bb[Symbol.metadata]);
-           Lb._imageProcessingConfiguration || (Lb._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(41088),
+       GP = RP(44769),
+       lP = RP(44672),
+       wP = RP(41014),
+       IP = RP(44748),
+       gP = RP(44574);
+     let jP = (() => {
+       var PP, JP;
+       let RP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP = GP.e,
+         aP = [],
+         YP = [],
+         iP = [],
+         WP = [],
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L28-L29` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L45-L46) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L28-L29)

```diff
-         set imageProcessingConfiguration(bb) {
-           this._attachImageProcessingConfiguration(bb), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
+         set range(PP) {
+           this._range = PP, this._inverseSquaredRange = 1 / (this.range * this.range)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L31-L34` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L48-L49) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L31-L34)

```diff
-         _attachImageProcessingConfiguration(bb) {
-           bb !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !bb && this.N_ ? this._imageProcessingConfiguration = this.N … [truncated]
-             this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
-           }))))
+         get intensityMode() {
+           return this._intensityMode
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L36-L37` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L51-L52) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L36-L37)

```diff
-         get cameraColorCurvesEnabled() {
-           return this.imageProcessingConfiguration.colorCurvesEnabled
+         set intensityMode(PP) {
+           this._intensityMode = PP, this._computePhotometricScale()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L39-L40` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L54-L55) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L39-L40)

```diff
-         set cameraColorCurvesEnabled(bb) {
-           this.imageProcessingConfiguration.colorCurvesEnabled = bb
+         get radius() {
+           return this._radius
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L42-L43` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L57-L58) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L42-L43)

```diff
-         get cameraColorGradingEnabled() {
-           return this.imageProcessingConfiguration.colorGradingEnabled
+         set radius(PP) {
+           this._radius = PP, this._computePhotometricScale()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L45-L46` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L60-L61) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L45-L46)

```diff
-         set cameraColorGradingEnabled(bb) {
-           this.imageProcessingConfiguration.colorGradingEnabled = bb
+         get renderPriority() {
+           return (0, AP.d)(this, JP, "f")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L48-L49` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L63-L64) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L48-L49)

```diff
-         get cameraToneMappingEnabled() {
-           return this._imageProcessingConfiguration.toneMappingEnabled
+         set renderPriority(PP) {
+           (0, AP.g)(this, JP, PP, "f")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L51-L52` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L66-L67) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L51-L52)

```diff
-         set cameraToneMappingEnabled(bb) {
-           this._imageProcessingConfiguration.toneMappingEnabled = bb
+         get shadowEnabled() {
+           return this._shadowEnabled
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L54-L55` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L69-L70) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L54-L55)

```diff
-         get cameraExposure() {
-           return this._imageProcessingConfiguration.exposure
+         set shadowEnabled(PP) {
+           this._shadowEnabled !== PP && (this._shadowEnabled = PP, this._markMeshesAsLightDirty())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L57-L58` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L72-L73) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L57-L58)

```diff
-         set cameraExposure(bb) {
-           this._imageProcessingConfiguration.exposure = bb
+         get includedOnlyMeshes() {
+           return this._includedOnlyMeshes
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L60-L61` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L75-L76) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L60-L61)

```diff
-         get cameraContrast() {
-           return this._imageProcessingConfiguration.contrast
+         set includedOnlyMeshes(PP) {
+           this._includedOnlyMeshes = PP, this._hookArrayForIncludedOnly(PP)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L63-L64` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L78-L79) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L63-L64)

```diff
-         set cameraContrast(bb) {
-           this._imageProcessingConfiguration.contrast = bb
+         get excludedMeshes() {
+           return this._excludedMeshes
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L66-L67` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L81-L82) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L66-L67)

```diff
-         get cameraColorGradingTexture() {
-           return this._imageProcessingConfiguration.colorGradingTexture
+         set excludedMeshes(PP) {
+           this._excludedMeshes = PP, this._hookArrayForExcluded(PP)
```
