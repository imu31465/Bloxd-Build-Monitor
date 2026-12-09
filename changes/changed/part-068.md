# Changed — Bundle Modifications Report (Part 068 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `68 / 133` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 34. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L212-L213` → after: `L353-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L353-L362) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L212-L213)

```diff
-     function gP(PP) {
-       return (0, sP.t)(PP)
+     function Gt(tt, pt, ht) {
+       const Rt = new FormData;
+       let At = pt.byteLength + bt;
+       for (const [bt, Ut] of Object.entries(tt.fields)) Rt.append(bt, Ut), At += (0, Lt.i)(bt) + (0, Lt.i)(Ut);
+       return Rt.append("file", new Blob([pt], {
+         type: ht
+       })), {
+         form: Rt,
+         byteLength: At
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L216-L219` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L365-L366) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L216-L219)

```diff
-     function jP(PP, JP, RP, AP, fP, SP, GP, lP) {
-       (0, sP.m)(PP, JP, RP, AP, fP, SP, GP, ((PP, JP) => {
-         for (let RP = 0; RP < AP; RP++) lP(PP[RP], JP + RP)
-       }))
+     function et(tt, pt, ht) {
+       return new At.d(`Segment ${tt} failed with ${pt}${null===ht?"":` (${ht})`}`, pt, ht)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L222-L223` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L369-L370) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L222-L223)

```diff
-     function vP(PP, JP, RP, AP, fP, SP, GP, lP) {
-       return (0, sP.q)(PP, JP, RP, AP, fP, SP, GP, lP)
+     function kt(tt) {
+       if (tt < 200 || tt > 299) throw et("POST", tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L228-L229` → after: `L373-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L373-L385) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L228-L229)

```diff
-     function zP() {
-       yP || (yP = !0, lP.DeduceStride = wP, lP.GetDataType = IP, lP.GetTypeByteLength = gP, lP.ForEach = jP, lP.GetFloatData = vP)
+     function mt(tt, pt) {
+       if ((tt < 200 || tt > 299) && (!pt || 412 !== tt)) throw et("PUT", tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function Tt(tt) {
+       var pt, ht;
+       if (tt.ok) return null;
+       let Lt;
+       try {
+         Lt = await tt.text()
+       } catch (Rt) {
+         return console.warn("Session replay couldn't read storage's error answer", Rt), null
+       }
+       return null !== (pt = null === (ht = /<Code>([^<]+)<\/Code>/.exec(Lt)) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L237-L238` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L388-L391) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L237-L238)

```diff
-       get underlyingResource() {
-         return null
+       constructor(tt) {
+         var pt;
+         let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = tt, this.deadline = void 0, this.relay = void 0, this.deadline = ht.deadline, this.relay = null !== (pt = ht.relay) && void 0 !== pt ? pt : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L240-L241` → after: `L393-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L393-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L393-L454) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L240-L241)

```diff
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = AP._Counter++
+       requestPutUrl(tt) {
+         return this.presign(tt)
+       }
+       requestPostTargets(tt) {
+         return this.presign(tt)
+       }
+       async presign(tt) {
+         const pt = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(tt),
+           signal: this.signal(6e4)
+         });
+         if (!pt.ok) throw new At.d(`Segment presign failed with ${pt.status}`, pt.status);
+ ... (46 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L253-L278` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L458-L461) · [Before (L253-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L253-L278)

```diff
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || JP && !this.pickedMesh.isVerticesDataPresent(fP.k.NormalKind)) return null;
-         let RP, sP = this.pickedMesh.SGP();
-         0 === sP?.length && (sP = null);
-         const SP = AP.m.Cy[0],
-           GP = AP.m.Cy[1],
-           lP = AP.m.Cy[2];
-         if (JP) {
-           const PP = this.pickedMesh.getVerticesData(fP.k.NormalKind);
-           let JP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId], SP) : SP.nAP(PP[3 * this.faceId * 3], PP[3 * this.faceId * 3 + 1], PP[3 * this.faceId * 3 + 2]),
-             wP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId + 1], GP) : GP.nAP(PP[3 * (3 * this.faceId + 1)], PP[3 * (3 * this.faceId + 1) + 1], PP[3 * (3 * this.faceId + 1) + 2]),
- ... (10 more removed lines; see GitHub link above)
+       async requestPutUrl(tt) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L280-L294` → after: `L463-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L463-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L463-L472) · [Before (L280-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L280-L294)

```diff
-         const wP = (PP, JP) => {
-           if (-1 !== this.thinInstanceIndex) {
-             const RP = PP._thinInstanceDataStorage.matrixData,
-               fP = this.thinInstanceIndex << 4;
-             if (RP && RP.length > fP) {
-               const PP = AP.m.Matrix[0];
-               AP.d.FromArrayToRef(RP, fP, PP), AP.s.TransformNormalToRef(JP, PP, JP)
-             }
-           }
-           let RP = PP.getWorldMatrix();
-           PP.nonUniformScaling && (AP.m.Matrix[0].Wk(RP), RP = AP.m.Matrix[0], RP.setTranslationFromFloats(0, 0, 0), RP.invert(), RP.transposeToRef(AP.m.Matrix[1]), RP = AP.m.Matrix[1]), AP.s.TransformNormalToRef(JP, RP, JP)
-         };
-         if (PP && wP(this.pickedMesh, RP), this.ray) {
-           const JP = AP.m.Cy[0].Wk(RP);
-           PP || wP(this.pickedMesh, JP), AP.s.Dot(JP, this.ray.direction) > 0 && RP.negateInPlace()
+       }
+       async requestPostTargets(tt) {
+         return {
+           targets: Array.from({
+             length: tt.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L298-L308` → after: `L475-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L475-L479) · [Before (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L298-L308)

```diff
-       getTextureCoordinates() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fP.k.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(PP)) return null;
-         const JP = this.pickedMesh.SGP();
-         if (!JP) return null;
-         const RP = this.pickedMesh.getVerticesData(PP);
-         if (!RP) return null;
-         let sP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId]),
-           SP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId + 1]),
-           GP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId + 2]);
-         return sP = sP.scale(this.bu), SP = SP.scale(this.bv), GP = GP.scale(1 - this.bu - this.bv), new AP.o(sP.x + SP.x + GP.x, sP.y + SP.y + GP.y)
+       put() {
+         return Promise.resolve()
+       }
+       post() {
+         return Promise.resolve()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L312` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L483) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L312)

```diff
-   44523: (PP, JP, RP) => {
+   44265: (tt, pt, ht) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L316-L317` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L487-L488) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L316-L317)

```diff
-     var AP = RP(44395);
-     let fP = !1;
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L320-L327` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L491) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L320-L327)

```diff
-       fP || (fP = !0, AP.ThinEngine.prototype.updateDynamicIndexBuffer = function(PP, JP) {
-         let RP;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(PP), RP = PP.is32Bits ? JP instanceof Uint32Array ? JP : new Uint32Array(JP) : JP instanceof Uint16Array ? JP : new Uint16Array(JP), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, RP, … [truncated]
-       }, AP.ThinEngine.prototype.updateDynamicVertexBuffer = function(PP, JP, RP, AP) {
-         this.bindArrayBuffer(PP), void 0 === RP && (RP = 0);
-         const fP = JP.byteLength || JP.length;
-         void 0 === AP || AP >= fP && 0 === RP ? JP instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, new Float32Array(JP)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, JP) : JP instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, new Floa … [truncated]
-       })
+       return Rt()('(()=>{var tt={12:(tt,pt,ht)=>{function Lt(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Rt(tt){return tt instanceof Uint8Array&&(!Lt()||!Buffer.isBuffer(tt))}function At(tt){return tt  … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L339-L349` → after: `L495-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L495-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L495-L513) · [Before (L339-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L339-L349)

```diff
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           JP = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = JP, !PP && (PP = JP.createTexture(), !PP)) throw new Error("Unable to create webGL texture");
-         this.set(PP)
-       }
-       setUsage() {}
-       set(PP) {
-         this._webGLTexture = PP
-       }
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = tt, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(tt) {
+         return new Promise(((pt, ht) => {
+           var Lt;
+           const Rt = null !== (Lt = this.worker) && void 0 !== Lt ? Lt : this.start();
+           if (null === Rt) return void ht(this.failure);
+           const At = this.nextId++;
+           this.waiting.set(At, {
+             resolve: pt,
+             reject: ht
+           });
+           const bt = {
+             id: At,
+             text: tt
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L351-L352` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L515-L516) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L351-L352)

```diff
-       addMSAARenderBuffer(PP) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(PP)
+       forgetWaiting() {
+         this.waiting.clear(), this.stopWatchdog()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L354-L358` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L518-L519) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L354-L358)

```diff
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const PP of this._MSAARenderBuffers) this._context.deleteRenderbuffer(PP);
-           this._MSAARenderBuffers = null
-         }
+       close() {
+         this.fail(new Error("page recording packer closed"))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L360-L362` → after: `L521-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L521-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L521-L564) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L360-L362)

```diff
-       getMSAARenderBuffer() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[PP] ?? null
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new At
+         } catch (tt) {
+           return this.broke(`didn't start: ${String(tt)}`), null
+         }
+         return this.worker.onmessage = tt => {
+           const {
+             id: pt,
+             bytes: ht,
+             inflatedBytes: Lt
+           } = tt.data, Rt = this.waiting.get(pt);
+           this.waiting.delete(pt), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Rt || void 0 === Rt || Rt.resolve({
+             bytes: ht,
+             inflatedBytes: Lt
+ ... (28 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L364-L365` → after: `L566-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L566-L578) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L364-L365)

```diff
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+     }
+   },
+   44247: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt
+     });
+     var Lt = ht(44250);
+ 
+     function Rt(tt) {
+       const pt = (new TextEncoder).encode(tt);
+       return {
+         bytes: (0, Lt.d)(pt),
+         inflatedBytes: pt.byteLength
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L369` → after: `L582-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L582-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L582-L595) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L369)

```diff
-   44448: (PP, JP, RP) => {
+   44270: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At
+     });
+     const Lt = 20;
+     let Rt = Date.now() - performance.now();
+ 
+     function At() {
+       const tt = performance.now(),
+         pt = Date.now();
+       return Math.abs(pt - (tt + Rt)) > Lt && (Rt = pt - tt), tt + Rt
+     }
+   },
+   44279: (tt, pt, ht) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L373-L439` → after: `L599-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L599-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L599-L611) · [Before (L373-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L373-L439)

```diff
-     var AP = RP(40997),
-       fP = RP(44397),
-       sP = RP(40988),
-       SP = RP(42702),
-       GP = RP(40984),
-       lP = RP(44455);
-     class wP {
-       constructor() {
-         let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, PP && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
- ... (51 more removed lines; see GitHub link above)
+     var Lt = ht(44286),
+       Rt = ht(44293),
+       At = ht(1429);
+ 
+     function bt() {
+       return {
+         segmentUploadUrl: `${At.clientSideServerUrls.indexUrl}${Lt.o}`,
+         manifestUrl: `${At.clientSideServerUrls.indexUrl}${Lt.k}`,
+         timeline: {
+           url: `${At.clientSideServerUrls.indexUrl}${Rt.m}`,
+           maxEvents: Rt.h,
+           maxBodyBytes: Rt.d
+         }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L442-L529` → after: `L614-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L614-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L614-L625) · [Before (L442-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L442-L529)

```diff
-     class IP {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(PP) {
-         this._func !== PP && (this._func = PP, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(PP) {
-         this._backFunc !== PP && (this._backFunc = PP, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+   },
+   44301: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Rt,
+       e: () => bt,
+       i: () => At
+     });
+     var Lt = ht(2052);
+     const Rt = 32768;
+ 
+     function At(tt) {
+       return (new TextEncoder).encode(tt).byteLength
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L531` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L627) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L531)

```diff
-     class gP {
+     const bt = new class {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L533` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L629) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L533)

```diff
-         this.reset()
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L535-L557` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L631-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L631-L648) · [Before (L535-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L535-L557)

```diff
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = gP.ALWAYS, this.opStencilFail = gP.KEEP, this.opDepthFail = gP.KEEP, this.opStencilDepthPass = gP.REPLACE, this.backFunc = gP.ALWAYS, this.backOpStencilFail = gP.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(PP) {
-         this.func = PP
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
-       set stencilBackFunc(PP) {
-         this.backFunc = PP
-       }
-       get stencilFuncRef() {
- ... (7 more removed lines; see GitHub link above)
+       async fetch(tt, pt, ht, Rt, At) {
+         if (this.inFlightBytes + ht > 49152) return await fetch(tt, pt);
+         this.inFlightBytes += ht, this.countLabel(Rt, 1), null === At || void 0 === At || At(!0);
+         const bt = () => {
+           this.inFlightBytes -= ht, this.countLabel(Rt, -1)
+         };
+         let Ut;
+         try {
+           Ut = await fetch(tt, {
+             ...pt,
+             keepalive: !0
+           })
+         } catch (et) {
+           var Gt;
+           if (bt(), null !== (Gt = pt.signal) && void 0 !== Gt && Gt.aborted || (0, Lt.c)()) throw et;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", et), null === At || void 0 === At || At(!1), await fetch(tt, pt)
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L559-L560` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L650-L652) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L559-L560)

```diff
-       set stencilFuncMask(PP) {
-         this.funcMask = PP
+       isInFlight(tt) {
+         var pt;
+         return (null !== (pt = this.inFlightLabels.get(tt)) && void 0 !== pt ? pt : 0) > 0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L562-L563` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L654-L658) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L562-L563)

```diff
-       get stencilOpStencilFail() {
-         return this.opStencilFail
+       sendBeacon(tt, pt) {
+         const ht = At(pt);
+         return !(this.inFlightBytes + ht > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([pt], {
+           type: "text/plain"
+         })), ht)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L565-L566` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L660-L661) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L565-L566)

```diff
-       set stencilOpStencilFail(PP) {
-         this.opStencilFail = PP
+       sendUploadBeacon(tt, pt, ht) {
+         return !(this.inFlightBytes + ht > 40960) && this.beaconSent(navigator.sendBeacon(tt, pt), ht)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L568-L569` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L663-L665) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L568-L569)

```diff
-       get stencilOpDepthFail() {
-         return this.opDepthFail
+       countLabel(tt, pt) {
+         var ht;
+         void 0 !== tt && this.inFlightLabels.set(tt, (null !== (ht = this.inFlightLabels.get(tt)) && void 0 !== ht ? ht : 0) + pt)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L571-L572` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L667-L670) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L571-L572)

```diff
-       set stencilOpDepthFail(PP) {
-         this.opDepthFail = PP
+       beaconSent(tt, pt) {
+         return tt && (this.inFlightBytes += pt, setTimeout((() => {
+           this.inFlightBytes -= pt
+         }), 1e4)), tt
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L574-L608` → after: `L672-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L672-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L672-L698) · [Before (L574-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L574-L608)

```diff
-       get stencilOpStencilDepthPass() {
-         return this.opStencilDepthPass
-       }
-       set stencilOpStencilDepthPass(PP) {
-         this.opStencilDepthPass = PP
-       }
-       get stencilBackOpStencilFail() {
-         return this.backOpStencilFail
-       }
-       set stencilBackOpStencilFail(PP) {
-         this.backOpStencilFail = PP
-       }
-       get stencilBackOpDepthFail() {
-         return this.backOpDepthFail
-       }
-       set stencilBackOpDepthFail(PP) {
- ... (19 more removed lines; see GitHub link above)
+     }
+   },
+   44310: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+     });
+     var Lt = ht(44301),
+       Rt = ht(1434);
+     const At = 6e4;
+     async function bt(tt, pt) {
+       const ht = JSON.stringify(pt);
+       try {
+         const pt = await Lt.e.fetch(tt, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+ ... (11 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L611-L616` → after: `L701-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L701-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L701-L710) · [Before (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L611-L616)

```diff
-     gP.ALWAYS = 519, gP.KEEP = 7680, gP.REPLACE = 7681;
-     var jP = RP(44464),
-       vP = RP(44430),
-       yP = RP(44389),
-       zP = RP(44414),
-       pP = RP(44422);
+   },
+   44314: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Ut,
+       e: () => Gt
+     });
+     var Lt = ht(44301);
+     const Rt = 16384,
+       At = 100,
+       bt = (0, Lt.i)(',"domSegments":[]');
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L619-L631` → after: `L713-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L713-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L713-L745) · [Before (L619-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L619-L631)

```diff
-       if (JP) {
-         const {
-           requestAnimationFrame: RP
-         } = JP;
-         if ("function" === typeof RP) return RP(PP)
-       }
-       if ((0, zP.i)()) {
-         const {
-           requestAnimationFrame: RP
-         } = JP || window;
-         if ("function" === typeof RP) return RP(PP)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(PP);
-       return setTimeout(PP, 16)
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt;
+       const {
+         domSegments: Ut,
+         ...Gt
+       } = tt.manifest, et = () => ({
+         ...tt,
+         manifest: {
+           ...Gt,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), kt = (0, Lt.i)(JSON.stringify(et())), mt = [];
+       let Tt = {
+           request: et(),
+ ... (17 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L633-L944` → after: `L747-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L747-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L747-L771) · [Before (L633-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L633-L944)

```diff
-     class LP {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(PP) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (296 more removed lines; see GitHub link above)
+ 
+     function Gt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt;
+       return Ut(tt, function(tt) {
+         var pt;
+         return [...tt.creatorGrants.map((tt => ({
+           list: "creatorGrants",
+           value: tt
+         }))), ...tt.manifest.games.map((tt => ({
+           list: "games",
+           value: tt
+         }))), ...tt.manifest.videoSegments.map((tt => ({
+           list: "videoSegments",
+           value: tt
+         }))), ...tt.manifest.telemetrySegments.map((tt => ({
+           list: "telemetrySegments",
+ ... (9 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L946-L1149` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L773) · [Before (L946-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L946-L1149)

```diff
-       }
-       _rebuildBuffers() {
-         for (const PP of this._uniformBuffers) PP._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, zP.f)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
-       }
- ... (188 more removed lines; see GitHub link above)
+       }))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1153` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L776) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1153)

```diff
-   44399: (PP, JP, RP) => {
+   44325: (tt, pt, ht) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1155` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L778) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1155)

```diff
-       c: () => AP
+       d: () => Lt
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1157-L1165` → after: `L780-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L780-L783) · [Before (L1157-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1157-L1165)

```diff
-     class AP {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
+     class Lt extends Error {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(tt), this.status = pt, this.storageCode = ht
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1170` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L787) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1170)

```diff
-   44419: (PP, JP, RP) => {
+   44293: (tt, pt, ht) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1172-L1175` → after: `L789-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L789-L791) · [Before (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1172-L1175)

```diff
-       b: () => jP,
-       c: () => HP,
-       e: () => yP,
-       i: () => vP,
+       d: () => Rt,
+       h: () => At,
+       j: () => bt,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1177-L1182` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L793) · [Before (L1177-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1177-L1182)

```diff
-       l: () => LP,
-       m: () => gP,
-       p: () => wP,
-       q: () => IP,
-       u: () => lP,
-       y: () => GP
+       m: () => Lt
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1184-L1372` → after: `L795-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L795-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L795-L812) · [Before (L1184-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1184-L1372)

```diff
-     class AP {
-       constructor() {
-         this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
-       }
-       get isAsync() {
-         return this.isParallelCompiled
-       }
-       get isReady() {
-         return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
-       }
-       _handlesSpectorRebuildCallback(PP) {
-         PP && this.program && PP(this.program)
-       }
-       setEngine(PP) {
-         this.engine = PP
-       }
- ... (173 more removed lines; see GitHub link above)
+     const Lt = "/index/replay/timeline",
+       Rt = 102400,
+       At = 100,
+       bt = 64,
+       Ut = 32768
+   },
+   44286: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Ut,
+       h: () => Gt,
+       k: () => Rt,
+       n: () => At,
+       o: () => Lt,
+       s: () => bt
+     });
+     const Lt = "/index/replay/segment-upload-url",
+ ... (2 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1375-L1383` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L815-L817) · [Before (L1375-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L1375-L1383)

```diff
-       let JP = sP.get(PP);
-       if (!JP) {
-         if (!PP) return SP;
-         JP = {
-           _webGLVersion: PP.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: PP,
-           parallelShaderCompile: PP.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, sP.set(PP, JP)
+       return {
+         count: Math.ceil(tt.segmentDurationMs / tt.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * tt.bitrate / 8 * (tt.partDurationMs / 1e3)) + 32768
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L9692` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L820-L821) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L9692)

```diff
-     "function" === typeof SuppressedError && SuppressedError
+     const Ut = 24576,
+       Gt = (Math.ceil(Ut / 3), 432e5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L2)

```diff
- export const ids = [323, 715];
+ export const ids = [323];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   44399: (PP, JP, RP) => {
+   44371: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L6)

```diff
-       c: () => AP
+       b: () => ie,
+       f: () => HO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L8-L10` → after: `L9-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L9-L1922) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L8-L10)

```diff
-     class AP {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
+     const Lt = "0.9.4",
+       Rt = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Lt
+       };
+     var At = Rt;
+     const bt = "$early_access_features",
+       Ut = "$active_feature_flags",
+       Gt = "$feature_flag_details",
+       et = "$feature_flag_errors",
+       kt = "$feature_flag_evaluated_at",
+       mt = "$feature_flag_request_id",
+       Tt = "$minimal_flag_called_events",
+       Ot = "$enabled_feature_flags",
+ ... (1898 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L12-L13` → after: `L1924-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1924-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L1924-L2211) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
+     };
+ 
+     function Xb() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function sb(tt, pt, ht, Lt) {
+       const Rt = Math.min(Math.max(0, pt - 1), 6),
+         At = tt * Math.pow(2, Rt);
+       return Math.round((void 0 === Lt ? At : Math.min(At, Math.max(Lt, tt))) * ht)
+     }
+     var db = class {
+       constructor(tt, pt, ht, Lt, Rt) {
+         let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           bt = arguments.length > 6 ? arguments[6] : void 0;
+         var Ut;
+ ... (272 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L15-L16` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L2213-L2214) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L19-L23` → after: `L2426-L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2426-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L2426-L2469) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L19-L23)

```diff
-     AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
-   },
-   68242: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       postprocessVertexShader: () => SP
+     const cb = ["herokuapp.com", "vercel.app", "netlify.app"];
+ 
+     function zb(tt) {
+       const pt = null == tt ? void 0 : tt.hostname;
+       if (!Ch(pt)) return !1;
+       const ht = pt.split(".").slice(-2).join(".");
+       for (const Lt of cb)
+         if (ht === Lt) return !1;
+       return !0
+     }
+ 
+     function ab(tt, pt, ht, Lt) {
+       const {
+         capture: Rt = !1,
+         passive: At = !0
+       } = null != Lt ? Lt : {};
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L25-L28` → after: `L2471-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2471-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L2471-L2624) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L25-L28)

```diff
-     var AP = RP(44399);
-     const fP = "postprocessVertexShader",
-       sP = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     var Jb = class tt {
+         constructor(tt) {
+           if (this.bytes = tt, 16 !== tt.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(pt, ht, Lt, Rt) {
+           if (!Number.isInteger(pt) || !Number.isInteger(ht) || !Number.isInteger(Lt) || !Number.isInteger(Rt) || 0 > pt || 0 > ht || 0 > Lt || 0 > Rt || pt > 0xffffffffffff || ht > 4095 || Lt > 1073741823 || Rt > 4294967295) throw new RangeError("invalid field value");
+           const At = new Uint8Array(16);
+           return At[0] = pt / Math.pow(2, 40), At[1] = pt / Math.pow(2, 32), At[2] = pt / Math.pow(2, 24), At[3] = pt / Math.pow(2, 16), At[4] = pt / 256, At[5] = pt, At[6] = 112 | ht >>> 8, At[7] = ht, At[8] = 128 | Lt >>> 24, At[9] = Lt >>> 16, At[10] = Lt >>> 8, At[11] = Lt, A … [truncated]
+         }
+         toString() {
+           let tt = "";
+           for (let pt = 0; this.bytes.length > pt; pt++) tt = tt + (this.bytes[pt] >>> 4).toString(16) + (15 & this.bytes[pt]).toString(16), 3 !== pt && 5 !== pt && 7 !== pt && 9 !== pt || (tt += "-");
+           if (36 !== tt.length) throw new Error("Invalid UUIDv7 was generated");
+           return tt
+         }
+         clone() {
+ ... (138 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L30-L31` → after: `L2626-L2847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2626-L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/323.js#L2626-L2847) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/323.js#L30-L31)

```diff
-       name: fP,
-       shader: sP
+         _is_supported() {
+           if (!lh(kU)) return kU;
+           let tt = !0;
+           if (Mh(Sp)) tt = !1;
+           else try {
+             const pt = "__mplssupport__";
+             mU._set(pt, "xyz"), '"xyz"' !== mU._get(pt) && (tt = !1), mU._remove(pt)
+           } catch (Rt) {
+             tt = !1
+           }
+           return tt || nb.error("localStorage unsupported; falling back to cookie store"), kU = tt, tt
+         },
+         _error(tt) {
+           nb.error("localStorage error: " + tt)
+         },
+         _get(tt) {
+ ... (206 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L12)

```diff
-   44616: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => jP,
-       i: () => gP,
-       m: () => lP,
-       p: () => vP,
-       q: () => wP,
-       t: () => GP,
-       u: () => IP
+   44650: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       playDocsSound: () => Gt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L14-L46` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L12) · [Before (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L14-L46)

```diff
-     var AP = RP(42702),
-       fP = RP(44618);
- 
-     function sP(PP, JP, RP, AP) {
-       switch (JP) {
-         case 5120: {
-           let JP = PP.getInt8(RP);
-           return AP && (JP = Math.max(JP / 127, -1)), JP
-         }
-         case 5121: {
-           let JP = PP.getUint8(RP);
-           return AP && (JP /= 255), JP
-         }
-         case 5122: {
-           let JP = PP.getInt16(RP, !0);
-           return AP && (JP = Math.max(JP / 32767, -1)), JP
- ... (17 more removed lines; see GitHub link above)
+     var Lt = ht(7199),
+       Rt = ht(40308),
+       At = ht(1429),
+       bt = ht(40312);
+     const Ut = new Map;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L49-L752` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L15-L32) · [Before (L49-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L49-L752)

```diff
-       switch (JP) {
-         case 5120:
-           AP && (sP = Math.round(127 * sP)), PP.setInt8(RP, sP);
-           break;
-         case 5121:
-           AP && (sP = Math.round(255 * sP)), PP.setUint8(RP, sP);
-           break;
-         case 5122:
-           AP && (sP = Math.round(32767 * sP)), PP.setInt16(RP, sP, !0);
-           break;
-         case 5123:
-           AP && (sP = Math.round(65535 * sP)), PP.setUint16(RP, sP, !0);
-           break;
-         case 5131:
-           PP.setUint16(RP, (0, fP.i)(sP), !0);
-           break;
- ... (688 more removed lines; see GitHub link above)
+       let kt, mt = 0;
+       if (pt) kt = new Lt.Howl({
+         src: [`${At.clientSideServerUrls.staticUrl}/sounds/music/${tt}.mp3`],
+         html5: !0,
+         volume: ht
+       });
+       else {
+         const pt = (0, Rt.s)(tt);
+         mt = pt.ms / 1e3, kt = Ut.get(tt), kt || (kt = new Lt.Howl({
+           src: [...pt.src],
+           volume: 1
+         }), Ut.set(tt, kt))
+       }
+       const Tt = pt ? kt.play() : kt.play(bt.e);
+       kt.volume(ht, Tt), Gt > 0 && kt.seek(Gt, Tt);
+       const Ot = () => {
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L754-L770` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L34-L36) · [Before (L754-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L754-L770)

```diff
-       return AP.__isSideEffectStub = !0, AP
-     }
- 
-     function wP(PP) {
-       return !!PP && !PP.__isSideEffectStub
-     }
- 
-     function IP(PP, JP) {
-       return {
-         get() {},
-         set(PP) {
-           Object.defineProperty(this, JP, {
-             value: PP,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
- ... (1 more removed lines; see GitHub link above)
+       let rt = !1;
+       const ft = tt => {
+           rt || (rt = !0, kt.off("play", Kt, Tt), kt.off("end", it, Tt), kt.off("loaderror", ot), kt.off("playerror", qt, Tt), pt && kt.unload(), et.onEnd(tt))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L772-L1177` → after: `L38-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L38-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L38-L48) · [Before (L772-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L772-L1177)

```diff
-         configurable: !0,
-         enumerable: !0
-       }
-     }
-   },
-   44414: (PP, JP, RP) => {
-     function AP() {
-       return "undefined" !== typeof window
-     }
- 
-     function fP() {
-       return "undefined" !== typeof navigator
-     }
- 
-     function sP() {
-       return "undefined" !== typeof document
- ... (390 more removed lines; see GitHub link above)
+         Kt = () => {
+           et.onPlay(Ot())
+         },
+         it = () => {
+           ft(!1)
+         },
+         qt = (pt, ht) => {
+           console.error(`Could not play docs sound ${tt}`, ht), ft(!0)
+         },
+         ot = (ht, Lt) => {
+           pt || Ut.get(tt) !== kt || (Ut.delete(tt), kt.unload()), qt(ht, Lt)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1179-L1207` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L50-L52) · [Before (L1179-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L1179-L1207)

```diff
-         return {
-           match: !0,
-           type: JP[0].replace("data:", "").replace(";base64,", "")
-         }
-       };
- 
-     function OP(PP) {
-       return (0, lP.b)(PP.split(",")[1])
-     }
-     const rP = PP => (0, lP.f)(PP.split(",")[1]);
-     let XP;
-     const oP = (PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) => {
-       XP = {
-         DecodeBase64UrlToBinary: PP,
-         DecodeBase64UrlToString: JP,
-         DefaultRetryStrategy: RP.DefaultRetryStrategy,
- ... (13 more removed lines; see GitHub link above)
+       return kt.on("play", Kt, Tt), kt.once("end", it, Tt), kt.once("loaderror", ot), kt.once("playerror", qt, Tt), {
+         pause: () => {
+           kt.pause(Tt)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1209-L1214` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L54-L55) · [Before (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L1209-L1214)

```diff
-         set: function(PP) {
-           RP.DefaultRetryStrategy = PP
-         }
-       }), Object.defineProperty(XP, "BaseUrl", {
-         get: function() {
-           return RP.BaseUrl
+         resume: () => {
+           kt.play(Tt)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1216-L1221` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L57-L60) · [Before (L1216-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L1216-L1221)

```diff
-         set: function(PP) {
-           RP.BaseUrl = PP
-         }
-       }), Object.defineProperty(XP, "PreprocessUrl", {
-         get: function() {
-           return RP.PreprocessUrl
+         seek: tt => {
+           const pt = Ot(),
+             ht = Math.max(tt, 0);
+           kt.seek(pt > 0 ? Math.min(ht, pt) : ht, Tt)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1223-L1228` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L62-L64) · [Before (L1223-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L1223-L1228)

```diff
-         set: function(PP) {
-           RP.PreprocessUrl = PP
-         }
-       }), Object.defineProperty(XP, "CorsBehavior", {
-         get: function() {
-           return RP.CorsBehavior
+         EY: () => {
+           const tt = kt.seek(Tt);
+           return "number" === typeof tt ? Math.max(0, tt) : 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1230-L1416` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/324.js#L66-L71) · [Before (L1230-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/324.js#L1230-L1416)

```diff
-         set: function(PP) {
-           RP.CorsBehavior = PP
-         }
-       })
-     };
-     let NP = !1;
- 
-     function cP() {
-       NP || (NP = !0, oP(OP, rP, HP, WP, iP, hP, DP, TP, aP, ZP), IP.e.loadFile = hP, IP.e.loadImage = DP, gP.l.loadFile = hP)
-     }
-   },
-   44618: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => GP,
-       f: () => sP,
-       i: () => SP
- ... (171 more removed lines; see GitHub link above)
+         getDuration: Ot,
+         setVolume: tt => {
+           kt.volume(tt, Tt)
+         },
+         stop: () => {
+           rt || (kt.stop(Tt), ft(!1))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   44654: (PP, JP, RP) => {
+   45044: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L6` → after: `L6-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6-L644) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L6)

```diff
-       d: () => sP
+       c: () => Kt,
+       g: () => ot
+     });
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(44943),
+       bt = ht(41258),
+       Ut = ht(41225),
+       Gt = ht(45047),
+       et = ht(42964),
+       kt = ht(41278),
+       mt = ht(44716),
+       Tt = ht(42300),
+       Ot = ht(41955),
+       rt = ht(44798),
+       ft = ht(44854);
+ ... (623 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L9` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L646) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L9)

```diff
-     var AP = RP(42702),
-       fP = RP(41014);
+     var Lt = ht(41225);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L11-L22` → after: `L648-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L648-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L648-L696) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L11-L22)

```diff
-       static Instantiate(PP) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[PP]) return this.RegisteredExternalClasses[PP];
-         const JP = (0, fP.c)(PP);
-         if (JP) return JP;
-         AP.e.Warn(PP + " not found, you may have missed an import.");
-         const RP = PP.split(".");
-         let sP = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let AP = 0, fP = RP.length; AP < fP; AP++) sP = sP[RP[AP]];
-         return "function" !== typeof sP ? null : sP
-       }
-     }
-     sP.RegisteredExternalClasses = {}
+       constructor(tt, pt, ht) {
+         this._cameraPosition = pt, this._behavior = ht, this.activeInput = !1, this.speed = 1, this.Vtt = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const tt = this._scene.Vr().getDeltaTime(),
+           pt = this._getEffectiveDeltaMs(tt);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.Eht(0), this.rotationDeltaCurrentFrame.Eht(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.MLt(this._calculateCurrentVelocity(this._p … [truncated]
+       }
+       resetRotationVelocity() {
+         this._rotationVelocity.Eht(0), this.rotationAccumulatedPixels.Eht(0)
+       }
+       resetPanVelocity() {
+         this._panVelocity.Eht(0), this.panAccumulatedPixels.Eht(0)
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L24` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L698) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L24)

```diff
-   44455: (PP, JP, RP) => {
+   45063: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L30-L31` → after: `L703-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L703-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L703-L4730) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L30-L31)

```diff
-       static get Now() {
-         return (0, AP.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+       constructor(tt, pt) {
+         this.inputMap = [], this.handlers = tt, this._createDefaultEntries = pt, this.resetInputMap()
+       }
+       resolveInteraction(tt, pt) {
+         for (const ht of this.inputMap)
+           if (ht.source === tt && this._entryMatches(ht, pt)) return ht;
+         return null
+       }
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(tt, pt, ht) {
+         const Lt = this.inputMap;
+         for (let Rt = 0; Rt < Lt.length; Rt++) {
+           const At = Lt[Rt];
+           if (At.source === tt && At.interaction === pt && this._entryConditionsMatch(At, ht)) return At
+ ... (4012 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L33-L106` → after: `L4732-L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4732-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4732-L4736) · [Before (L33-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L33-L106)

```diff
-     }
-   },
-   44483: (PP, JP, RP) => {
-     function AP(PP) {
-       let JP = 1;
-       do {
-         JP *= 2
-       } while (JP < PP);
-       return JP === PP
-     }
- 
-     function fP(PP, JP, RP) {
-       return PP * (1 - RP) + JP * RP
-     }
- 
-     function sP(PP) {
- ... (58 more removed lines; see GitHub link above)
+       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(tt) {
+         this._instanceDataStorage.previousManualUpdate = tt
+       }
+       get forceWorldMatrixInstancedBufferUpdate() {
+         return this._instanceDataStorage.forceMatrixUpdates
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L108-L109` → after: `L4738-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4738-L4739) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L108-L109)

```diff
-       static set BaseUrl(PP) {
-         jP.g.BaseUrl = PP
+       set forceWorldMatrixInstancedBufferUpdate(tt) {
+         this._instanceDataStorage.forceMatrixUpdates = tt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L111-L112` → after: `L4741-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4741-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4741-L4807) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L111-L112)

```diff
-       static get CleanUrl() {
-         return jP.g.CleanUrl
+       _copySource(tt, pt) {
+         let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const Rt = this.bJ();
+         if (tt._geometry && tt._geometry.applyToMesh(this), It.b.DeepCopy(tt, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Vkt", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+           const pt = tt._ranges;
+           for (const tt in pt) Object.prototype.hasOwnProperty.call(pt, tt) && pt[tt] && this.createAnimationRange(tt, pt[tt].from, pt[tt].to)
+         }
+         if (tt.metadata && tt.metadata.clone ? this.metadata = tt.metadata.clone() : this.metadata = tt.metadata, this._internalMetadata = tt._internalMetadata, this.meshBlendingTag = tt.meshBlendingTag, Qt.d && Qt.d.HasTags(tt) && Qt.d.AddTagsTo(this, Qt.d.GetTags(tt, !0)), this … [truncated]
+           const Rt = tt.getDescendants(!0);
+           for (let tt = 0; tt < Rt.length; tt++) {
+             const At = Rt[tt];
+             At._isMesh ? (Et.parent = this, Et.doNotCloneChildren = pt, Et.clonePhysicsImpostor = ht, Et.cloneThinInstances = Lt, At.clone(this.name + "." + At.name, Et)) : At.clone && At.clone(this.name + "." + At.name, this)
+           }
+         }
+         if (tt.morphTargetManager && (this.morphTargetManager = tt.morphTargetManager), (0, Zt.c)(Rt.getPhysicsEngine)) {
+ ... (51 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L114-L115` → after: `L4809-L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4809-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4809-L4810) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L114-L115)

```diff
-       static set CleanUrl(PP) {
-         jP.g.CleanUrl = PP
+       get _isMesh() {
+         return !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L117-L118` → after: `L4812-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4812-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4812-L4822) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L117-L118)

```diff
-       static IsAbsoluteUrl(PP) {
-         return 0 === PP.indexOf("//") || -1 !== PP.indexOf("://") && (-1 !== PP.indexOf(".") && (-1 !== PP.indexOf("/") && (!(PP.indexOf(":") > PP.indexOf("/")) && (PP.indexOf("://") < PP.indexOf(".") || (0 === PP.indexOf("data:") || 0 === PP.indexOf("blob:"))))))
+       toString(tt) {
+         let pt = super.toString(tt);
+         if (pt += ", n vertices: " + this.getTotalVertices(), pt += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
+           for (let ht = 0; ht < this.animations.length; ht++) pt += ", animation[0]: " + this.animations[ht].toString(tt);
+         if (tt)
+           if (this._geometry) {
+             const tt = this.UUt(),
+               ht = this.getVerticesData(jt.l.PositionKind);
+             ht && tt && (pt += ", flat shading: " + (ht.length / 3 === tt.length ? "YES" : "NO"))
+           } else pt += ", flat shading: UNKNOWN";
+         return pt
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L120-L121` → after: `L4824-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4824-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4824-L4826) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L120-L121)

```diff
-       static set ScriptBaseUrl(PP) {
-         jP.g.ScriptBaseUrl = PP
+       _unBindEffect() {
+         super._unBindEffect();
+         for (const tt of this.instances) tt._unBindEffect()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L123-L124` → after: `L4828-L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4828-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4828-L4829) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L123-L124)

```diff
-       static get ScriptBaseUrl() {
-         return jP.g.ScriptBaseUrl
+       get hasLODLevels() {
+         return this._internalMeshDataInfo._LODLevels.length > 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L126-L127` → after: `L4831-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4831-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4831-L4832) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L126-L127)

```diff
-       static set CDNBaseUrl(PP) {
-         AP.ScriptBaseUrl = PP, AP.AssetBaseUrl = PP
+       getLODLevels() {
+         return this._internalMeshDataInfo._LODLevels
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L129-L130` → after: `L4834-L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4834-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4834-L4836) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L129-L130)

```diff
-       static set ScriptPreprocessUrl(PP) {
-         jP.g.ScriptPreprocessUrl = PP
+       _sortLODLevels() {
+         const tt = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
+         this._internalMeshDataInfo._LODLevels.sort(((pt, ht) => pt.distanceOrScreenCoverage < ht.distanceOrScreenCoverage ? tt : pt.distanceOrScreenCoverage > ht.distanceOrScreenCoverage ? -tt : 0))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L132-L133` → after: `L4838-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4838-L4841) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L132-L133)

```diff
-       static get ScriptPreprocessUrl() {
-         return jP.g.ScriptPreprocessUrl
+       addLODLevel(tt, pt) {
+         if (pt && pt._masterMesh) return nt.c.Warn("You cannot use a mesh as LOD level twice"), this;
+         const ht = new Nt(tt, pt);
+         return this._internalMeshDataInfo._LODLevels.push(ht), pt && (pt._masterMesh = this), this._sortLODLevels(), this
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L135-L136` → after: `L4843-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4843-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4843-L4849) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L135-L136)

```diff
-       static get DefaultRetryStrategy() {
-         return jP.g.DefaultRetryStrategy
+       getLODLevelAtDistance(tt) {
+         const pt = this._internalMeshDataInfo;
+         for (let ht = 0; ht < pt._LODLevels.length; ht++) {
+           const Lt = pt._LODLevels[ht];
+           if (Lt.distanceOrScreenCoverage === tt) return Lt.mesh
+         }
+         return null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L138-L139` → after: `L4851-L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4851-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4851-L4854) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L138-L139)

```diff
-       static set DefaultRetryStrategy(PP) {
-         jP.g.DefaultRetryStrategy = PP
+       removeLODLevel(tt) {
+         const pt = this._internalMeshDataInfo;
+         for (let ht = 0; ht < pt._LODLevels.length; ht++) pt._LODLevels[ht].mesh === tt && (pt._LODLevels.splice(ht, 1), tt && (tt._masterMesh = null));
+         return this._sortLODLevels(), this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L141-L142` → after: `L4856-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4856-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4856-L4880) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L141-L142)

```diff
-       static get CorsBehavior() {
-         return jP.g.CorsBehavior
+       getLOD(tt, pt) {
+         const ht = this._internalMeshDataInfo;
+         if (!ht._LODLevels || 0 === ht._LODLevels.length) return this;
+         const Lt = pt || this.I6().Dkt,
+           Rt = tt.mode === Bt.c.ORTHOGRAPHIC_CAMERA ? tt.minZ : Lt.centerWorld.subtract(tt.globalPosition).length();
+         let At = Rt,
+           bt = 1;
+         if (ht._useLODScreenCoverage) {
+           const pt = tt.screenArea;
+           let ht = Lt.radiusWorld * tt.minZ / Rt;
+           ht = ht * ht * Math.PI, At = ht / pt, bt = -1
+         }
+         if (bt * ht._LODLevels[ht._LODLevels.length - 1].distanceOrScreenCoverage > bt * At) return this.onLODLevelSelection && this.onLODLevelSelection(At, this, this), this;
+         for (let Ut = 0; Ut < ht._LODLevels.length; Ut++) {
+           const tt = ht._LODLevels[Ut];
+           if (bt * tt.distanceOrScreenCoverage < bt * At) {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L144-L145` → after: `L4882-L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4882-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4882-L4883) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L144-L145)

```diff
-       static set CorsBehavior(PP) {
-         jP.g.CorsBehavior = PP
+       get geometry() {
+         return this._geometry
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L147-L148` → after: `L4885-L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4885-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4885-L4886) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L147-L148)

```diff
-       static get UseFallbackTexture() {
-         return gP.b.UseFallbackTexture
+       getTotalVertices() {
+         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L150-L151` → after: `L4888-L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4888-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4888-L4891) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L150-L151)

```diff
-       static set UseFallbackTexture(PP) {
-         gP.b.UseFallbackTexture = PP
+       getVerticesData(tt, pt, ht, Lt) {
+         if (!this._geometry) return null;
+         let Rt = Lt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]?.getFloatData(this.instances.length + 1, ht || pt && 1 !== this._geometry.meshes.length);
+         return Rt || (Rt = this._geometry.getVerticesData(tt, pt, ht)), Rt
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L153-L154` → after: `L4893-L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4893-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4893-L4894) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L153-L154)

```diff
-       static get RegisteredExternalClasses() {
-         return yP.d.RegisteredExternalClasses
+       copyVerticesData(tt, pt) {
+         this._geometry && this._geometry.copyVerticesData(tt, pt)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L156-L157` → after: `L4896-L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4896-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4896-L4897) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L156-L157)

```diff
-       static set RegisteredExternalClasses(PP) {
-         yP.d.RegisteredExternalClasses = PP
+       getVertexBuffer(tt, pt) {
+         return this._geometry ? (pt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]) ?? this._geometry.getVertexBuffer(tt) : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L159-L160` → after: `L4899-L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4899-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4899-L4900) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L159-L160)

```diff
-       static get fallbackTexture() {
-         return gP.b.FallbackTexture
+       isVerticesDataPresent(tt, pt) {
+         return this._geometry ? !pt && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[tt] || this._geometry.isVerticesDataPresent(tt) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L162-L163` → after: `L4902-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4902-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4902-L4908) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L162-L163)

```diff
-       static set fallbackTexture(PP) {
-         gP.b.FallbackTexture = PP
+       isVertexBufferUpdatable(tt, pt) {
+         if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt);
+         if (!pt) {
+           const pt = this._userInstancedBuffersStorage?.vertexBuffers[tt];
+           if (pt) return pt.isUpdatable()
+         }
+         return this._geometry.isVertexBufferUpdatable(tt)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L165-L167` → after: `L4910-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4910-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4910-L4920) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L165-L167)

```diff
-       static FetchToRef(PP, JP, RP, AP, fP, sP) {
-         const SP = 4 * ((Math.abs(PP) * RP % RP | 0) + (Math.abs(JP) * AP % AP | 0) * RP);
-         sP.r = fP[SP] / 255, sP.g = fP[SP + 1] / 255, sP.b = fP[SP + 2] / 255, sP.a = fP[SP + 3] / 255
+       getVerticesDataKinds(tt) {
+         if (!this._geometry) {
+           const tt = [];
+           if (this._delayInfo)
+             for (const pt of this._delayInfo) tt.push(pt);
+           return tt
+         }
+         const pt = this._geometry.getVerticesDataKinds();
+         if (!tt && this._userInstancedBuffersStorage)
+           for (const ht in this._userInstancedBuffersStorage.vertexBuffers) - 1 === pt.indexOf(ht) && pt.push(ht);
+         return pt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L169-L170` → after: `L4922-L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4922-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4922-L4923) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L169-L170)

```diff
-       static Mix(PP, JP, RP) {
-         return 0
+       getTotalIndices() {
+         return this._geometry ? this._geometry.getTotalIndices() : 0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L172-L173` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4925-L4926) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L172-L173)

```diff
-       static Instantiate(PP) {
-         return yP.d.Instantiate(PP)
+       UUt(tt, pt) {
+         return this._geometry ? this._geometry.UUt(tt, pt) : []
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L175-L176` → after: `L4928-L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4928-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4928-L4929) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L175-L176)

```diff
-       static SetImmediate(PP) {
-         vP.b.SetImmediate(PP)
+       get isBlocked() {
+         return null !== this._masterMesh && void 0 !== this._masterMesh
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L178` → after: `L4931-L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4931-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4931-L4971) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L178)

```diff
-       static IsExponentOfTwo(PP) {
+       isReady() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (2 === this.delayLoadState) return !1;
+         if (!super.isReady(tt)) return !1;
+         if (!this.FX || 0 === this.FX.length) return !0;
+         if (!tt) return !0;
+         const ht = this.Vr(),
+           Lt = this.bJ(),
+           Rt = pt || ht.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
+         this.computeWorldMatrix();
+         const At = this.material || Lt.defaultMaterial;
+         if (At)
+           if (At._storeEffectOnSubMeshes)
+             for (const Ut of this.FX) {
+               const tt = Ut.Jr();
+ ... (25 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L181-L182` → after: `L4974-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4974-L4975) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L181-L182)

```diff
-       static FloatRound(PP) {
-         return Math.fround(PP)
+       get areNormalsFrozen() {
+         return this._internalMeshDataInfo._areNormalsFrozen
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L184-L186` → after: `L4977-L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4977-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4977-L4978) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L184-L186)

```diff
-       static GetFilename(PP) {
-         const JP = PP.lastIndexOf("/");
-         return JP < 0 ? PP : PP.substring(JP + 1)
+       tf() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L188-L191` → after: `L4980-L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4980-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4980-L4990) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L188-L191)

```diff
-       static GetFolderPath(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const RP = PP.lastIndexOf("/");
-         return RP < 0 ? JP ? PP : "" : PP.substring(0, RP + 1)
+       unfreezeNormals() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
+       }
+       set overridenInstanceCount(tt) {
+         this._instanceDataStorage.overridenInstanceCount = tt
+       }
+       _getInstanceDataStorage() {
+         if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
+         const tt = this._instanceDataStorage.engine.currentRenderPassId;
+         let pt = this._instanceDataStorage.renderPasses[tt];
+         return pt || (pt = new xt, this._instanceDataStorage.renderPasses[tt] = pt), pt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L193-L194` → after: `L4992-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4992-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4992-L4995) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L193-L194)

```diff
-       static ToDegrees(PP) {
-         return 180 * PP / Math.PI
+       _preActivate() {
+         const tt = this._internalMeshDataInfo,
+           pt = this.bJ().getRenderId();
+         return tt._preActivateId === pt || (tt._preActivateId = pt, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L196-L197` → after: `L4997-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L4997-L4999) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L196-L197)

```diff
-       static ToRadians(PP) {
-         return PP * Math.PI / 180
+       _preActivateForIntermediateRendering(tt) {
+         const pt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return pt.visibleInstances && (pt.visibleInstances.intermediateDefaultRenderId = tt), this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L199-L203` → after: `L5001-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5001-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5001-L5007) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L199-L203)

```diff
-       static SmoothAngleChange(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const AP = this.ToRadians(PP),
-           fP = this.ToRadians(JP);
-         return this.ToDegrees(Math.atan2((1 - RP) * Math.sin(fP) + RP * Math.sin(AP), (1 - RP) * Math.cos(fP) + RP * Math.cos(AP)))
+       _registerInstanceForRenderId(tt, pt) {
+         const ht = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return ht.visibleInstances || (ht.visibleInstances = {
+           defaultRenderId: pt,
+           selfDefaultRenderId: this._renderId,
+           intermediateDefaultRenderId: -1
+         }), ht.visibleInstances[pt] || (void 0 === ht.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete ht.visibleInstances[ht.previousRenderId], ht.previousRenderId = pt, ht.visibleInstances[pt] = new Arra … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L205-L206` → after: `L5009-L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5009-L5010) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L205-L206)

```diff
-       static MakeArray(PP, JP) {
-         return !0 === JP || void 0 !== PP && null != PP ? Array.isArray(PP) ? PP : [PP] : null
+       _afterComputeWorldMatrix() {
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.Sr || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L208-L209` → after: `L5012-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5012-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5012-L5048) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L208-L209)

```diff
-       static GetPointerPrefix(PP) {
-         return (0, sP.i)() && !window.PointerEvent ? "mouse" : "pointer"
+       _postActivate() {
+         this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
+       }
+       refreshBoundingInfo() {
+         let tt, pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.hasBoundingInfo && this.I6().isLocked) return this;
+         tt = "object" === typeof pt ? pt : {
+           applySkeleton: pt,
+           applyMorph: ht
+         };
+         const Lt = this.geometry ? this.geometry.boundingBias : null;
+         return this._refreshBoundingInfo(this._getData(tt, null, jt.l.PositionKind), Lt), this
+       }
+       _createGlobalSubMesh(tt) {
+         const pt = this.getTotalVertices();
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L211-L212` → after: `L5050-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5050-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5050-L5058) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L211-L212)

```diff
-       static SetCorsBehavior(PP, JP) {
-         (0, jP.C)(PP, JP)
+       subdivide(tt) {
+         if (tt < 1) return;
+         const pt = this.getTotalIndices();
+         let ht = pt / tt | 0,
+           Lt = 0;
+         for (; ht % 3 !== 0;) ht++;
+         this.releaseSubMeshes();
+         for (let Rt = 0; Rt < tt && !(Lt >= pt); Rt++) dt.d.CreateFromIndices(0, Lt, Lt + ht >= pt ? pt - Lt : ht, this, void 0, !1), Lt += ht;
+         this.refreshBoundingInfo(), this.synchronizeInstances()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L214-L215` → after: `L5060-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5060-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5060-L5070) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(PP, JP) {
-         JP.referrerPolicy = PP
+       setVerticesData(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Lt = arguments.length > 3 ? arguments[3] : void 0;
+         if (this._geometry) this._geometry.setVerticesData(tt, pt, ht, Lt);
+         else {
+           const Lt = new lt.b;
+           Lt.set(pt, tt);
+           const Rt = this.bJ();
+           new Xt.c(Xt.c.RandomId(), Rt, Lt, ht, this)
+         }
+         return this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L217-L218` → after: `L5072-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5072-L5073) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return jP.g.PreprocessUrl
+       removeVerticesData(tt) {
+         this._geometry && this._geometry.removeVerticesData(tt)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L220-L221` → after: `L5075-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5075-L5078) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L220-L221)

```diff
-       static set PreprocessUrl(PP) {
-         jP.g.PreprocessUrl = PP
+       markVerticesDataAsUpdatable(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const ht = this.getVertexBuffer(tt);
+         ht && ht.isUpdatable() !== pt && this.setVerticesData(tt, this.getVerticesData(tt), pt)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L223-L224` → after: `L5080-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5080-L5083) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L223-L224)

```diff
-       static LoadImage(PP, JP, RP, AP, fP, sP) {
-         return (0, jP.q)(PP, JP, RP, AP, fP, sP)
+       setVerticesBuffer(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         return this._geometry || (this._geometry = Xt.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(tt, ht, pt), this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L226-L227` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5085-L5086) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L226-L227)

```diff
-       static LoadFile(PP, JP, RP, AP, fP, sP) {
-         return (0, jP.m)(PP, JP, RP, AP, fP, sP)
+       updateVerticesData(tt, pt, ht, Lt) {
+         return this._geometry ? (Lt ? (this.makeGeometryUnique(), this.updateVerticesData(tt, pt, ht, !1)) : this._geometry.updateVerticesData(tt, pt, ht), this) : this
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L229` → after: `L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5088) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L229)

```diff
-       static async LoadFileAsync(PP) {
+       updateMeshPositions(tt) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L231-L237` → after: `L5090-L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5090-L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5090-L5098) · [Before (L231-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L231-L237)

```diff
-         return await new Promise(((RP, AP) => {
-           (0, jP.m)(PP, (PP => {
-             RP(PP)
-           }), void 0, void 0, JP, ((PP, JP) => {
-             AP(JP)
-           }))
-         }))
+         const ht = this.getVerticesData(jt.l.PositionKind);
+         if (!ht) return this;
+         if (tt(ht), this.updateVerticesData(jt.l.PositionKind, ht, !1, !1), pt) {
+           const tt = this.UUt(),
+             pt = this.getVerticesData(jt.l.NormalKind);
+           if (!pt) return this;
+           lt.b.ComputeNormals(ht, tt, pt), this.updateVerticesData(jt.l.NormalKind, pt, !1, !1)
+         }
+         return this
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L239-L243` → after: `L5100-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5100-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5100-L5121) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L239-L243)

```diff
-       static GetAssetUrl(PP) {
-         if (!PP) return "";
-         if (AP.AssetBaseUrl && PP.startsWith(AP._DefaultAssetsUrl)) {
-           const JP = AP.AssetBaseUrl.endsWith("/") ? AP.AssetBaseUrl.slice(0, -1) : AP.AssetBaseUrl;
-           return PP.replace(AP._DefaultAssetsUrl, JP)
+       makeGeometryUnique() {
+         if (!this._geometry) return this;
+         if (1 === this._geometry.meshes.length) return this;
+         const tt = this._geometry,
+           pt = this._geometry.copy(Xt.c.RandomId());
+         return tt.releaseForMesh(this, !0), pt.applyToMesh(this), this
+       }
+       setIndexBuffer(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Rt = this._geometry;
+         Rt || (Rt = new Xt.c(Xt.c.RandomId(), this.bJ(), void 0, void 0, this)), Rt.setIndexBuffer(tt, pt, ht, Lt)
+       }
+       setIndices(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L245` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5123) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L245)

```diff
-         return PP
+         return this
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L247-L279` → after: `L5125-L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5125-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5125-L5538) · [Before (L247-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L247-L279)

```diff
-       static GetBabylonScriptURL(PP, JP) {
-         if (!PP) return "";
-         if (PP.startsWith(AP._DefaultCdnUrl))
-           if (AP.ScriptBaseUrl) {
-             const JP = AP.ScriptBaseUrl.endsWith("/") ? AP.ScriptBaseUrl.slice(0, -1) : AP.ScriptBaseUrl;
-             PP = PP.replace(AP._DefaultCdnUrl, JP)
-           } else if (AP._CdnVersion) {
-           const JP = `${AP._DefaultCdnUrl}/v${AP._CdnVersion}`;
-           PP.startsWith(JP) || (PP = PP.replace(AP._DefaultCdnUrl, JP))
-         }
-         return PP = AP.ScriptPreprocessUrl(PP), JP && !AP.IsAbsoluteUrl(PP) && (PP = AP.GetAbsoluteUrl(PP)), PP
-       }
-       static LoadBabylonScript(PP, JP, RP, fP) {
-         PP = AP.GetBabylonScriptURL(PP), AP.LoadScript(PP, JP, RP)
-       }
-       static async LoadBabylonScriptAsync(PP) {
- ... (17 more removed lines; see GitHub link above)
+       updateIndices(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         return this._geometry ? (this._geometry.updateIndices(tt, pt, ht), this) : this
+       }
+       toLeftHanded() {
+         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
+       }
+       _bind(tt, pt, ht) {
+         let Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         if (!this._geometry) return this;
+         const Rt = this.bJ().Vr();
+         let At;
+         if (this._unIndexed)
+           if (this._getRenderingFillMode(ht) === Wt.b.WireFrameFillMode) At = tt._getLinesIndexBuffer(this.UUt(), Rt);
+           else At = null;
+         else switch (this._getRenderingFillMode(ht)) {
+ ... (398 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L282-L284` → after: `L5541-L5548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5541-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5541-L5548) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L282-L284)

```diff
-       static _LoadScriptWeb(PP, JP, RP, AP) {
-         let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
+       _checkDelayState() {
+         const tt = this.bJ();
+         return this._geometry ? this._geometry.load(tt) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(tt)), this
+       }
+       _queueLoad(tt) {
+         tt.addPendingData(this);
+         const pt = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
+         return (async () => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L286` → after: `L5550-L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5550-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5550-L5553) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L286)

```diff
-             importScripts(PP), JP && JP()
+             const ht = await tt._loadDelayedFileAsync(this.delayLoadingFile, pt, !0);
+             ht instanceof ArrayBuffer ? this._delayLoadingFunction(ht, this) : this._delayLoadingFunction(JSON.parse(ht), this);
+             for (const tt of this.instances) tt.refreshBoundingInfo(), tt._syncSubMeshes();
+             this.delayLoadState = 1, tt.removePendingData(this)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L288` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5555) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L288)

```diff
-             RP?.(`Unable to load script '${PP}' in worker`, lP)
+             tt.removePendingData(this), tt.mF || nt.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${ht}`)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L290` → after: `L5557-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5557-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5557-L5590) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L290)

```diff
-           return
+         })(), this
+       }
+       isInFrustum(tt) {
+         return 2 !== this.delayLoadState && (!!super.isInFrustum(tt) && (this._checkDelayState(), !0))
+       }
+       setMaterialById(tt) {
+         const pt = this.bJ().materials;
+         let ht;
+         for (ht = pt.length - 1; ht > -1; ht--)
+           if (pt[ht].id === tt) return this.material = pt[ht], this;
+         const Lt = this.bJ().multiMaterials;
+         for (ht = Lt.length - 1; ht > -1; ht--)
+           if (Lt[ht].id === tt) return this.material = Lt[ht], this;
+         return this
+       }
+       getAnimatables() {
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L292-L299` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5592) · [Before (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L292-L299)

```diff
-         if (!(0, sP.i)()) return void RP?.(`Cannot load script '${PP}' outside of a window or a worker`);
-         const SP = document.getElementsByTagName("head")[0],
-           GP = document.createElement("script");
-         fP ? (GP.setAttribute("type", "module"), GP.innerText = PP) : (GP.setAttribute("type", "text/javascript"), GP.setAttribute("src", PP)), AP && (GP.id = AP), GP.onload = () => {
-           JP && JP()
-         }, GP.onerror = JP => {
-           RP && RP(`Unable to load script '${PP}'`, JP)
-         }, SP.appendChild(GP)
+         return tt.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.FX = pt, this
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L301-L308` → after: `L5594-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5594-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5594-L5754) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L301-L308)

```diff
-       static async LoadScriptAsync(PP, JP) {
-         return await new Promise(((RP, AP) => {
-           this.LoadScript(PP, (() => {
-             RP()
-           }), ((PP, JP) => {
-             AP(JP || new Error(PP))
-           }), JP)
-         }))
+       bakeCurrentTransformIntoVertices() {
+         let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(tt), this
+       }
+       get _positions() {
+         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
+       }
+       _resetPointsArrayCache() {
+         return this._geometry && this._geometry._resetPointsArrayCache(), this
+       }
+       _generatePointsArray() {
+         return !!this._geometry && this._geometry._generatePointsArray()
+       }
+       clone() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+ ... (145 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L310-L314` → after: `L5756-L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5756-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5756-L5943) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L310-L314)

```diff
-       static ReadFileAsDataURL(PP, JP, RP) {
-         const AP = new FileReader,
-           sP = {
-             onCompleteObservable: new fP.b,
-             abort: () => AP.abort()
+       increaseVertices() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         const pt = lt.b.ExtractFromMesh(this),
+           ht = pt.indices && !Array.isArray(pt.indices) && Array.from ? Array.from(pt.indices) : pt.indices,
+           Lt = pt.positions && !Array.isArray(pt.positions) && Array.from ? Array.from(pt.positions) : pt.positions,
+           Rt = pt.uvs && !Array.isArray(pt.uvs) && Array.from ? Array.from(pt.uvs) : pt.uvs,
+           At = pt.normals && !Array.isArray(pt.normals) && Array.from ? Array.from(pt.normals) : pt.normals;
+         if (ht && Lt) {
+           pt.indices = ht, pt.positions = Lt, Rt && (pt.uvs = Rt), At && (pt.normals = At);
+           const bt = tt + 1,
+             Ut = [];
+           for (let tt = 0; tt < bt + 1; tt++) Ut[tt] = [];
+           let Gt, et;
+           const kt = new Dt.s(0, 0, 0),
+             mt = new Dt.s(0, 0, 0),
+             Tt = new Dt.p(0, 0),
+ ... (172 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L316-L320` → after: `L5945-L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L5945-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L5945-L6012) · [Before (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L316-L320)

```diff
-         return AP.onloadend = () => {
-           sP.onCompleteObservable.notifyObservers(sP)
-         }, AP.onload = PP => {
-           JP(PP.target.result)
-         }, AP.onprogress = RP, AP.readAsDataURL(PP), sP
+           for (const tt in this._userThinInstanceBuffersStorage.data) pt.data[tt] = Array.from(this._userThinInstanceBuffersStorage.data[tt]), pt.sizes[tt] = this._userThinInstanceBuffersStorage.sizes[tt], pt.strides[tt] = this._userThinInstanceBuffersStorage.strides[tt];
+           tt.thinInstances.userThinInstance = pt
+         }
+         return Ft.d.AppendSerializedAnimations(this, tt), tt.CK = this.serializeAnimationRanges(), tt.layerMask = this.layerMask, tt.alphaIndex = this.alphaIndex, tt.hasVertexAlpha = this.hasVertexAlpha, tt.overlayAlpha = this.overlayAlpha, tt.overlayColor = this.overlayColor.bUt … [truncated]
+       }
+       _syncGeometryWithMorphTargetManager() {
+         if (!this.geometry) return;
+         this._markSubMeshesAsAttributesDirty();
+         const tt = this._internalAbstractMeshDataInfo._morphTargetManager;
+         if (tt && tt.vertexCount) {
+           if (tt.vertexCount !== this.getTotalVertices()) return nt.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (tt.isUsingTextureForTargets) return;
+           for (let pt = 0; pt < tt.numInfluencers; pt++) {
+             const ht = tt.getActiveTarget(pt),
+               Lt = ht.getPositions();
+             if (!Lt) return void nt.c.Error("Invalid morph target. Target must have positions.");
+ ... (52 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L322-L323` → after: `L6014-L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6014-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6014-L6021) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L322-L323)

```diff
-       static ReadFile(PP, JP, RP, AP, fP) {
-         return (0, jP.u)(PP, JP, RP, AP, fP)
+       setPositionsForCPUSkinning() {
+         const tt = this._internalMeshDataInfo;
+         if (!tt._sourcePositions) {
+           const pt = this.getVerticesData(jt.l.PositionKind);
+           if (!pt) return tt._sourcePositions;
+           tt._sourcePositions = new Float32Array(pt), this.isVertexBufferUpdatable(jt.l.PositionKind) || this.setVerticesData(jt.l.PositionKind, pt, !0)
+         }
+         return tt._sourcePositions
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L325-L327` → after: `L6023-L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6023-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6023-L6030) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L325-L327)

```diff
-       static FileAsURL(PP) {
-         const JP = new Blob([PP]);
-         return window.URL.createObjectURL(JP)
+       setNormalsForCPUSkinning() {
+         const tt = this._internalMeshDataInfo;
+         if (!tt._sourceNormals) {
+           const pt = this.getVerticesData(jt.l.NormalKind);
+           if (!pt) return tt._sourceNormals;
+           tt._sourceNormals = new Float32Array(pt), this.isVertexBufferUpdatable(jt.l.NormalKind) || this.setVerticesData(jt.l.NormalKind, pt, !0)
+         }
+         return tt._sourceNormals
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L329-L331` → after: `L6032-L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6032-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6032-L6071) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L329-L331)

```diff
-       static Format(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         return PP.toFixed(JP)
+       applySkeleton(tt) {
+         if (!this.geometry) return this;
+         if (this.geometry._softwareSkinningFrameId == this.bJ().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.bJ().getFrameId(), !this.isVerticesDataPresent(jt.l.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(jt.l.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(jt.l.MatricesWeightsKind)) return this;
+         const pt = this.isVerticesDataPresent(jt.l.NormalKind),
+           ht = this._internalMeshDataInfo;
+         if (!ht._sourcePositions) {
+           const tt = this.FX.slice();
+           this.setPositionsForCPUSkinning(), this.FX = tt
+         }
+         pt && !ht._sourceNormals && this.setNormalsForCPUSkinning();
+         let Lt = this.getVerticesData(jt.l.PositionKind);
+         if (!Lt) return this;
+         Lt instanceof Float32Array || (Lt = new Float32Array(Lt));
+ ... (24 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L333-L334` → after: `L6073-L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6073-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6073-L6086) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L333-L334)

```diff
-       static DeepCopy(PP, JP, RP, AP) {
-         GP.b.DeepCopy(PP, JP, RP, AP)
+       static MinMax(tt) {
+         let pt = null,
+           ht = null;
+         for (const Lt of tt) {
+           const tt = Lt.I6().boundingBox;
+           pt && ht ? (pt.minimizeInPlace(tt.minimumWorld), ht.maximizeInPlace(tt.maximumWorld)) : (pt = tt.minimumWorld.clone(), ht = tt.maximumWorld.clone())
+         }
+         return pt && ht ? {
+           min: pt,
+           max: ht
+         } : {
+           min: Dt.s.Zero(),
+           max: Dt.s.Zero()
+         }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L336-L339` → after: `L6088-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6088-L6090) · [Before (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L336-L339)

```diff
-       static IsEmpty(PP) {
-         for (const JP in PP)
-           if (Object.prototype.hasOwnProperty.call(PP, JP)) return !1;
-         return !0
+       static Center(tt) {
+         const pt = tt instanceof Array ? St.MinMax(tt) : tt;
+         return Dt.s.Center(pt.min, pt.max)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L341-L342` → after: `L6092-L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6092-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6092-L6127) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L341-L342)

```diff
-       static RegisterTopRootEvents(PP, JP) {
-         for (let AP = 0; AP < JP.length; AP++) {
+       static MergeMeshes(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 ? arguments[2] : void 0,
+           Lt = arguments.length > 3 ? arguments[3] : void 0,
+           Rt = arguments.length > 4 ? arguments[4] : void 0,
+           At = arguments.length > 5 ? arguments[5] : void 0;
+         return (0, Yt.p)(St._MergeMeshesCoroutine(tt, pt, ht, Lt, Rt, At, !1))
+       }
+       static async MergeMeshesAsync(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 ? arguments[2] : void 0,
+           Lt = arguments.length > 3 ? arguments[3] : void 0,
+           Rt = arguments.length > 4 ? arguments[4] : void 0,
+           At = arguments.length > 5 ? arguments[5] : void 0;
+         return await (0, Yt.l)(St._MergeMeshesCoroutine(tt, pt, ht, Lt, Rt, At, !0), (0, Yt.d)())
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L344-L347` → after: `L6129-L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6129-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6129-L6196) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L344-L347)

```diff
-           PP.addEventListener(fP.name, fP.handler, !1);
-           try {
-             window.parent && window.parent.addEventListener(fP.name, fP.handler, !1)
-           } catch (RP) {}
+           if (ht.qJ) return nt.c.Warn("Cannot merge instance meshes."), null;
+           if (Tt !== ht.sideOrientation) return nt.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
+           if (At || bt) {
+             const tt = mt.reduce(((tt, pt) => Math.max(tt, pt.start + pt.count)), 0);
+             if (bt)
+               if (ht.material) {
+                 const pt = ht.material;
+                 if (pt instanceof Pt.c) {
+                   for (let tt = 0; tt < pt.QLt.length; tt++) et.indexOf(pt.QLt[tt]) < 0 && et.push(pt.QLt[tt]);
+                   for (let Lt = 0; Lt < ht.FX.length; Lt++) kt.push(et.indexOf(pt.QLt[ht.FX[Lt].materialIndex])), mt.push({
+                     start: tt + ht.FX[Lt].indexStart,
+                     count: ht.FX[Lt].indexCount
+                   })
+                 } else {
+                   et.indexOf(pt) < 0 && et.push(pt);
+                   for (let Lt = 0; Lt < ht.FX.length; Lt++) kt.push(et.indexOf(pt)), mt.push({
+ ... (52 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L350-L356` → after: `L6206-L6216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6206-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6206-L6216) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L350-L356)

```diff
-       static UnregisterTopRootEvents(PP, JP) {
-         for (let AP = 0; AP < JP.length; AP++) {
-           const fP = JP[AP];
-           PP.removeEventListener(fP.name, fP.handler);
-           try {
-             PP.parent && PP.parent.removeEventListener(fP.name, fP.handler)
-           } catch (RP) {}
+       ULt(tt) {
+         tt._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(tt)
+       }
+       eLt(tt) {
+         const pt = tt._indexInSourceMeshInstanceArray;
+         if (-1 != pt) {
+           if (pt !== this.instances.length - 1) {
+             const tt = this.instances[this.instances.length - 1];
+             this.instances[pt] = tt, tt._indexInSourceMeshInstanceArray = pt
+           }
+           tt._indexInSourceMeshInstanceArray = -1, this.instances.pop()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L359-L360` → after: `L6219-L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6219-L6220) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L359-L360)

```diff
-       static async DumpFramebuffer(PP, JP, RP, AP) {
-         throw (0, wP.m)("DumpTools")
+       _shouldConvertRHS() {
+         return this._scene.useRightHandedSystem && this.sideOrientation === Wt.b.CounterClockWiseSideOrientation
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L362-L363` → after: `L6222-L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6222-L6224) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L362-L363)

```diff
-       static DumpData(PP, JP, RP, AP) {
-         throw (0, wP.m)("DumpTools")
+       _getRenderingFillMode(tt) {
+         const pt = this.bJ();
+         return pt.forcePointsCloud ? Wt.b.PointFillMode : pt.forceWireframe ? Wt.b.WireFrameFillMode : this.overrideRenderingFillMode ?? tt
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L365-L366` → after: `L6226-L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6226-L6227) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L365-L366)

```diff
-       static async DumpDataAsync(PP, JP, RP) {
-         throw (0, wP.m)("DumpTools")
+       setMaterialByID(tt) {
+         return this.setMaterialById(tt)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L368-L369` → after: `L6229-L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6229-L6230) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L368-L369)

```diff
-       static _IsOffScreenCanvas(PP) {
-         return void 0 !== PP.convertToBlob
+       static CreateRibbon(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L371-L387` → after: `L6232-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6232-L6233) · [Before (L371-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L371-L387)

```diff
-       static ToBlob(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           fP = arguments.length > 3 ? arguments[3] : void 0;
-         AP._IsOffScreenCanvas(PP) || PP.toBlob || (PP.toBlob = function(PP, JP, RP) {
-           setTimeout((() => {
-             const AP = atob(this.toDataURL(JP, RP).split(",")[1]),
-               fP = AP.length,
-               sP = new Uint8Array(fP);
-             for (let PP = 0; PP < fP; PP++) sP[PP] = AP.charCodeAt(PP);
-             PP(new Blob([sP]))
-           }))
-         }), AP._IsOffScreenCanvas(PP) ? PP.convertToBlob({
-           type: RP,
-           quality: fP
-         }).then((PP => JP(PP))) : PP.toBlob((function(PP) {
-           JP(PP)
- ... (1 more removed lines; see GitHub link above)
+       static CreateDisc(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L389-L404` → after: `L6235-L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6235-L6236) · [Before (L389-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L389-L404)

```diff
-       static DownloadBlob(PP, JP) {
-         if ("download" in document.createElement("a")) {
-           if (!JP) {
-             const PP = new Date;
-             JP = "screenshot_" + ((PP.getFullYear() + "-" + (PP.getMonth() + 1)).slice(2) + "-" + PP.getDate() + "_" + PP.getHours() + "-" + ("0" + PP.getMinutes()).slice(-2)) + ".png"
-           }
-           AP.Download(PP, JP)
-         } else if (PP && "undefined" !== typeof URL) {
-           const JP = URL.createObjectURL(PP),
-             RP = window.open("");
-           if (!RP) return;
-           const AP = RP.document.createElement("img");
-           AP.onload = function() {
-             URL.revokeObjectURL(JP)
-           }, AP.src = JP, RP.document.body.appendChild(AP)
-         }
+       static CreateBox(tt, pt, ht, Lt, Rt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L406-L427` → after: `L6238-L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6238-L6239) · [Before (L406-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L406-L427)

```diff
-       static EncodeScreenshotCanvasData(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           fP = arguments.length > 3 ? arguments[3] : void 0,
-           sP = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof fP && JP) {
-           if (JP) {
-             if (AP._IsOffScreenCanvas(PP)) return void PP.convertToBlob({
-               type: RP,
-               quality: sP
-             }).then((PP => {
-               const RP = new FileReader;
-               RP.readAsDataURL(PP), RP.onloadend = () => {
-                 const PP = RP.result;
-                 JP(PP)
-               }
-             }));
- ... (6 more removed lines; see GitHub link above)
+       static CreateSphere(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L429-L435` → after: `L6241-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6241-L6242) · [Before (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L429-L435)

```diff
-       static Download(PP, JP) {
-         if ("undefined" === typeof URL) return;
-         const RP = window.URL.createObjectURL(PP),
-           AP = document.createElement("a");
-         document.body.appendChild(AP), AP.style.display = "none", AP.href = RP, AP.download = JP, AP.addEventListener("click", (() => {
-           AP.parentElement && AP.parentElement.removeChild(AP)
-         })), AP.click(), window.URL.revokeObjectURL(RP)
+       static CreateHemisphere(tt, pt, ht, Lt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L437-L438` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6244-L6245) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L437-L438)

```diff
-       static BackCompatCameraNoPreventDefault(PP) {
-         return "boolean" === typeof PP[0] ? PP[0] : "boolean" === typeof PP[1] && PP[1]
+       static CreateCylinder(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L440-L441` → after: `L6247-L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6247-L6248) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L440-L441)

```diff
-       static CreateScreenshot(PP, JP, RP, AP) {
-         throw (0, wP.m)("ScreenshotTools")
+       static CreateTorus(tt, pt, ht, Lt, Rt, At, bt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L443-L444` → after: `L6250-L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6250-L6251) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L443-L444)

```diff
-       static async CreateScreenshotAsync(PP, JP, RP) {
-         throw (0, wP.m)("ScreenshotTools")
+       static CreateTorusKnot(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L446-L447` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6253-L6254) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L446-L447)

```diff
-       static CreateScreenshotUsingRenderTarget(PP, JP, RP, AP) {
-         throw (0, wP.m)("ScreenshotTools")
+       static CreateLines(tt, pt, ht, Lt, Rt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L449-L450` → after: `L6256-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6256-L6257) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L449-L450)

```diff
-       static async CreateScreenshotUsingRenderTargetAsync(PP, JP, RP) {
-         throw (0, wP.m)("ScreenshotTools")
+       static CreateDashedLines(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L452-L453` → after: `L6259-L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6259-L6260) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L452-L453)

```diff
-       static RandomId() {
-         return (0, zP.e)()
+       static CreatePolygon(tt, pt, ht, Lt, Rt, At, bt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L455-L456` → after: `L6262-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6262-L6263) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L455-L456)

```diff
-       static IsBase64(PP) {
-         return (0, jP.j)(PP)
+       static ExtrudePolygon(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L458-L459` → after: `L6265-L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6265-L6266) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L458-L459)

```diff
-       static DecodeBase64(PP) {
-         return (0, jP.c)(PP)
+       static ExtrudeShape(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L461-L462` → after: `L6268-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6268-L6269) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L461-L462)

```diff
-       static get errorsCount() {
-         return SP.e.errorsCount
+       static ExtrudeShapeCustom(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L464-L465` → after: `L6271-L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6271-L6272) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L464-L465)

```diff
-       static Log(PP) {
-         SP.e.Log(PP)
+       static CreateLathe(tt, pt, ht, Lt, Rt, At, bt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L467-L468` → after: `L6274-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6274-L6275) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L467-L468)

```diff
-       static Warn(PP) {
-         SP.e.Warn(PP)
+       static CreatePlane(tt, pt, ht, Lt, Rt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L470-L471` → after: `L6277-L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6277-L6278) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L470-L471)

```diff
-       static Error(PP) {
-         SP.e.Error(PP)
+       static CreateGround(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L473-L474` → after: `L6280-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6280-L6281) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L473-L474)

```diff
-       static get LogCache() {
-         return SP.e.LogCache
+       static CreateTiledGround(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L476-L477` → after: `L6283-L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6283-L6284) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L476-L477)

```diff
-       static ClearLogCache() {
-         SP.e.ClearLogCache()
+       static CreateGroundFromHeightMap(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L479-L480` → after: `L6286-L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6286-L6287) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L479-L480)

```diff
-       static set LogLevels(PP) {
-         SP.e.LogLevels = PP
+       static CreateTube(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L482-L483` → after: `L6289-L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6289-L6290) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L482-L483)

```diff
-       static set PerformanceLogLevel(PP) {
-         (PP & AP.PerformanceUserMarkLogLevel) !== AP.PerformanceUserMarkLogLevel ? (PP & AP.PerformanceConsoleLogLevel) !== AP.PerformanceConsoleLogLevel ? (AP.StartPerformanceCounter = AP._StartPerformanceCounterDisabled, AP.EndPerformanceCounter = AP._EndPerformanceCounterDisab … [truncated]
+       static CreatePolyhedron(tt, pt, ht) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L485-L493` → after: `L6292-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6292-L6293) · [Before (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L485-L493)

```diff
-       static _StartPerformanceCounterDisabled(PP, JP) {}
-       static _EndPerformanceCounterDisabled(PP, JP) {}
-       static _StartUserMark(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!AP._Performance) {
-           if (!(0, sP.i)()) return;
-           AP._Performance = window.performance
-         }
-         JP && AP._Performance.mark && AP._Performance.mark(PP + "-Begin")
+       static CreateIcoSphere(tt, pt, ht) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L495-L496` → after: `L6295-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6295-L6296) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L495-L496)

```diff
-       static _EndUserMark(PP) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && AP._Performance.mark && (AP._Performance.mark(PP + "-End"), AP._Performance.measure(PP, PP + "-Begin", PP + "-End"))
+       static CreateDecal(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L498-L500` → after: `L6298-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6298-L6299) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L498-L500)

```diff
-       static _StartPerformanceConsole(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         JP && (AP._StartUserMark(PP, JP), console.time && console.time(PP))
+       static CreateCapsule(tt, pt, ht) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L502-L504` → after: `L6301-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6301-L6302) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L502-L504)

```diff
-       static _EndPerformanceConsole(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         JP && (AP._EndUserMark(PP, JP), console.timeEnd(PP))
+       static ExtendToGoldberg(tt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L506-L511` → after: `L6304-L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6304-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6304-L6394) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L506-L511)

```diff
-       static _StartMarkNative(PP) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (AP._NativePerformanceCounterHandles.has(PP)) AP.Warn(`Performance counter with name ${PP} is already started.`);
-           else {
-             const JP = _native.startPerformanceCounter(PP);
-             AP._NativePerformanceCounterHandles.set(PP, JP)
+     }
+     St.FRONTSIDE = lt.b.FRONTSIDE, St.BACKSIDE = lt.b.BACKSIDE, St.DOUBLESIDE = lt.b.DOUBLESIDE, St.DEFAULTSIDE = lt.b.DEFAULTSIDE, St.NO_CAP = 0, St.CAP_START = 1, St.CAP_END = 2, St.CAP_ALL = 3, St.NO_FLIP = 0, St.FLIP_TILE = 1, St.ROTATE_TILE = 2, St.FLIP_ROW = 3, St.ROTATE_RO … [truncated]
+       throw (0, Zt.k)("GroundMesh")
+     }, St._GoldbergMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GoldbergMesh")
+     }, St._LinesMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("LinesMesh")
+     }, St._GreasedLineMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GreasedLineMesh")
+     }, St._GreasedLineRibbonMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GreasedLineRibbonMesh")
+     }, St._TrailMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("TrailMesh")
+     }, St._GaussianSplattingMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GaussianSplattingMesh")
+     }, St._GaussianSplattingPartProxyMeshParser = (tt, pt) => {
+ ... (75 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L519-L529` → after: `L6397-L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6397-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6397-L6413) · [Before (L519-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L519-L529)

```diff
-       }
-       static get Now() {
-         return lP.e.Now
-       }
-       static GetClassName(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           RP = null;
-         if (!JP && PP.getClassName) RP = PP.getClassName();
-         else {
-           if (PP instanceof Object) {
-             RP = (JP ? PP : Object.getPrototypeOf(PP)).constructor.__bjsclassName__
+         applyToMesh(tt, pt) {
+           return this._applyTo(tt, pt, !1), this
+         }
+         applyToGeometry(tt, pt) {
+           return this._applyTo(tt, pt, !1), this
+         }
+         updateMesh(tt) {
+           return this._update(tt), this
+         }
+         updateGeometry(tt) {
+           return this._update(tt), this
+         }* _applyToCoroutine(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             ht = arguments.length > 2 ? arguments[2] : void 0;
+           if (this.positions && (tt.setVerticesData(At.l.PositionKind, this.positions, pt), ht && (yield)), this.normals && (tt.setVerticesData(At.l.NormalKind, this.normals, pt), ht && (yield)), this.tangents && (tt.setVerticesData(At.l.TangentKind, this.tangents, pt), ht && (yi … [truncated]
+             const Lt = this.positions && this.colors.length === this.positions.length ? 3 : 4;
+ ... (1 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L531` → after: `L6415-L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6415-L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6415-L6420) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L531)

```diff
-           RP || (RP = typeof PP)
+           if (this.matricesIndices && (tt.setVerticesData(At.l.MatricesIndicesKind, this.matricesIndices, pt), ht && (yield)), this.matricesWeights && (tt.setVerticesData(At.l.MatricesWeightsKind, this.matricesWeights, pt), ht && (yield)), this.matricesIndicesExtra && (tt.setVert … [truncated]
+             const pt = tt;
+             pt.FX = [];
+             for (const tt of this.materialInfos) new Tt.d(tt.materialIndex, tt.verticesStart, tt.verticesCount, tt.indexStart, tt.indexCount, pt)
+           }
+           return this
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L533-L548` → after: `L6422-L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6422-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6422-L6451) · [Before (L533-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L533-L548)

```diff
-         return RP
-       }
-       static First(PP, JP) {
-         for (const RP of PP)
-           if (JP(RP)) return RP;
-         return null
-       }
-       static getFullClassName(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           RP = null,
-           AP = null;
-         if (!JP && PP.getClassName) RP = PP.getClassName();
-         else {
-           if (PP instanceof Object) {
-             const fP = JP ? PP : Object.getPrototypeOf(PP);
-             RP = fP.constructor.__bjsclassName__, AP = fP.constructor.__bjsmoduleName__
+         _update(tt, pt, ht) {
+           return this.positions && tt.updateVerticesData(At.l.PositionKind, this.positions, pt, ht), this.normals && tt.updateVerticesData(At.l.NormalKind, this.normals, pt, ht), this.tangents && tt.updateVerticesData(At.l.TangentKind, this.tangents, pt, ht), this.uvs && tt.updat … [truncated]
+         }
+         static _TransformVector3Coordinates(tt, pt) {
+           let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+             Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
+           const At = Rt.n.ar[0],
+             bt = Rt.n.ar[1];
+           for (let Ut = ht; Ut < ht + Lt; Ut += 3) Rt.s.FromArrayToRef(tt, Ut, At), Rt.s.TransformCoordinatesToRef(At, pt, bt), tt[Ut] = bt.x, tt[Ut + 1] = bt.y, tt[Ut + 2] = bt.z
+         }
+         static _TransformVector3Normals(tt, pt) {
+           let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+             Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
+           const At = Rt.n.ar[0],
+             bt = Rt.n.ar[1];
+           for (let Ut = ht; Ut < ht + Lt; Ut += 3) Rt.s.FromArrayToRef(tt, Ut, At), Rt.s.TransformNormalToRef(At, pt, bt), tt[Ut] = bt.x, tt[Ut + 1] = bt.y, tt[Ut + 2] = bt.z
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L552-L563` → after: `L6454-L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6454-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6454-L6878) · [Before (L552-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L552-L563)

```diff
-         return RP ? (null != AP ? AP + "." : "") + RP : null
-       }
-       static async DelayAsync(PP) {
-         await new Promise((JP => {
-           setTimeout((() => {
-             JP()
-           }), PP)
-         }))
-       }
-       static IsSafari() {
-         return !!(0, sP.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
-       }
+         transform(pt) {
+           const ht = pt.determinant() < 0;
+           return this.positions && tt._TransformVector3Coordinates(this.positions, pt), this.normals && tt._TransformVector3Normals(this.normals, pt), this.tangents && tt._TransformVector4Normals(this.tangents, pt), ht && this.indices && tt._FlipFaces(this.indices), this
+         }
+         splitBasedOnMaterialID() {
+           if (!this.materialInfos || this.materialInfos.length < 2) return [this];
+           const pt = [];
+           for (const ht of this.materialInfos) {
+             const Lt = new tt;
+             if (this.positions && (Lt.positions = this.positions.slice(3 * ht.verticesStart, 3 * (ht.verticesCount + ht.verticesStart))), this.normals && (Lt.normals = this.normals.slice(3 * ht.verticesStart, 3 * (ht.verticesCount + ht.verticesStart))), this.tangents && (Lt.tange … [truncated]
+               Lt.indices = [];
+               for (let tt = ht.indexStart; tt < ht.indexStart + ht.indexCount; tt++) Lt.indices.push(this.indices[tt] - ht.verticesStart)
+             }
+             const Rt = new Ot;
+             Rt.indexStart = 0, Rt.indexCount = Lt.indices ? Lt.indices.length : 0, Rt.materialIndex = ht.materialIndex, Rt.verticesStart = 0, Rt.verticesCount = (Lt.positions ? Lt.positions.length : 0) / 3, Lt.materialInfos = [Rt], pt.push(Lt)
+           }
+ ... (409 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L566-L568` → after: `L6881-L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6881-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6881-L6887) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L566-L568)

```diff
-     function LP(PP, JP) {
-       return RP => {
-         RP.__bjsclassName__ = PP, RP.__bjsmoduleName__ = null != JP ? JP : null
+     function kt(tt, pt, ht, Lt) {
+       ht.Eht(Number.POSITIVE_INFINITY), Lt.Eht(Number.NEGATIVE_INFINITY);
+       for (let Rt = 0; Rt < 3 * pt; Rt += 3) {
+         const pt = tt[Rt],
+           At = tt[Rt + 1],
+           bt = tt[Rt + 2];
+         pt < ht.x && (ht.x = pt), At < ht.y && (ht.y = At), bt < ht.z && (ht.z = bt), pt > Lt.x && (Lt.x = pt), At > Lt.y && (Lt.y = At), bt > Lt.z && (Lt.z = bt)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L571-L580` → after: `L6890-L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6890-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6890-L6965) · [Before (L571-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L571-L580)

```diff
-     AP = xP, xP.AssetBaseUrl = "", xP.UseCustomRequestHeaders = !1, xP.CustomRequestHeaders = IP.e.CustomRequestHeaders, xP.GetDOMTextContent = sP.d, xP._DefaultCdnUrl = "https://cdn.babylonjs.com", xP._CdnVersion = "9.28.0", xP._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const JP = document.createElement("a");
-       return JP.href = PP, JP.href
-     } : "function" === typeof URL && "object" === typeof location ? PP => new URL(PP, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, xP.NoneLogLevel = SP.e.NoneLogLevel, xP.MessageLogLevel = SP.e.MessageLogLevel, xP.WarningLogLevel = SP.e.WarningLogLevel, xP.ErrorLogLevel = SP.e.ErrorLogLevel, xP.AllLogLevel = SP.e.AllLogLevel, xP.IsWindowObjectExist = sP.i, xP.PerformanceNoneLogLevel = 0, xP.Performanc … [truncated]
-     class HP {
-       constructor(PP, JP, RP) {
-         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = PP, this.index = AP - 1, this._done = !1, this._fn = JP, this._successCallback = RP
+ 
+     function mt(tt, pt, ht) {
+       ht && (tt.x -= tt.x * ht.x + ht.y, tt.y -= tt.y * ht.x + ht.y, tt.z -= tt.z * ht.x + ht.y, pt.x += pt.x * ht.x + ht.y, pt.y += pt.y * ht.x + ht.y, pt.z += pt.z * ht.x + ht.y)
+     }
+ 
+     function Tt(tt, pt, ht, Rt, At) {
+       const bt = Lt.n.ar[7],
+         Ut = Lt.n.ar[8];
+       for (let Gt = 0; Gt < 2; ++Gt)
+         for (let et = 0; et < 2; ++et)
+           for (let kt = 0; kt < 2; ++kt) bt.set(Gt ? pt.x : tt.x, et ? pt.y : tt.y, kt ? pt.z : tt.z), Lt.s.TransformCoordinatesToRef(bt, ht, Ut), Rt.minimizeInPlace(Ut), At.maximizeInPlace(Ut)
+     }
+ 
+     function Ot(tt, pt, ht, Rt, At) {
+       const bt = Lt.n.ar[7];
+       for (let Ut = 0; Ut < 3 * pt; Ut += 3) Lt.s.TransformCoordinatesFromFloatsToRef(tt[Ut], tt[Ut + 1], tt[Ut + 2], ht, bt), Rt.minimizeInPlace(bt), At.maximizeInPlace(bt)
+ ... (60 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L582-L583` → after: `L6967-L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6967-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6967-L6972) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L582-L583)

```diff
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
+     }, bt.b.prototype.thinInstanceGetWorldMatrices = function() {
+       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
+       const tt = this._thinInstanceDataStorage.matrixData;
+       if (!this._thinInstanceDataStorage.worldMatrices) {
+         this._thinInstanceDataStorage.worldMatrices = [];
+         for (let pt = 0; pt < this._thinInstanceDataStorage.instancesCount; ++pt) this._thinInstanceDataStorage.worldMatrices[pt] = Lt.c.FromArray(tt, 16 * pt)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L585-L586` → after: `L6974-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6974-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L6974-L7027) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L585-L586)

```diff
-       breakLoop() {
-         this._done = !0, this._successCallback()
+       return this._thinInstanceDataStorage.worldMatrices
+     }, bt.b.prototype.thinInstanceRefreshBoundingInfo = function() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+         pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
+       const bt = this._thinInstanceDataStorage.boundingVectors;
+       if (tt || !this.rawBoundingInfo) {
+         if (bt.length = 0, Rt && function(tt, pt, ht) {
+             const Rt = tt._userThinInstanceBuffersStorage,
+               bt = Rt?.data[Gt],
+               rt = Rt?.strides[Gt];
+             if (!bt || !rt || rt < 4 || !et(tt)) return !1;
+             const ft = tt._thinInstanceDataStorage.matrixData;
+             if (!ft) return !1;
+ ... (38 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L588-L590` → after: `L7029-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L7029-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L7029-L7036) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L588-L590)

```diff
-       static Run(PP, JP, RP) {
-         const AP = new HP(PP, JP, RP, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
-         return AP.executeNext(), AP
+       const rt = this.I6(),
+         ft = this._thinInstanceDataStorage.matrixData;
+       if (0 === bt.length)
+         for (let Lt = 0; Lt < rt.boundingBox.vectors.length; ++Lt) bt.push(rt.boundingBox.vectors[Lt].clone());
+       Lt.n.ar[0].Eht(Number.POSITIVE_INFINITY), Lt.n.ar[1].Eht(Number.NEGATIVE_INFINITY);
+       for (let At = 0; At < this._thinInstanceDataStorage.instancesCount; ++At) {
+         Lt.c.FromArrayToRef(ft, 16 * At, Lt.n.Matrix[0]);
+         for (let tt = 0; tt < bt.length; ++tt) Lt.s.TransformCoordinatesToRef(bt[tt], Lt.n.Matrix[0], Lt.n.ar[2]), Lt.n.ar[0].minimizeInPlace(Lt.n.ar[2]), Lt.n.ar[1].maximizeInPlace(Lt.n.ar[2])
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L592-L601` → after: `L7038-L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L7038-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L7038-L7477) · [Before (L592-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L592-L601)

```diff
-       static SyncAsyncForLoop(PP, JP, RP, AP, fP) {
-         let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return HP.Run(Math.ceil(PP / JP), (AP => {
-           fP && fP() ? AP.breakLoop() : setTimeout((() => {
-             for (let sP = 0; sP < JP; ++sP) {
-               const SP = AP.index * JP + sP;
-               if (SP >= PP) break;
-               if (RP(SP), fP && fP()) {
-                 AP.breakLoop();
-                 break
+       rt.reConstruct(Lt.n.ar[0], Lt.n.ar[1]), this._updateBoundingInfo()
+     }, bt.b.prototype._thinInstanceRecreateBuffer = function(tt) {
+       let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       "matrix" === tt ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, pt)) : "previousMatrix" === tt ? this._scene.needsPreviousWorldMatr … [truncated]
+     }, bt.b.prototype._thinInstanceUpdateBufferSize = function(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind);
+       const ht = "matrix" === tt;
+       if (!ht && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[tt])) return;
+       const Lt = ht ? 16 : this._userThinInstanceBuffersStorage.strides[tt],
+         Rt = ht ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[tt];
+       let At = ht ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[tt];
+       const bt = (this._thinInstanceDataStorage.instancesCount + pt) * Lt;
+       let Gt = Rt;
+       for (; Gt < bt;) Gt *= 2;
+       if (!At || Rt != Gt) {
+ ... (424 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L604-L606` → after: `L7480-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L7480-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L7480-L7682) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L604-L606)

```diff
-             AP.executeNext()
-           }), sP)
-         }), AP)
+           }
+           this.sm.MLt(1, 1, 1), this.position.MLt(0, 0, 0), this.rotation.MLt(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = mt.g.Identity()), this._worldMatrix = mt.c.Identity()
+         }
+         _afterComputeWorldMatrix() {}
+         registerAfterWorldMatrixUpdate(tt) {
+           return this.onAfterWorldMatrixUpdateObservable.add(tt), this
+         }
+         unregisterAfterWorldMatrixUpdate(tt) {
+           return this.onAfterWorldMatrixUpdateObservable.removeCallback(tt), this
+         }
+         getPositionInCameraSpace() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return tt || (tt = this.bJ().activeCamera), mt.s.TransformCoordinates(this.getAbsolutePosition(), tt.getViewMatrix())
+         }
+         getDistanceToCamera() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+ ... (187 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L612` → after: `L7689-L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L7689-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/325.js#L7689-L7731) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/325.js#L612)

```diff
-       ZP || (ZP = !0, xP.Mix = pP.n, xP.IsExponentOfTwo = pP.k, gP.b.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+       it || (it = !0, ft.Parse = Kt)
+     }(Lt = ft.prototype).btt ?? (Lt.btt = (0, rt.j)("TransformNode", "btt")), (Rt = ft.prototype).applyImpulse ?? (Rt.applyImpulse = (0, rt.j)("TransformNode", "applyImpulse")), (At = ft.prototype).applyAngularImpulse ?? (At.applyAngularImpulse = (0, rt.j)("TransformNode", "apply … [truncated]
+   },
+   45249: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       try {
+         const Lt = tt.next();
+         Lt.done ? pt(Lt) : Lt.value ? Lt.value.then((() => {
+           Lt.value = void 0, pt(Lt)
+         }), ht) : pt(Lt)
+       } catch (Lt) {
+         ht(Lt)
+       }
+     }
+ 
+     function Rt() {
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L4)

```diff
-   44984: (PP, JP, RP) => {
+   44980: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L6-L12` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L6-L9) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L6-L12)

```diff
-       d: () => AP
-     });
-     let AP = !1
-   },
-   44543: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => yP
+       b: () => Ut,
+       e: () => ft,
+       i: () => et,
+       l: () => Gt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L14-L20` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L11-L14) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L14-L20)

```diff
-     var AP = RP(44547),
-       fP = RP(44553),
-       sP = RP(40997),
-       SP = RP(40968),
-       GP = RP(40988),
-       lP = RP(41835),
-       wP = RP(44570);
+     var Lt = ht(44768),
+       Rt = ht(42964),
+       At = ht(44897),
+       bt = ht(44804);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L22-L23` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L16-L17) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L22-L23)

```diff
-       get wrapU() {
-         return this._wrapU
+       get mF() {
+         return this._isDisposed
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L25-L26` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L19-L26) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L25-L26)

```diff
-       set wrapU(PP) {
-         this._wrapU = PP
+       constructor(tt, pt, ht) {
+         let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Ut = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Gt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           et = arguments.length > 7 ? arguments[7] : void 0,
+           kt = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, bt.c)(), tt && tt.bJ ? this._engine = tt.bJ().Vr() : this._engine = tt, this._updatable = ht, this._instanced = Ut, this._divisor = et || 1, this._label = kt, pt instanceof Lt.d ? (this._data = null, this._buffer = pt) … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L28-L29` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L28-L33) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L28-L29)

```diff
-       get wrapV() {
-         return this._wrapV
+       createVertexBuffer(tt, pt, ht, Lt, Rt) {
+         let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           bt = arguments.length > 6 ? arguments[6] : void 0;
+         const Ut = At ? pt : pt * Float32Array.BYTES_PER_ELEMENT,
+           et = Lt ? At ? Lt : Lt * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new Gt(this._engine, this, tt, this._updatable, !0, et, void 0 === Rt ? this._instanced : Rt, Ut, ht, void 0, void 0, !0, this._divisor || bt)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L31-L32` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L35-L36) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L31-L32)

```diff
-       set wrapV(PP) {
-         this._wrapV = PP
+       isUpdatable() {
+         return this._updatable
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L34-L35` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L38-L39) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L34-L35)

```diff
-       get coordinatesMode() {
-         return 0
+       getData() {
+         return this._data
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L37-L38` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L41-L42) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L37-L38)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
+       getBuffer() {
+         return this._buffer
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L40-L41` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L44-L45) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L40-L41)

```diff
-       set isCube(PP) {
-         this._texture && (this._texture.isCube = PP)
+       getStrideSize() {
+         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L43-L44` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L47-L49) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L43-L44)

```diff
-       get is3D() {
-         return !!this._texture && this._texture.is3D
+       create() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         !tt && this._buffer || (tt = tt || this._data, tt && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt), this._data = tt) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(tt, this._label), this._data = tt … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L46-L47` → after: `L51-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L51-L57) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L46-L47)

```diff
-       set is3D(PP) {
-         this._texture && (this._texture.is3D = PP)
+       _rebuild() {
+         if (this._data) this._buffer = null, this.create(this._data);
+         else {
+           if (!this._buffer) return;
+           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
+           Rt.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L49-L50` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L59-L60) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L49-L50)

```diff
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
+       update(tt) {
+         this.create(tt)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L52-L53` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L62-L64) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L52-L53)

```diff
-       set is2DArray(PP) {
-         this._texture && (this._texture.is2DArray = PP)
+       updateDirectly(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt, Lt ? pt : pt * Float32Array.BYTES_PER_ELEMENT, ht ? ht * this.byteStride : void 0), this._data = 0 === pt && void 0 === ht ? tt : null)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L55-L56` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L66-L67) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L58-L59` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L69-L70) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L58-L59)

```diff
-       static _IsRenderTargetWrapper(PP) {
-         return void 0 !== PP?.shareDepth
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L61-L62` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L72-L75) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L61-L62)

```diff
-       constructor(PP) {
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = wP.c.Zero(), this._cachedBaseSize = wP.c.Zero(), this._initialSamplingMode = 2, this._texture = IP. … [truncated]
+     }
+     class Gt {
+       get mF() {
+         return this._isDisposed
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L64-L65` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L77-L78) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       get instanceDivisor() {
+         return this._instanceDivisor
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L67-L69` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L80-L82) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       set instanceDivisor(tt) {
+         const pt = 0 != tt;
+         this._instanceDivisor = tt, pt !== this._instanced && (this._instanced = pt, this._computeHashCode())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L71-L74` → after: `L84-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L84-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L84-L119) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L71-L74)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
+       get _maxVerticesCount() {
+         const tt = this.getData();
+         return tt ? Array.isArray(tt) ? tt.length / (this.byteStride / 4) - this.byteOffset / 4 : (tt.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(tt, pt, ht, Lt, Rt, bt, mt, Tt, Ot, rt) {
+         let ft, Kt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+           it = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
+           qt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
+           ot = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
+         if (this._isDisposed = !1, this.engine = tt, "object" === typeof Lt && null !== Lt ? (ft = Lt.updatable ?? !1, Rt = Lt.postponeInternalCreation, bt = Lt.stride, mt = Lt.instanced, Tt = Lt.offset, Ot = Lt.size, rt = Lt.type, Kt = Lt.normalized ?? !1, it = Lt.useBytes ?? !1 … [truncated]
+           const tt = this.getData();
+           this.type = tt ? kt(tt) : Gt.FLOAT
+         } else this.type = rt;
+         const It = (0, At.p)(this.type);
+         it ? (this._size = Ot || (bt ? bt / It : et(ht)), this.byteStride = bt || this._buffer.byteStride || this._size * It, this.byteOffset = Tt || 0) : (this._size = Ot || bt || et(ht), this.byteStride = bt ? bt * It : this._buffer.byteStride || this._size * It, this.byteOffse … [truncated]
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L78-L79` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L122-L123) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       _computeHashCode() {
+         this.hashCode = (Gt._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L81-L82` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L125-L126) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L84-L86` → after: `L128-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L128-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L128-L157) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L84-L86)

```diff
-       updateSamplingMode(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(PP, this._texture, this._texture.generateMipMaps && JP)
+       getKind() {
+         return this._kind
+       }
+       isUpdatable() {
+         return this._buffer.isUpdatable()
+       }
+       getData() {
+         return this._buffer.getData()
+       }
+       getFloatData(tt, pt) {
+         const ht = this.getData();
+         return ht ? (0, At.m)(ht, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, tt, pt) : null
+       }
+       getBuffer() {
+         return this._buffer.getBuffer()
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L88-L89` → after: `L159-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L159-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L159-L170) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(tt) {
+         this._buffer.create(tt), this._alignBuffer()
+       }
+       update(tt) {
+         this._buffer.update(tt), this._alignBuffer()
+       }
+       updateDirectly(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._buffer.updateDirectly(tt, pt, void 0, ht), this._alignBuffer()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L92` → after: `L173-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L173-L178) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L92)

```diff
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       }
+       forEach(tt, pt) {
+         (0, At.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, tt, this.normalized, ((tt, ht) => {
+           for (let Lt = 0; Lt < this._size; Lt++) pt(tt[Lt], ht + Lt)
+         }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L95-L133` → after: `L182-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L182-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L182-L278) · [Before (L95-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L95-L133)

```diff
-     var gP, jP = RP(44574),
-       vP = RP(44430);
-     let yP = (() => {
-       var PP;
-       let JP, RP, wP, gP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP = IP,
-         cP = [],
-         FP = [],
-         kP = [],
-         qP = [],
-         eP = [],
-         dP = [],
-         KP = [],
-         BP = [],
-         QP = [],
-         CP = [],
-         MP = [],
- ... (23 more removed lines; see GitHub link above)
+ 
+     function et(tt) {
+       switch (tt) {
+         case Gt.UVKind:
+         case Gt.UV2Kind:
+         case Gt.UV3Kind:
+         case Gt.UV4Kind:
+         case Gt.UV5Kind:
+         case Gt.UV6Kind:
+           return 2;
+         case Gt.NormalKind:
+         case Gt.PositionKind:
+           return 3;
+         case Gt.ColorKind:
+         case Gt.ColorInstanceKind:
+         case Gt.MatricesIndicesKind:
+ ... (81 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L135-L136` → after: `L280-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L280-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L280-L294) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L135-L136)

```diff
-         get hasAlpha() {
-           return this._hasAlpha
+         const et = (tt, pt) => {
+           if (-1 !== this.thinInstanceIndex) {
+             const ht = tt._thinInstanceDataStorage.matrixData,
+               Rt = this.thinInstanceIndex << 4;
+             if (ht && ht.length > Rt) {
+               const tt = Lt.n.Matrix[0];
+               Lt.c.FromArrayToRef(ht, Rt, tt), Lt.s.TransformNormalToRef(pt, tt, pt)
+             }
+           }
+           let ht = tt.getWorldMatrix();
+           tt.nonUniformScaling && (Lt.n.Matrix[0].Jw(ht), ht = Lt.n.Matrix[0], ht.setTranslationFromFloats(0, 0, 0), ht.invert(), ht.transposeToRef(Lt.n.Matrix[1]), ht = Lt.n.Matrix[1]), Lt.s.TransformNormalToRef(pt, ht, pt)
+         };
+         if (tt && et(this.pickedMesh, ht), this.ray) {
+           const pt = Lt.n.ar[0].Jw(ht);
+           tt || et(this.pickedMesh, pt), Lt.s.Dot(pt, this.ray.direction) > 0 && ht.negateInPlace()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L138-L139` → after: `L296-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L296-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L296-L357) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L138-L139)

```diff
-         set getAlphaFromRGB(PP) {
-           this._getAlphaFromRGB !== PP && (this._getAlphaFromRGB = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
+         return ht.normalize(), ht
+       }
+       getTextureCoordinates() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt.l.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(tt)) return null;
+         const pt = this.pickedMesh.UUt();
+         if (!pt) return null;
+         const ht = this.pickedMesh.getVerticesData(tt);
+         if (!ht) return null;
+         let At = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId]),
+           bt = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId + 1]),
+           Ut = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId + 2]);
+         return At = At.scale(this.bu), bt = bt.scale(this.bv), Ut = Ut.scale(1 - this.bu - this.bv), new Lt.p(At.x + bt.x + Ut.x, At.y + bt.y + Ut.y)
+       }
+     }
+   },
+ ... (46 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L141-L142` → after: `L359-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L359-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L359-L680) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L141-L142)

```diff
-         get getAlphaFromRGB() {
-           return this._getAlphaFromRGB
+       }
+       getMSAARenderBuffer() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[tt] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       }
+     }
+   },
+   44738: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => qt
+     });
+     var Lt = ht(41258),
+       Rt = ht(44692),
+ ... (306 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L144-L145` → after: `L682-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L682-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L682-L694) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L144-L145)

```diff
-         set coordinatesIndex(PP) {
-           this._coordinatesIndex !== PP && (this._coordinatesIndex = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
+       }
+       _rebuildInternalTextures() {
+         const tt = this._internalTexturesCache.slice();
+         for (const pt of tt) pt._rebuild()
+       }
+       _rebuildRenderTargetWrappers() {
+         const tt = this._renderTargetWrapperCache.slice();
+         for (const pt of tt) pt.textures?.some((tt => 15 === tt.source)) || pt._rebuild()
+       }
+       _rebuildEffects() {
+         for (const tt in this._compiledEffects) {
+           const pt = this._compiledEffects[tt];
+           pt._pipelineContext = null, pt._prepareEffect()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L147-L148` → after: `L696-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L696-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L696-L741) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L147-L148)

```diff
-         get coordinatesIndex() {
-           return this._coordinatesIndex
+         Rt.b.ResetCache()
+       }
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
+       }
+       _flagContextRestored() {
+         bt.c.Warn(this.name + " context successfully restored."), this.Hr.notifyObservers(this), this._contextWasLost = !1
+       }
+       _restoreEngineAfterContextLost(tt) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const pt = this._depthCullingState.depthTest,
+             ht = this._depthCullingState.depthFunc,
+             Lt = this._depthCullingState.depthMask,
+             Rt = this._stencilState.stencilTest;
+           tt(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = pt, this._depthCullingState.depthFunc = ht, this._depthCullingState.depthMask = Lt, this._stencilState.stencilTest = Rt, this._flagContextRestored()
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L150-L151` → after: `L743-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L743-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L743-L773) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L150-L151)

```diff
-         set coordinatesMode(PP) {
-           this._coordinatesMode !== PP && (this._coordinatesMode = PP, this._scene && this._scene.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
+         return this._emptyCubeTexture
+       }
+       set framebufferDimensionsObject(tt) {
+         this._framebufferDimensionsObject = tt
+       }
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(tt) {
+         if (!tt) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const pt = this._activeRenderLoops.indexOf(tt);
+         pt >= 0 && (this._activeRenderLoops.splice(pt, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L153-L154` → after: `L775-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L775-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L775-L796) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L153-L154)

```diff
-         get coordinatesMode() {
-           return this._coordinatesMode
+       }
+       gC() {
+         this.onBeginFrameObservable.notifyObservers(this)
+       }
+       Xm() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+       set maxFPS(tt) {
+         this._maxFPS = tt, void 0 !== tt && (this._minFrameTime = tt <= 0 ? Number.MAX_VALUE : 1e3 / tt)
+       }
+       _isOverFrameTime(tt) {
+         if (!tt || void 0 === this._maxFPS) return !1;
+         const pt = tt - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L156-L157` → after: `L798-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L798-L804) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L156-L157)

```diff
-         get wrapU() {
-           return this._wrapU
+       }
+       _renderLoop(tt) {
+         this._processFrame(tt), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let tt = 0; tt < this._activeRenderLoops.length; tt++) {
+           (0, this._activeRenderLoops[tt])()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L159-L184` → after: `L806-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L806-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L806-L943) · [Before (L159-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L159-L184)

```diff
-         set wrapU(PP) {
-           this._wrapU = PP
-         }
-         get wrapV() {
-           return this._wrapV
-         }
-         set wrapV(PP) {
-           this._wrapV = PP
-         }
-         get isCube() {
-           return this._texture ? this._texture.isCube : this._isCube
-         }
-         set isCube(PP) {
-           this._texture ? this._texture.isCube = PP : this._isCube = PP
-         }
-         get is3D() {
- ... (10 more removed lines; see GitHub link above)
+       }
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(tt, pt) {
+         return it(tt, pt)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Er = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.E … [truncated]
+       }
+       runRenderLoop(tt) {
+         -1 === this._activeRenderLoops.indexOf(tt) && (this._activeRenderLoops.push(tt), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+ ... (122 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L186-L187` → after: `L945-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L945-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L945-L1026) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L186-L187)

```diff
-         get gammaSpace() {
-           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
+         return Bt
+       }
+       _rebuildBuffers() {
+         for (const tt of this._uniformBuffers) tt._rebuildAfterContextLost()
+       }
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
+       }
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, ft.g)() ? document : null
+       }
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
+       }
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
+ ... (66 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L189-L195` → after: `L1028-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1028-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1028-L1045) · [Before (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L189-L195)

```diff
-         set gammaSpace(PP) {
-           if (this._texture) {
-             if (this._texture._gammaSpace === PP) return;
-             this._texture._gammaSpace = PP
-           } else {
-             if (this._gammaSpace === PP) return;
-             this._gammaSpace = PP
+         if ((0, ft.l)() && (0, ft.g)())
+           if (this._renderingCanvas) {
+             const ht = this._renderingCanvas.getBoundingClientRect?.();
+             tt = this._renderingCanvas.clientWidth || ht?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, pt = this._renderingCanvas.clientHeight || ht?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
+           } else tt = window.innerWidth, pt = window.innerHeight;
+         else tt = this._renderingCanvas ? this._renderingCanvas.width : 100, pt = this._renderingCanvas ? this._renderingCanvas.height : 100;
+         this.setSize(tt / this._hardwareScalingLevel, pt / this._hardwareScalingLevel, ht)
+       }
+       setSize(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (!this._renderingCanvas) return !1;
+         if (tt |= 0, pt |= 0, !ht && this._renderingCanvas.width === tt && this._renderingCanvas.height === pt) return !1;
+         if (this._renderingCanvas.width = tt, this._renderingCanvas.height = pt, this.scenes) {
+           for (let tt = 0; tt < this.scenes.length; tt++) {
+             const pt = this.scenes[tt];
+             for (let tt = 0; tt < pt.cameras.length; tt++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L197-L209` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1047) · [Before (L197-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L197-L209)

```diff
-           this.YM()?.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this)))
-         }
-         get isRGBD() {
-           return null != this._texture && this._texture._isRGBD
-         }
-         set isRGBD(PP) {
-           PP !== this.isRGBD && (this._texture && (this._texture._isRGBD = PP), this.YM()?.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))))
-         }
-         get noMipmap() {
-           return !1
-         }
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L211-L230` → after: `L1049-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1049-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1049-L1144) · [Before (L211-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L211-L230)

```diff
-         set lodGenerationOffset(PP) {
-           this._texture && (this._texture._lodGenerationOffset = PP)
-         }
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
-         }
-         set lodGenerationScale(PP) {
-           this._texture && (this._texture._lodGenerationScale = PP)
-         }
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
-         }
-         set linearSpecularLOD(PP) {
-           this._texture && (this._texture._linearSpecularLOD = PP)
-         }
-         get irradianceTexture() {
- ... (4 more removed lines; see GitHub link above)
+         return !0
+       }
+       createRawTexture(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       createRawCubeTexture(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       createRawTexture3D(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       createRawTexture2DArray(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       _sharedInit(tt) {
+         this._renderingCanvas = tt
+ ... (80 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L232-L233` → after: `L1146-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1146-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1146-L1208) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L232-L233)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, lP.e)()), this._uid
+       }
+       static GetCompatibleTextureLoader(tt, pt) {
+         return null
+       }
+     }
+     qt._RenderPassIdCounter = 0, qt._RescalePostProcessFactory = null, qt.CollisionsEpsilon = .001, qt.QueueNewFrame = it
+   },
+   44701: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     class Lt {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+ ... (47 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L235-L236` → after: `L1210-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1210-L1230) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L235-L236)

```diff
-         toString() {
-           return this.name
+         Rt.forEach(((tt, pt) => {
+           At[tt] = pt
+         }));
+         for (const kt of Gt.getAttributes(this, bt)) Ut.push(kt)
+       }
+       dispose() {
+         this._uniforms = {}, this._isDisposed = !0
+       }
+       _cacheMatrix(tt, pt) {
+         const ht = this._valueCache[tt],
+           Lt = pt.updateFlag;
+         if (void 0 !== ht && ht === Lt) return !1;
+         const Rt = pt.bUt();
+         let At = this._matrixValueCache[tt];
+         if (void 0 !== ht && null !== ht && void 0 !== At) {
+           let pt = !0;
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L238-L239` → after: `L1232-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1232-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1232-L1435) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L238-L239)

```diff
-         getClassName() {
-           return "BaseTexture"
+         return void 0 === At && (At = this._matrixValueCache[tt] = new Float32Array(16)), At.set(Rt), this._valueCache[tt] = Lt, !0
+       }
+       _cacheFloat2(tt, pt, ht) {
+         let Lt = this._valueCache[tt];
+         if (!Lt || 2 !== Lt.length) return Lt = [pt, ht], this._valueCache[tt] = Lt, !0;
+         let Rt = !1;
+         return Lt[0] !== pt && (Lt[0] = pt, Rt = !0), Lt[1] !== ht && (Lt[1] = ht, Rt = !0), Rt
+       }
+       _cacheFloat3(tt, pt, ht, Lt) {
+         let Rt = this._valueCache[tt];
+         if (!Rt || 3 !== Rt.length) return Rt = [pt, ht, Lt], this._valueCache[tt] = Rt, !0;
+         let At = !1;
+         return Rt[0] !== pt && (Rt[0] = pt, At = !0), Rt[1] !== ht && (Rt[1] = ht, At = !0), Rt[2] !== Lt && (Rt[2] = Lt, At = !0), At
+       }
+       _cacheFloat4(tt, pt, ht, Lt, Rt) {
+         let At = this._valueCache[tt];
+ ... (188 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L241-L242` → after: `L1437-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1437-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1437-L1439) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L241-L242)

```diff
-         set onDispose(PP) {
-           this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
+         if (!pt.getShaderParameter(At, pt.COMPILE_STATUS)) {
+           const ht = pt.getShaderInfoLog(At);
+           if (ht) throw tt.fragmentCompilationError = ht, new Error("FRAGMENT SHADER " + ht)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L244-L245` → after: `L1441-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1441-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1441-L1448) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L244-L245)

```diff
-         get isBlocking() {
-           return !0
+         const ht = Lt.getProgramInfoLog(bt);
+         if (ht) throw tt.programLinkError = ht, new Error(ht)
+       }
+       if (ht) {
+         Lt.validateProgram(bt);
+         if (!Lt.getProgramParameter(bt, Lt.VALIDATE_STATUS)) {
+           const pt = Lt.getProgramInfoLog(bt);
+           if (pt) throw tt.programValidationError = pt, new Error(pt)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L247-L248` → after: `L1450-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1450-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1450-L1509) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L247-L248)

```diff
-         get loadingError() {
-           return this._loadingError
+       }
+       Lt.deleteShader(Rt), Lt.deleteShader(At), tt.vertexShader = void 0, tt.fragmentShader = void 0, tt.onCompiled && (tt.onCompiled(), tt.onCompiled = void 0)
+     }
+ 
+     function ft(tt, pt, ht, Lt, Rt, At, bt, Gt, mt) {
+       let Tt = arguments.length > 10 ? arguments[10] : void 0,
+         Ot = arguments.length > 11 ? arguments[11] : void 0,
+         rt = arguments.length > 12 ? arguments[12] : void 0;
+       const ft = Ut(tt.context);
+       Ot || (Ot = ft.createRawShaderProgramInjection ?? et), rt || (rt = ft.createShaderProgramInjection ?? kt);
+       const Kt = tt;
+       Kt.program = Lt ? Ot(Kt, pt, ht, Kt.context, mt) : rt(Kt, pt, ht, Gt, Kt.context, mt), Kt.program.__SPECTOR_rebuildProgram = bt, Tt()
+     }
+ 
+     function Kt(tt, pt, ht, Lt, At, bt) {
+       return it((0, Rt.e)(tt, ht, Lt), pt, At, bt)
+ ... (44 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L250-L251` → after: `L1511-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1511-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1511-L1537) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L250-L251)

```diff
-         get errorObject() {
-           return this._errorObject
+         return tt
+       }
+     }
+     const kt = /(flat\s)?\s*varying\s*.*/;
+     class mt {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       attributeProcessor(tt) {
+         return tt.replace("attribute", "in")
+       }
+       varyingCheck(tt, pt) {
+         return kt.test(tt)
+       }
+       varyingProcessor(tt, pt) {
+         return tt.replace("varying", pt ? "in" : "out")
+ ... (11 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L253-L255` → after: `L1539-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1539-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1539-L1637) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L253-L255)

```diff
-         constructor(JP) {
-           let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, AP.l)(this, cP), (0, AP.l)(this, FP, void 0)), this.name = ((0, AP.l)(this, kP), (0, AP.l)(this, qP, void 0)), this.displayName = ((0, AP.l)(this, eP), (0, AP.l)(this, dP, void 0)), this.metadata = ((0, AP.l)(this, KP), (0, AP.l)(this,  … [truncated]
+         return tt
+       }
+     }
+     var Tt = ht(44762),
+       Ot = ht(44771),
+       rt = ht(44773),
+       ft = ht(44681),
+       Kt = ht(44714),
+       it = ht(44704),
+       qt = ht(44782),
+       ot = ht(44750);
+     class It {}
+     class Qt extends At.b {
+       get name() {
+         return this._name
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L257-L258` → after: `L1639-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1639-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1639-L1655) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L257-L258)

```diff
-         YM() {
-           return this._scene
+         this._sharedInit(At), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== ht.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = ht.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let Rt = 0; Rt < this._caps.maxVertexAttribs; Rt++) this._currentBufferPointers[Rt] = new It;
+         this._shaderProcessor = this.Mf > 1 ? new mt : new et;
+         const bt = `Babylon.js v${Qt.Version}`;
+         Ut.c.Log(bt + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", bt);
+         const Gt = (0, Rt.y)(this._gl);
+         Gt.validateShaderPrograms = this.validateShaderPrograms, Gt.parallelShaderCompile = this._caps.parallelShaderCompile
+       }
+       _clearEmptyResources() {
+         this._dummyFramebuffer = null, super._clearEmptyResources()
+       }
+       _getShaderProcessingContext(tt) {
+         return null
+       }
+       areAllEffectsReady() {
+         for (const tt in this._compiledEffects) {
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L260-L261` → after: `L1657-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1657-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1657-L1733) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L260-L261)

```diff
-         _getEngine() {
-           return this._engine
+         return !0
+       }
+       _initGLContext() {
+         this._caps = {
+           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
+           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
+           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
+           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
+           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
+           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
+           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
+           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
+           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
+           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
+           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
+           shaderFloatPrecision: 0,
+ ... (61 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L263-L264` → after: `L1735-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1735-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1735-L1738) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L263-L264)

```diff
-         getTextureMatrix() {
-           return SP.d.IdentityReadOnly
+         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
+         else {
+           const tt = this._gl.getExtension("WEBGL_depth_texture");
+           null != tt && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = tt.UNSIGNED_INT_24_8_WEBGL)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L266-L267` → after: `L1740-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1740-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1740-L1744) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L266-L267)

```diff
-         getReflectionTextureMatrix() {
-           return SP.d.IdentityReadOnly
+         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
+         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
+         else {
+           const tt = this._gl.getExtension("OES_vertex_array_object");
+           null != tt && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = tt.createVertexArrayOES.bind(tt), this._gl.bindVertexArray = tt.bindVertexArrayOES.bind(tt), this._gl.deleteVertexArray = tt.deleteVertexArrayOES.bind(tt))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L269-L270` → after: `L1746-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1746-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1746-L1749) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L269-L270)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
+         else {
+           const tt = this._gl.getExtension("ANGLE_instanced_arrays");
+           null != tt ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = tt.drawArraysInstancedANGLE.bind(tt), this._gl.drawElementsInstanced = tt.drawElementsInstancedANGLE.bind(tt), this._gl.vertexAttribDivisor = tt.vertexAttribDivisorANGLE.bind(tt)) : this._caps … [truncated]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L272-L273` → after: `L1751-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1751-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1751-L1759) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L272-L273)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         if (this._gl.getShaderPrecisionFormat) {
+           const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
+             pt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
+           if (tt && pt && (this._caps.highPrecisionShaderSupported = 0 !== tt.precision && 0 !== pt.precision, this._caps.shaderFloatPrecision = Math.min(tt.precision, pt.precision)), !this._shouldUseHighPrecisionShader) {
+             const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
+               pt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
+             tt && pt && (this._caps.shaderFloatPrecision = Math.min(tt.precision, pt.precision))
+           }
+           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L275-L277` → after: `L1761-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1761-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1761-L1764) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L275-L277)

```diff
-         scale(PP) {}
-         get canRescale() {
-           return !1
+         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
+         else {
+           const tt = this._gl.getExtension("EXT_blend_minmax");
+           null != tt && (this._caps.blendMinMax = !0, this._gl.MAX = tt.MAX_EXT, this._gl.MIN = tt.MIN_EXT)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L279-L286` → after: `L1766-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1766-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1766-L1778) · [Before (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L279-L286)

```diff
-         _getFromCache(PP, JP, RP, AP, fP, sP) {
-           const SP = this._getEngine();
-           if (!SP) return null;
-           const GP = SP._getUseSRGBBuffer(!!fP, JP),
-             lP = SP.getLoadedTexturesCache();
-           for (let wP = 0; wP < lP.length; wP++) {
-             const SP = lP[wP];
-             if ((void 0 === fP || GP === SP._useSRGBBuffer) && (void 0 === AP || AP === SP.invertY) && SP.url === PP && SP.generateMipMaps === !JP && (!RP || RP === SP.samplingMode) && (void 0 === sP || sP === SP.isCube)) return SP.incrementReferences(), SP
+         if (!this._caps.supportSRGBBuffers) {
+           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+             SRGB: WebGL2RenderingContext.SRGB,
+             SRGB8: WebGL2RenderingContext.SRGB8,
+             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
+           };
+           else {
+             const tt = this._gl.getExtension("EXT_sRGB");
+             null != tt && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+               SRGB: tt.SRGB_EXT,
+               SRGB8: tt.SRGB_ALPHA_EXT,
+               SRGB8_ALPHA8: tt.SRGB_ALPHA_EXT
+             })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L288-L343` → after: `L1780-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1780-L1782) · [Before (L288-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L288-L343)

```diff
-           return null
-         }
-         _rebuild() {}
-         clone() {
-           return null
-         }
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const PP = this.YM();
-           PP && PP.markAllMaterialsAsDirty(1)
-         }
- ... (40 more removed lines; see GitHub link above)
+           if (this._creationOptions) {
+             const tt = this._creationOptions.forceSRGBBufferSupportState;
+             void 0 !== tt && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && tt)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L346-L350` → after: `L1785-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1785-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1785-L1816) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L346-L350)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
-         }
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
+         for (let ht = 0; ht < this._maxSimultaneousTextures; ht++) this._nextFreeTextureSlots.push(ht);
+         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
+       }
+       _initFeatures() {
+         this._features = {
+           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
+           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
+           supportDepthStencilTexture: 1 !== this._webGLVersion,
+           supportShadowSamplers: 1 !== this._webGLVersion,
+           uniformBufferHardCheckMatrix: !1,
+           allowTexturePrefiltering: 1 !== this._webGLVersion,
+           trackUbosInFrame: !1,
+           checkUbosContentBeforeUpload: !1,
+           supportCSM: 1 !== this._webGLVersion,
+           basisNeedsPOT: 1 === this._webGLVersion,
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L352-L353` → after: `L1818-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1818-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1818-L1838) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L352-L353)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+       }
+       get Mf() {
+         return this._webGLVersion
+       }
+       getClassName() {
+         return "ThinEngine"
+       }
+       _prepareWorkingCanvas() {
+         if (this._workingCanvas) return;
+         this._workingCanvas = this.createCanvas(1, 1);
+         const tt = this._workingCanvas.getContext("2d");
+         tt && (this._workingContext = tt)
+       }
+       getInfo() {
+         return this.getGlInfo()
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L355-L361` → after: `L1840-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1840-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1840-L1863) · [Before (L355-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L355-L361)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const PP = this._scene.textures.indexOf(this);
-             if (PP >= 0 && this._scene.textures.splice(PP, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const PP = this._parentContainer.textures.indexOf(this);
-               PP > -1 && this._parentContainer.textures.splice(PP, 1), this._parentContainer = null
+       }
+       extractDriverInfo() {
+         const tt = this.getGlInfo();
+         return tt && tt.renderer ? tt.renderer : ""
+       }
+       getRenderWidth() {
+         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
+       }
+       getRenderHeight() {
+         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
+       }
+       clear(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const At = this.stencilStateComposer.useStencilGlobalOnly;
+         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = At;
+ ... (8 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L364` → after: `L1866-L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1866-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L1866-L4409) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L364)

```diff
-           this.PU.notifyObservers(this), this.PU.clear(), this.metadata = null, super.dispose()
+           pt && (this._gl.clearColor(tt.r, tt.g, tt.b, void 0 !== tt.a ? tt.a : 1), bt |= this._gl.COLOR_BUFFER_BIT)
+         }
+         ht && (this.RUt ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), bt |= this._gl.DEPTH_BUFFER_BIT), Lt && (this._gl.clearStencil(Rt), bt |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(bt)
+       }
+       _clearColorAttachment(tt, pt, ht, Lt) {
+         if ((0, qt.g)(ht)) {
+           const ht = (0, qt.h)(Lt),
+             Rt = ht ? Qt._TempClearColorUint32 : Qt._TempClearColorInt32;
+           return Rt[0] = pt.r, Rt[1] = pt.g, Rt[2] = pt.b, Rt[3] = pt.a, void(ht ? this._gl.clearBufferuiv(this._gl.COLOR, tt, Rt) : this._gl.clearBufferiv(this._gl.COLOR, tt, Rt))
+         }
+         Qt._TempClearColorFloat32[0] = pt.r, Qt._TempClearColorFloat32[1] = pt.g, Qt._TempClearColorFloat32[2] = pt.b, Qt._TempClearColorFloat32[3] = pt.a, this._gl.clearBufferfv(this._gl.COLOR, tt, Qt._TempClearColorFloat32)
+       }
+       _viewport(tt, pt, ht, Lt) {
+         tt === this._viewportCached.x && pt === this._viewportCached.y && ht === this._viewportCached.z && Lt === this._viewportCached.w || (this._viewportCached.x = tt, this._viewportCached.y = pt, this._viewportCached.z = ht, this._viewportCached.w = Lt, this._gl.viewport(tt, p … [truncated]
+       }
+       Xm() {
+ ... (2528 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L367-L377` → after: `L4412-L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4412-L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L4412-L7624) · [Before (L367-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L367-L377)

```diff
-           let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !PP) return null;
-           const JP = jP.d.Serialize(this);
-           return jP.d.AppendSerializedAnimations(this, JP), JP
-         }
-         static WhenAllReady(PP, JP) {
-           let RP = PP.length;
-           if (0 !== RP)
-             for (let AP = 0; AP < PP.length; AP++) {
-               const fP = PP[AP];
-               if (fP.isReady()) 0 === --RP && JP();
+           return Qt.d.Serialize(this)
+         }
+         _bind(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
+             ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
+             Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
+           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
+         }
+       }, (() => {
+         const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
+           kind: "field",
+           name: "_globalHue",
+           static: !1,
+           private: !1,
+           access: {
+ ... (3197 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L379-L382` → after: `L7626-L7631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L7626-L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L7626-L7631) · [Before (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L379-L382)

```diff
-                 const PP = fP.onLoadObservable;
-                 PP ? PP.addOnce((() => {
-                   0 === --RP && JP()
-                 })) : 0 === --RP && JP()
+                 const tt = {
+                   evt: ht,
+                   clickInfo: Rt,
+                   timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, bt, Rt, Lt), wt.DoubleClickDelay)
+                 };
+                 this._delayedClicks[bt] = tt
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L384` → after: `L7633-L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR7633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L7633-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L7633-L8912) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L384)

```diff
-             } else JP()
+               let et = tt.hasSpecificMask(Yt.b.POINTERDOUBLETAP) || pt.hasSpecificMask(Yt.b.POINTERDOUBLETAP);
+               !et && Bt.HasSpecificTrigger(6) && (At = this._initActionManager(At, Rt), At && (et = At.hasSpecificTrigger(6))), et && (bt === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < wt.DoubleClickDelay && !this._doubleClickOccured ? (Rt.has … [truncated]
+             }
+           }
+           Ut || Lt(Rt, this._currentPickResult)
+         }, this._onPointerMove = tt => {
+           if (this._updatePointerPosition(tt), this._latestPointerMoveEvents.set(tt.pointerId, {
+               event: tt,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > wt.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > wt.DragMovementThreshold), At.isPointerLo … [truncated]
+           if (!Rt.cameraToUseForPointers && !Rt.activeCamera) return;
+           if (Rt.skipPointerMovePicking) return void this._processPointerMove(new Ot.c, tt);
+           this._ensurePointerMovePredicate();
+ ... (1264 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L386-L387` → after: `L8914-L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L8914-L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L8914-L8925) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L386-L387)

```diff
-         static _IsScene(PP) {
-           return "Scene" === PP.getClassName()
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = At, this._skipEvaluateActiveMeshesCompletely = tt, Lt)
+               for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
+             pt && pt()
+           } else ht && ht("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let tt = 0; tt < this.meshes.length; tt++) {
+           const pt = this.meshes[tt];
+           pt._internalAbstractMeshDataInfo && (pt._internalAbstractMeshDataInfo._isActive = !1)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L389-L643` → after: `L8927-L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR8927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L8927-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L8927-L8943) · [Before (L389-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L389-L643)

```diff
-       }, (() => {
-         const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(NP[Symbol.metadata] ?? null) : void 0;
-         JP = [(0, fP.F)()], RP = [(0, fP.F)()], wP = [(0, fP.F)()], gP = [(0, fP.F)()], vP = [(0, fP.F)("hasAlpha")], yP = [(0, fP.F)("getAlphaFromRGB")], zP = [(0, fP.F)()], pP = [(0, fP.F)("coordinatesIndex")], xP = [(0, fP.F)()], LP = [(0, fP.F)("coordinatesMode")], HP = [(0,  … [truncated]
-           kind: "getter",
-           name: "wrapU",
-           static: !1,
-           private: !1,
-           access: {
-             has: PP => "wrapU" in PP,
-             get: PP => PP.wrapU
-           },
-           metadata: sP
-         }, null, cP), (0, AP.j)(PP, null, ZP, {
-           kind: "getter",
-           name: "wrapV",
-           static: !1,
- ... (239 more removed lines; see GitHub link above)
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+           const tt = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const pt of tt) pt.objectRenderer._unfreezeActiveMeshes()
+         } else
+           for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
+         return this._activeMeshesFrozen = !1, this
+       }
+       _executeActiveContainerCleanup(tt) {
+         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => tt.dispose()))
+       }
+       _evaluateActiveMeshes() {
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
+         if (this._activeMeshesFrozen && this._activeMeshes.length) {
+           if (!this._skipEvaluateActiveMeshesCompletely) {
+             const tt = this._activeMeshes.length;
+             for (let pt = 0; pt < tt; pt++) {
+ ... (1 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L645-L656` → after: `L8945-L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L8945-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L8945-L8973) · [Before (L645-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L645-L656)

```diff
-           },
-           metadata: sP
-         }, SJ, GJ), (0, AP.j)(null, null, iP, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: PP => "invertZ" in PP,
-             get: PP => PP.invertZ,
-             set: (PP, JP) => {
-               PP.invertZ = JP
+           }
+           if (this._activeParticleSystems) {
+             const tt = this._activeParticleSystems.length;
+             for (let pt = 0; pt < tt; pt++) this._activeParticleSystems.data[pt].animate()
+           }
+           return void this._renderingManager.resetSprites()
+         }
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let Rt = 0, At = this._beforeEvaluateActiveMeshStage; Rt < At.length; Rt++) {
+           At[Rt].action()
+         }
+         const tt = this.getActiveMeshCandidates(),
+           pt = tt.length,
+           ht = xt.b.Enabled,
+           Lt = this.customLODSelector;
+ ... (13 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L658-L669` → after: `L8975-L9054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L8975-L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L8975-L9054) · [Before (L658-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L658-L669)

```diff
-           },
-           metadata: sP
-         }, lJ, wJ), (0, AP.j)(null, null, WP, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: PP => "lodLevelInAlpha" in PP,
-             get: PP => PP.lodLevelInAlpha,
-             set: (PP, JP) => {
-               PP.lodLevelInAlpha = JP
+           }
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let tt = 0; tt < this.eW.length; tt++) {
+             const pt = this.eW[tt];
+             if (!pt.isStarted() || !pt.emitter) continue;
+             const ht = pt.emitter;
+             ht.position && !ht.isEnabled() || (this._activeParticleSystems.push(pt), pt.animate(), this._renderingManager.dispatchParticles(pt))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(tt) {
+         this._skeletonsEnabled && tt.skeleton && (this._activeSkeletons.pushNoDuplicate(tt.skeleton) && (tt.skeleton.prepare(), this._activeBones.addCount(tt.skeleton.bones.length, !1)), tt.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(tt) && this.frameG … [truncated]
+       }
+ ... (64 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L671-L682` → after: `L9056-L9062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9056-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9056-L9062) · [Before (L671-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L671-L682)

```diff
-           },
-           metadata: sP
-         }, IJ, gJ), (0, AP.j)(null, null, oP, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: PP => "isRenderTarget" in PP,
-             get: PP => PP.isRenderTarget,
-             set: (PP, JP) => {
-               PP.isRenderTarget = JP
+             pt && tt && (pt.renderList.data = tt, pt.renderList.length = tt.length), Lt.j.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const pt = this.getBoundingBoxRenderer?.();
+             pt && !tt && (tt = pt.renderList.length > 0 ? pt.renderList.data.slice() : [], tt.length = pt.renderList.length);
+             for (let tt = 0, ht = this._cameraDrawRenderTargetStage; tt < ht.length; tt++) {
+               At = ht[tt].action(this.activeCamera) || At
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L684-L735` → after: `L9064-L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9064-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9064-L9085) · [Before (L684-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L684-L735)

```diff
-           },
-           metadata: sP
-         }, jJ, vJ), sP && Object.defineProperty(PP, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: sP
-         })
-       })(), PP.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, PP
-     })();
-     (gP = yP.prototype).forceSphericalPolynomialsRecompute ?? (gP.forceSphericalPolynomialsRecompute = (0, vP.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(yP.prototype, "sphericalPolynomial") || Object.defineProperty(yP.prototype, "sph … [truncated]
-   },
-   45023: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => nP,
-       h: () => HP
- ... (36 more removed lines; see GitHub link above)
+             pt && tt && (pt.renderList.data = tt, pt.renderList.length = tt.length)
+           }
+           this._intermediateRendering = !1
+         }
+         At && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || tt._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let Lt = 0, Ut = this._beforeCameraDrawStage; Lt < Ut.length; Lt++) {
+           Ut[Lt].action(this.activeCamera)
+         }
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const bt = Rt.snapshotRendering && 1 === Rt.snapshotRenderingMode;
+         bt && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !bt), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let Lt = 0, Ut = this._afterCameraDrawStage; Lt < Ut.length; Lt++) {
+           Ut[Lt].action(this.activeCamera)
+         }
+         if (this.postProcessManager && !tt._multiviewTexture) {
+           const pt = tt.outputRenderTarget ? tt.outputRenderTarget.renderTarget : void 0;
+ ... (6 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L737-L849` → after: `L9087-L9111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9087-L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9087-L9111) · [Before (L737-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L737-L849)

```diff
-       return sP.toDataURL("image/png")
-     }
- 
-     function zP(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const AP = PP.getInternalTexture();
-       if (!AP) return null;
-       const fP = PP._readPixelsSync(JP, RP);
-       return fP ? yP(fP, PP.getSize(), AP.invertY) : null
-     }
-     async function pP(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const AP = PP.getInternalTexture();
-       if (!AP) return null;
- ... (97 more removed lines; see GitHub link above)
+       _processSubCameras(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === tt.cameraRigMode || tt._renderingMultiview) return tt._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(tt, void 0, pt), void this.onAfterRenderCameraObservable.notifyObservers(tt);
+         if (tt._useMultiviewToSingleView) this._renderMultiviewToSingleView(tt);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(tt);
+           for (let pt = 0; pt < tt._rigCameras.length; pt++) this._renderForCamera(tt._rigCameras[pt], tt)
+         }
+         this._activeCamera = tt, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(tt)
+       }
+       _checkIntersections() {
+         for (let tt = 0; tt < this._meshesForIntersections.length; tt++) {
+           const pt = this._meshesForIntersections.data[tt];
+           if (pt.actionManager)
+             for (let tt = 0; pt.actionManager && tt < pt.actionManager.actions.length; tt++) {
+               const ht = pt.actionManager.actions[tt];
+ ... (9 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L854-L888` → after: `L9171-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9171-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9171-L9189) · [Before (L854-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L854-L888)

```diff
-           updateURL(PP) {
-             let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               RP = arguments.length > 2 ? arguments[2] : void 0,
-               AP = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.YM().markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = PP), this.url = PP, this._buffer = JP, this._forcedExtension = AP, this.delayLoadState = 4;
-             const fP = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               fP ? fP() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), RP && RP()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const PP = this.YM();
-             if (!PP) return;
-             let JP = this.url;
-             !JP && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (JP = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(JP, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           Lt.j.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let ht = 0, Lt = this._beforeClearStage; ht < Lt.length; ht++) {
+           Lt[ht].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const pt = this.getActiveMeshCandidates(),
+             ht = pt.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let tt = 0; tt < ht; tt++) {
+                 const ht = pt.data[tt];
+                 ht._internalAbstractMeshDataInfo._wasActiveLastFrame && ht.computeWorldMatrix()
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L890-L900` → after: `L9191-L9202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9191-L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9191-L9202) · [Before (L890-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L890-L900)

```diff
-             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = SP.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = SP.d.Zero());
-             const RP = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
-               case PP.PLANAR_MODE:
-                 SP.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
-                 break;
-               case PP.PROJECTION_MODE: {
-                 SP.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-                 const PP = JP.getProjectionMatrix();
-                 this._cachedReflectionProjectionMatrixId = PP.updateFlag, PP.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
-                 break
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let Lt = 0; Lt < ht; Lt++) {
+               const ht = pt.data[Lt];
+               ht._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, ht.isBlocked || (this._totalVertices.addCount(ht.getTotalVertices(), !1), ht.isReady() && ht.isEnabled() && !ht.sm.hasAZeroComponent && (ht.computeWorldMatrix(tt), ht.actionManager && ht.actionManager.hasSpe … [truncated]
+             }
+             if (this.particlesEnabled)
+               for (let tt = 0; tt < this.eW.length; tt++) {
+                 const pt = this.eW[tt];
+                 if (!pt.isStarted() || !pt.emitter) continue;
+                 const ht = pt.emitter;
+                 ht.position && !ht.isEnabled() || (this._activeParticleSystems.push(pt), pt.animate())
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L902-L903` → after: `L9204-L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9204-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9204-L9252) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L902-L903)

```diff
-               default:
-                 SP.d.IdentityToRef(this._cachedReflectionTextureMatrix)
+           }
+         }
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, tt._shouldRender()) {
+           if (this._renderId++, this.activeCamera = pt, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), tt.render(ht, Lt)
+         }
+         this._intermediateRendering = !1
+       }
+       render() {
+         let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (33 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L905` → after: `L9254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9254) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L905)

```diff
-             return RP && JP.markAllMaterialsAsDirty(1, (PP => PP.hasTexture(this))), this._cachedReflectionTextureMatrix
+             Lt.j.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L907-L922` → after: `L9256-L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9256-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9256-L9258) · [Before (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L907-L922)

```diff
-           clone() {
-             const JP = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
-             };
-             return LP.d.Clone((() => new PP(this._texture ? this._texture.url : null, this.YM(), JP)), this)
+           this._engine.currentRenderPassId = tt?.renderPassId ?? 0, this.activeCamera = tt, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let pt = 0, ht = this._beforeClearStage; pt < ht.length; pt++) {
+             ht[pt].action()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L924-L935` → after: `L9260-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9260-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9260-L9262) · [Before (L924-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L924-L935)

```diff
-           serialize() {
-             const JP = this.name;
-             PP.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
-             const RP = super.serialize(PP._SerializeInternalTextureUniqueId);
-             if (!RP) return null;
-             if (PP.SerializeBuffers || PP.ForceSerializeBuffers)
-               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) RP.base64String = this._buffer, RP.name = RP.name.replace("data:", "");
-               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
-               const PP = this.mimeType || "image/png";
-               RP.base64String = `data:${PP};base64,${(0,vP.i)(this._buffer)}`
-             } else(PP.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (RP.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? zP(this) : pP(this));
-             return RP.invertY = this._invertY, RP.samplingMode = this.samplingMode, RP._creationFlags = this._creationFlags, RP._useSRGBBuffer = this._useSRGBBuffer, PP._SerializeInternalTextureUniqueId && (RP.internalTextureUniqueId = this._texture?.uniqueId), RP.internalTexture … [truncated]
+           this._clearFrameBuffer(this.activeCamera);
+           for (let pt = 0, ht = this._gatherRenderTargetsStage; pt < ht.length; pt++) {
+             ht[pt].action(this._renderTargets)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L937-L938` → after: `L9264-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9264-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9264-L9268) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L937-L938)

```diff
-           getClassName() {
-             return "Texture"
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let pt = 0; pt < this.activeCameras.length; pt++) this._processSubCameras(this.activeCameras[pt], pt > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L940-L941` → after: `L9270-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9270-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9270-L9278) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L940-L941)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let ht = 0, Lt = this._afterRenderStage; ht < Lt.length; ht++) {
+           Lt[ht].action()
+         }
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let tt = 0; tt < this._toBeDisposed.length; tt++) {
+             const pt = this._toBeDisposed[tt];
+             pt && pt.dispose()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L943-L958` → after: `L9280-L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9280-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9280-L9320) · [Before (L943-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L943-L958)

```diff
-           static Parse(JP, RP, AP) {
-             if (JP.customType) {
-               const PP = gP.d.Instantiate(JP.customType).Parse(JP, RP, AP);
-               return JP.samplingMode && PP.updateSamplingMode && PP._samplingMode && PP._samplingMode !== JP.samplingMode && PP.updateSamplingMode(JP.samplingMode), PP
-             }
-             if (JP.isCube && !JP.isRenderTarget) return PP._CubeTextureParser(JP, RP, AP);
-             const fP = void 0 !== JP.internalTextureUniqueId;
-             if (!JP.name && !JP.isRenderTarget && !fP) return null;
-             let sP;
-             if (fP) {
-               const PP = RP.Ky().getLoadedTexturesCache();
-               for (const RP of PP)
-                 if (RP.uniqueId === JP.internalTextureUniqueId) {
-                   sP = RP;
-                   break
-                 }
+           this._toBeDisposed.length = 0
+         }
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].freeze()
+       }
+       unfreezeMaterials() {
+         for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].unfreeze()
+       }
+       dispose() {
+         if (this.mF) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const tt of this._activeAnimatables) tt.onAnimationEndObservable.clear(), tt.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L960-L1044` → after: `L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9322) · [Before (L960-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L960-L1044)

```diff
-             const SP = PP => {
-               if (PP && PP._texture && (PP._texture._cachedWrapU = null, PP._texture._cachedWrapV = null, PP._texture._cachedWrapR = null), JP.samplingMode) {
-                 const RP = JP.samplingMode;
-                 PP && PP.samplingMode !== RP && PP.updateSamplingMode(RP)
-               }
-               if (PP && JP.animations)
-                 for (let RP = 0; RP < JP.animations.length; RP++) {
-                   const AP = JP.animations[RP],
-                     fP = (0, lP.c)("BABYLON.Animation");
-                   fP && PP.animations.push(fP.Parse(AP))
-                 }
-               PP && PP._texture && (fP && !sP && PP._texture._setUniqueId(JP.internalTextureUniqueId), PP._texture.label = JP.internalTextureLabel)
-             };
-             return LP.d.Parse((() => {
-               let fP = !0;
-               if (JP.noMipmap && (fP = !1), JP.mirrorPlane) {
- ... (69 more removed lines; see GitHub link above)
+             tt--
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1046-L1240` → after: `L9324-L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9324-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9324-L9325) · [Before (L1046-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1046-L1240)

```diff
-         }, (() => {
-           const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(mP[Symbol.metadata] ?? null) : void 0;
-           JP = [(0, fP.F)()], RP = [(0, fP.F)()], yP = [(0, fP.F)()], HP = [(0, fP.F)()], ZP = [(0, fP.F)()], nP = [(0, fP.F)()], DP = [(0, fP.F)()], TP = [(0, fP.F)()], hP = [(0, fP.F)()], aP = [(0, fP.F)()], YP = [(0, fP.F)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], (0, AP.j)( … [truncated]
-             kind: "getter",
-             name: "isBlocking",
-             static: !1,
-             private: !1,
-             access: {
-               has: PP => "isBlocking" in PP,
-               get: PP => PP.isBlocking
-             },
-             metadata: sP
-           }, null, OP), (0, AP.j)(null, null, JP, {
-             kind: "field",
-             name: "url",
-             static: !1,
- ... (179 more removed lines; see GitHub link above)
+         }
+         Lt = this._engine._virtualScenes.indexOf(this), Lt > -1 && this._engine._virtualScenes.splice(Lt, 1), this._engine.wipeCaches(!0), this.iJ.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1242-L1243` → after: `L9327-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9327-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9327-L9331) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
+       _disposeList(tt, pt) {
+         const ht = tt.slice(0);
+         pt = pt ?? (tt => tt.dispose());
+         for (const Lt of ht) pt(Lt);
+         tt.length = 0
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1245-L1246` → after: `L9333-L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9333-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9333-L9334) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       get mF() {
+         return this._isDisposed
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1248-L1250` → after: `L9336-L9340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9336-L9340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9336-L9340) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1248-L1250)

```diff
-       getHashCode() {
-         let PP = 0 | this.width;
-         return PP = 397 * PP ^ this.height, PP
+       clearCachedVertexData() {
+         for (let tt = 0; tt < this.meshes.length; tt++) {
+           const pt = this.meshes[tt].geometry;
+           pt && pt.clearCachedData()
+         }
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1252-L1253` → after: `L9342-L9365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9342-L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9342-L9365) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1252-L1253)

```diff
-       Wk(PP) {
-         this.width = PP.width, this.height = PP.height
+       cleanCachedTextureBuffer() {
+         for (const tt of this.textures) {
+           tt._buffer && (tt._buffer = null)
+         }
+       }
+       getWorldExtends(tt) {
+         const pt = new kt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           ht = new kt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         tt = tt || (() => !0);
+         const Lt = this.meshes.filter(tt);
+         for (const Rt of Lt) {
+           if (Rt.computeWorldMatrix(!0), !Rt.FX || 0 === Rt.FX.length || Rt.infiniteDistance) continue;
+           const tt = Rt.I6(),
+             Lt = tt.boundingBox.minimumWorld,
+             At = tt.boundingBox.maximumWorld;
+           kt.s.CheckExtends(Lt, pt, ht), kt.s.CheckExtends(At, pt, ht)
+ ... (8 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1255-L1256` → after: `L9367-L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9367-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9367-L9368) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1255-L1256)

```diff
-       nAP(PP, JP) {
-         return this.width = PP, this.height = JP, this
+       createPickingRay(tt, pt, ht, Lt) {
+         throw (0, Qt.k)("Ray")
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1258-L1259` → after: `L9370-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9370-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9370-L9422) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1258-L1259)

```diff
-       set(PP, JP) {
-         return this.nAP(PP, JP)
+       createPickingRayToRef(tt, pt, ht, Lt, Rt) {
+         throw (0, Qt.k)("Ray")
+       }
+       createPickingRayInCameraSpace(tt, pt, ht) {
+         throw (0, Qt.k)("Ray")
+       }
+       createPickingRayInCameraSpaceToRef(tt, pt, ht, Lt) {
+         throw (0, Qt.k)("Ray")
+       }
+       BO(tt, pt, ht, Lt, Rt, At) {
+         const bt = (0, Qt.k)("Ray", !0);
+         return bt && hh.c.Warn(bt), new Ot.c
+       }
+       pickWithBoundingInfo(tt, pt, ht, Lt, Rt) {
+         const At = (0, Qt.k)("Ray", !0);
+         return At && hh.c.Warn(At), new Ot.c
+ ... (37 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1261-L1262` → after: `L9424-L9425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9424-L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9424-L9425) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1261-L1262)

```diff
-       multiplyByFloats(PP, JP) {
-         return new AP(this.width * PP, this.height * JP)
+       getMeshesByTags(tt, pt) {
+         return this._getByTags(this.meshes, tt, pt)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1264-L1265` → after: `L9427-L9428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9427-L9428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9427-L9428) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1264-L1265)

```diff
-       clone() {
-         return new AP(this.width, this.height)
+       getCamerasByTags(tt, pt) {
+         return this._getByTags(this.cameras, tt, pt)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1267-L1268` → after: `L9430-L9431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9430-L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9430-L9431) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1267-L1268)

```diff
-       equals(PP) {
-         return !!PP && (this.width === PP.width && this.height === PP.height)
+       getLightsByTags(tt, pt) {
+         return this._getByTags(this.lights, tt, pt)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1270-L1271` → after: `L9433-L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9433-L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9433-L9434) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       getMaterialByTags(tt, pt) {
+         return this._getByTags(this.materials, tt, pt).concat(this._getByTags(this.multiMaterials, tt, pt))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1273-L1274` → after: `L9436-L9437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9436-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9436-L9437) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1273-L1274)

```diff
-       static Zero() {
-         return new AP(0, 0)
+       getTransformNodesByTags(tt, pt) {
+         return this._getByTags(this.transformNodes, tt, pt)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1276-L1277` → after: `L9439-L9443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9439-L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9439-L9443) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1276-L1277)

```diff
-       add(PP) {
-         return new AP(this.width + PP.width, this.height + PP.height)
+       setRenderingOrder(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(tt, pt, ht, Lt)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1279-L1280` → after: `L9445-L9448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9445-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9445-L9448) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1279-L1280)

```diff
-       subtract(PP) {
-         return new AP(this.width - PP.width, this.height - PP.height)
+       setRenderingAutoClearDepthStencil(tt, pt) {
+         let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(tt, pt, ht, Lt)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1282-L1283` → after: `L9450-L9451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9450-L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9450-L9451) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1282-L1283)

```diff
-       scale(PP) {
-         return new AP(this.width * PP, this.height * PP)
+       getAutoClearDepthStencilSetup(tt) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(tt)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1285-L1288` → after: `L9453-L9454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9453-L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/326.js#L9453-L9454) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/326.js#L1285-L1288)

```diff
-       static Lerp(PP, JP, RP) {
-         const fP = PP.width + (JP.width - PP.width) * RP,
-           sP = PP.height + (JP.height - PP.height) * RP;
-         return new AP(fP, sP)
+       _forceBlockMaterialDirtyMechanism(tt) {
+         this._blockMaterialDirtyMechanism = tt
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/327.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/327.js#L2)

```diff
- export const ids = [327];
+ export const ids = [327, 719];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L468` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/327.js#L4) · [Before (L4-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L468)

```diff
-   44792: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP,
-       e: () => GP
-     });
-     var AP = RP(42702),
-       fP = RP(44574),
-       sP = RP(44764),
-       SP = {};
-     class GP {
-       constructor(PP) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = PP, this.checkInputs = () => {}
-       }
-       add(PP) {
-         const JP = PP.getSimpleName();
-         this.attached[JP] ? AP.e.Warn("camera input of type " + JP + " already exists on camera") : (this.attached[JP] = PP, PP.camera = this.camera, PP.checkInputs && (this.checkInputs = this._addCheckInputs(PP.checkInputs.bind(PP))), this.attachedToElement && PP.attachControl(t … [truncated]
- ... (449 more removed lines; see GitHub link above)
+   44701: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L472-L511` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L10) · [Before (L472-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/327.js#L472-L511)

```diff
-     var AP = RP(42702),
-       fP = RP(45023),
-       sP = RP(44483),
-       SP = RP(44395),
-       GP = RP(44389);
-     let lP = !1;
-     class wP extends fP.h {
-       constructor(PP, JP, RP) {
-         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           wP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           IP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
-           gP = arguments.length > 6 ? arguments[6] : void 0;
-         const jP = !RP || RP._isScene;
-         super(null, jP ? RP : RP?.Rp, jP ? !AP : RP, gP, wP, void 0, void 0, void 0, void 0, IP), lP || (lP = !0, SP.ThinEngine.prototype.createDynamicTexture = function(PP, JP, RP, AP) {
-           const fP = new GP.d(this, 4);
-           return fP.baseWidth = PP, fP.baseHeight = JP, RP && (PP = this.needPOTTextures ? (0, sP.i)(PP, this._caps.maxTextureSize) : PP, JP = this.needPOTTextures ? (0, sP.i)(JP, this._caps.maxTextureSize) : JP), fP.width = PP, fP.height = JP, fP.isReady = !1, fP.generateMipMaps … [truncated]
- ... (24 more removed lines; see GitHub link above)
+     class Lt {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L513-L514` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/327.js#L12-L13) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/327.js#L513-L514)

```diff
-       getClassName() {
-         return "DynamicTexture"
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L516-L575` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/327.js#L15-L16) · [Before (L516-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/327.js#L516-L575)

```diff
-       get canRescale() {
-         return !0
-       }
-       _recreate(PP) {
-         this._canvas.width = PP.width, this._canvas.height = PP.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(PP.width, PP.height, this._generateMipMaps, this.samplingMode)
-       }
-       scale(PP) {
-         const JP = this.getSize();
-         JP.width *= PP, JP.height *= PP, this._recreate(JP)
-       }
-       scaleTo(PP, JP) {
-         const RP = this.getSize();
-         RP.width = PP, RP.height = JP, this._recreate(RP)
-       }
-       getContext() {
-         return this._context
- ... (44 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L579-L581` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/327.js#L21-L23) · [Before (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/327.js#L579-L581)

```diff
-   45666: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => fP
+   68414: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       postprocessVertexShader: () => bt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L583-L605` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/327.js#L25-L31) · [Before (L583-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/327.js#L583-L605)

```diff
-     var AP = RP(45023);
-     class fP extends AP.h {
-       get depth() {
-         return this._depth
-       }
-       constructor(PP, JP, RP, fP, sP, SP) {
-         let GP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : AP.h.TRILINEAR_SAMPLINGMODE,
-           IP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           gP = arguments.length > 10 ? arguments[10] : void 0,
-           jP = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, SP, !GP, lP), this.format = sP, this._texture = SP.Ky().createRawTexture2DArray(PP, JP, RP, fP, sP, GP, lP, wP, null, IP, gP ?? 0, jP), this._depth = fP, this.is2DArray = !0
-       }
-       update(PP) {
-         this.updateMipLevel(PP, 0)
- ... (7 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "postprocessVertexShader",
+       At = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   44754: (PP, JP, RP) => {
+   44897: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L6)

```diff
-       c: () => YP
+       e: () => Tt,
+       g: () => mt,
+       i: () => Gt,
+       k: () => Ot,
+       m: () => et,
+       p: () => Ut,
+       t: () => kt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L41` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L14-L21) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L41)

```diff
-     var AP = RP(44547),
-       fP = RP(44553),
-       sP = RP(40968),
-       SP = RP(44758),
-       GP = RP(44792),
-       lP = RP(44731),
-       wP = RP(44651);
-     let IP = (() => {
-       var PP;
-       let JP, RP, SP, GP, IP, gP, jP, vP, yP, zP, pP, xP = [],
-         LP = [],
-         HP = [],
-         ZP = [],
-         nP = [],
-         DP = [],
-         TP = [],
- ... (18 more removed lines; see GitHub link above)
+     var Lt = ht(42964),
+       Rt = ht(44903);
+ 
+     function At(tt, pt, ht, Lt) {
+       switch (pt) {
+         case 5120: {
+           let pt = tt.getInt8(ht);
+           return Lt && (pt = Math.max(pt / 127, -1)), pt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L43-L57` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L23-L25) · [Before (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L43-L57)

```diff
-         attachControl(PP) {
-           PP = wP.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YM(), this._engine = this._scene.Ky(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JP => {
-             const RP = JP.event;
-             if (!RP.metaKey)
-               if (JP.type === lP.d.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysUpward.indexOf(RP.keyCode) || -1 !== this.keysDownward.indexOf(RP.key … [truncated]
-                   -1 === this._keys.indexOf(RP.keyCode) && this._keys.push(RP.keyCode), PP || RP.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysUpward.indexOf(RP.keyCode) || -1 !== this.keysDownward.indexOf(R … [truncated]
-               const JP = this._keys.indexOf(RP.keyCode);
-               JP >= 0 && this._keys.splice(JP, 1), PP || RP.preventDefault()
-             }
-           })))
+         case 5121: {
+           let pt = tt.getUint8(ht);
+           return Lt && (pt /= 255), pt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L59-L60` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L27-L29) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         case 5122: {
+           let pt = tt.getInt16(ht, !0);
+           return Lt && (pt = Math.max(pt / 32767, -1)), pt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L62-L77` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L31-L33) · [Before (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L62-L77)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const PP = this.camera,
-               JP = PP.movement.input,
-               RP = JP.getEntry("keyboard", "translate"),
-               AP = JP.getEntry("keyboard", "rotate"),
-               fP = AP?.sensitivity ?? 1,
-               SP = PP._localDirection.nAP(0, 0, 0);
-             for (let sP = 0; sP < this._keys.length; sP++) {
-               const JP = this._keys[sP]; - 1 !== this.keysLeft.indexOf(JP) ? SP.x -= 1 : -1 !== this.keysUp.indexOf(JP) ? SP.z += 1 : -1 !== this.keysRight.indexOf(JP) ? SP.x += 1 : -1 !== this.keysDown.indexOf(JP) ? SP.z -= 1 : -1 !== this.keysUpward.indexOf(JP) ? SP.y += 1 : -1 … [truncated]
-             }
-             if (RP && (0 !== SP.x || 0 !== SP.y || 0 !== SP.z)) {
-               const JP = PP._computeLocalCameraSpeed() * (RP.sensitivity ?? 1);
-               SP.normalize().scaleInPlace(JP), PP.YM().useRightHandedSystem && (SP.z *= -1), PP.getViewMatrix().invertToRef(PP._cameraTransformMatrix), sP.s.TransformNormalToRef(SP, PP._cameraTransformMatrix, PP._transformedDirection), PP.cameraDirection.addInPlace(PP._transforme … [truncated]
-             }
-           }
+         case 5123: {
+           let pt = tt.getUint16(ht, !0);
+           return Lt && (pt /= 65535), pt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L79-L83` → after: `L35-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L35-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L35-L107) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L79-L83)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
-         }
-         _onLostFocus() {
-           this._keys.length = 0
+         case 5131:
+           return (0, Rt.c)(tt.getUint16(ht, !0));
+         case 5124:
+           return tt.getInt32(ht, !0);
+         case 5125:
+           return tt.getUint32(ht, !0);
+         case 5126:
+           return tt.getFloat32(ht, !0);
+         default:
+           throw new Error(`Invalid component type ${pt}`)
+       }
+     }
+ 
+     function bt(tt, pt, ht, Lt, At) {
+       switch (pt) {
+         case 5120:
+ ... (57 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L85-L86` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L109-L116) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+       } else {
+         const Ot = ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
+           rt = Ut(Rt);
+         for (let tt = 0; tt < Gt; tt += Lt) {
+           for (let tt = 0, ht = pt; tt < Lt; tt++, ht += rt) mt[tt] = Tt[tt] = At(Ot, Rt, ht, et);
+           kt(Tt, tt);
+           for (let tt = 0, ht = pt; tt < Lt; tt++, ht += rt) mt[tt] !== Tt[tt] && bt(Ot, Rt, ht, et, Tt[tt]);
+           pt += ht
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L88-L90` → after: `L118-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L118-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L118-L133) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const PP = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * PP
+       }
+     }
+ 
+     function et(tt, pt, ht, Rt, At, bt, et, kt) {
+       const mt = pt * Ut(ht),
+         Tt = et * pt;
+       if (5126 !== ht || At !== mt) {
+         const Lt = new Float32Array(Tt);
+         return Gt(tt, Rt, At, pt, ht, Tt, bt, ((tt, ht) => {
+           for (let Rt = 0; Rt < pt; Rt++) Lt[ht + Rt] = tt[Rt]
+         })), Lt
+       }
+       if (!(tt instanceof Array || tt instanceof Float32Array) || 0 !== Rt || tt.length !== Tt) {
+         if (tt instanceof Array) {
+           const pt = Rt / 4;
+           return tt.slice(pt, pt + Tt)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L92-L261` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L135-L137) · [Before (L92-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L92-L261)

```diff
-       }, (() => {
-         const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         JP = [(0, fP.F)()], RP = [(0, fP.F)()], SP = [(0, fP.F)()], GP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.F)()], jP = [(0, fP.F)()], vP = [(0, fP.F)()], yP = [(0, fP.F)()], zP = [(0, fP.F)()], pP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
-           private: !1,
-           access: {
-             has: PP => "keysUp" in PP,
-             get: PP => PP.keysUp,
-             set: (PP, JP) => {
-               PP.keysUp = JP
-             }
-           },
-           metadata: sP
-         }, xP, LP), (0, AP.j)(null, null, RP, {
- ... (154 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(tt)) {
+           const pt = tt.byteOffset + Rt;
+           return 0 !== (3 & pt) && (Lt.c.Warn("Float array must be aligned to 4-bytes border"), kt = !0), kt ? new Float32Array(tt.buffer.slice(pt, pt + Tt * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(tt.buffer, pt, Tt)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L263-L265` → after: `L139-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L139-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L139-L178) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L263-L265)

```diff
-         constructor() {
-           let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           this.touchEnabled = PP, this.buttons = (0, AP.l)(this, sP, [0, 1, 2]), this.angularSensibility = ((0, AP.l)(this, SP), (0, AP.l)(this, GP, 2e3)), this._pointerInput = (0, AP.l)(this, lP), this._previousPosition = null, this.onPointerMovedObservable = new gP.b, this._all … [truncated]
+         return new Float32Array(tt, Rt, Tt)
+       }
+       return kt ? tt.slice() : tt
+     }
+ 
+     function kt(tt, pt, ht, Rt, At, bt, et) {
+       const kt = Ut(ht),
+         mt = function(tt) {
+           switch (tt) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L267-L304` → after: `L180-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L180-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L180-L267) · [Before (L267-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L267-L304)

```diff
-         attachControl(PP) {
-           PP = wP.e.BackCompatCameraNoPreventDefault(arguments);
-           const JP = this.camera.Ky(),
-             RP = JP.getInputElement();
-           this._pointerInput || (this._pointerInput = AP => {
-             const fP = AP.event,
-               sP = "touch" === fP.pointerType;
-             if (!this.touchEnabled && sP) return;
-             if (AP.type !== jP.b.POINTERMOVE && -1 === this.buttons.indexOf(fP.button)) return;
-             const SP = fP.target;
-             if (AP.type === jP.b.POINTERDOWN) {
-               if (sP && -1 !== this._activePointerId || !sP && -1 !== this._currentActiveButton) return;
-               this._activePointerId = fP.pointerId;
-               try {
-                 SP?.setPointerCapture(fP.pointerId)
-               } catch (GP) {} - 1 === this._currentActiveButton && (this._currentActiveButton = fP.button), this._previousPosition = {
- ... (22 more removed lines; see GitHub link above)
+         return new mt(tt.slice(Lt, Lt + Tt))
+       }
+       let Ot, rt = Rt;
+       ArrayBuffer.isView(tt) ? (Ot = tt.buffer, rt += tt.byteOffset) : Ot = tt;
+       if (rt + (bt - 1) * At + pt * kt > Ot.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const ft = pt * kt;
+       if (At < ft) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (At !== ft) {
+         const tt = new mt(Tt),
+           ht = new Uint8Array(Ot, rt),
+           Lt = new Uint8Array(tt.buffer),
+           Rt = pt * kt;
+         for (let pt = 0, Ut = 0, Gt = 0; pt < bt; pt++, Ut += At, Gt += Rt) Lt.set(ht.subarray(Ut, Ut + Rt), Gt);
+         return tt
+       }
+       return 1 !== kt && 0 !== (rt & kt - 1) && (Lt.c.Warn("Array must be aligned to border of element size. Data will be copied."), et = !0), et ? new mt(Ot.slice(rt, rt + Tt * kt)) : new mt(Ot, rt, Tt)
+ ... (72 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L306-L313` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L269-L271) · [Before (L306-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L306-L313)

```diff
-           }), this._onMouseMove = RP => {
-             if (!JP.isPointerLock) return;
-             const AP = this.camera._calculateHandednessMultiplier();
-             this._applyPointerRotation(RP.movementX * AP, RP.movementY * AP), this._previousPosition = null, PP || RP.preventDefault()
-           }, this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._pointerInput, jP.b.POINTERDOWN | jP.b.POINTERUP | jP.b.POINTERMOVE), RP && (this._contextMenuBind = PP => this.onContextMenu(PP), RP.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
-         }
-         onContextMenu(PP) {
-           PP.preventDefault()
+             pt.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (pt.lookForClosingBracketForUniformBuffer = !1, Rt.endOfUniformBufferProcessor && (ht = Rt.endOfUniformBufferProcessor(this.line, pt.isFragment, pt.processingContext)))
+           }
+           Lt += ht + "\n"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L315-L319` → after: `L273-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L273-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L273-L308) · [Before (L315-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L315-L319)

```diff
-         detachControl() {
-           if (this._observer) {
-             if (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const PP = this.camera.Ky().getInputElement();
-               PP && PP.removeEventListener("contextmenu", this._contextMenuBind)
+         for (const Rt of this.children) Lt += Rt.process(tt, pt, ht);
+         return this.additionalDefineKey && (tt[this.additionalDefineKey] = this.additionalDefineValue || "true", ht[this.additionalDefineKey] = tt[this.additionalDefineKey]), Lt
+       }
+     }
+     class Rt {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(tt) {
+         this._lines.length = 0;
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L328-L329` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L312-L318) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L328-L329)

```diff
-         getSimpleName() {
-           return "mouse"
+       }
+     }
+     class At extends Lt {
+       process(tt, pt, ht) {
+         for (let Lt = 0; Lt < this.children.length; Lt++) {
+           const Rt = this.children[Lt];
+           if (Rt.isValid(tt)) return Rt.process(tt, pt, ht)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L331-L343` → after: `L320-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L320-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/328.js#L320-L349) · [Before (L331-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/328.js#L331-L343)

```diff
-       }, (() => {
-         const wP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         JP = [(0, fP.F)()], RP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
-           kind: "field",
-           name: "buttons",
-           static: !1,
-           private: !1,
-           access: {
-             has: PP => "buttons" in PP,
-             get: PP => PP.buttons,
-             set: (PP, JP) => {
-               PP.buttons = JP
-             }
+         return ""
+       }
+     }
+     class bt extends Lt {
+       isValid(tt) {
+         return this.testExpression.isTrue(tt)
+       }
+     }
+     class Ut {
+       isTrue(tt) {
+         return !0
+       }
+       static postfixToInfix(tt) {
+         const pt = [];
+         for (const ht of tt)
+           if (void 0 === Ut._OperatorPriority[ht]) pt.push(ht);
+ ... (14 more added lines; see GitHub link above)
```
