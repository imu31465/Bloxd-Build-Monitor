# Changed — Bundle Modifications Report (Part 017 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `17 / 73` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 32. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L296-L303` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L392-L393) · [Before (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L296-L303)

```diff
-       beacon(xx, Hx, Ox, rx) {
-         if (this.goesDirect(Hx, Ox)) return null;
-         const Kx = hx({
-           token: this.token,
-           contentType: Ox,
-           target: xx
-         }, Hx);
-         return rx.sendUploadBeacon(this.relay.url, Kx, Kx.size)
+       static CreateNew(ee, Me, Pe, Be, fe, Ee, Ne) {
+         return Ke.Zero().update(ee, Me, Pe, Be, fe, Ee, Ne)
```

#### 33. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L305-L306` → after: `L395-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L395-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L395-L430) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L305-L306)

```diff
-       goesDirect(xx, Hx) {
-         return this.refused || this.nowMs() < this.skipUntilMs || xx.byteLength > this.relay.maxBytes || "video/mp4" === Hx
+       static CreateNewFromTo(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe.e.IdentityReadOnly;
+         const Be = new Ke(new fe.v(0, 0, 0), new fe.v(0, 0, 0));
+         return Ke.CreateFromToToRef(ee, Me, Be, Pe)
+       }
+       static CreateFromToToRef(ee, Me, Pe) {
+         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fe.e.IdentityReadOnly;
+         Pe.origin.tV(ee);
+         const Ee = Me.subtractToRef(ee, Pe.direction),
+           Ne = Math.sqrt(Ee.x * Ee.x + Ee.y * Ee.y + Ee.z * Ee.z);
+         return Pe.length = Ne, Pe.direction.normalize(), Ke.TransformToRef(Pe, Be, Pe)
+       }
+       static Transform(ee, Me) {
+         const Pe = new Ke(new fe.v(0, 0, 0), new fe.v(0, 0, 0));
+         return Ke.TransformToRef(ee, Me, Pe), Pe
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L310-L311` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L434-L437) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L310-L311)

```diff
-     function Jx(xx) {
-       return void 0 === (null === xx || void 0 === xx ? void 0 : xx.relay) ? null : new cx(xx.token, xx.relay)
+     function ke(ee, Me, Pe, Be, fe) {
+       let Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Ne = Ke.Zero();
+       return ie(ee, Me, Pe, Be, Ne, fe, Ee), Ne
```

#### 35. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L313-L320` → after: `L439-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L439-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L439-L454) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L313-L320)

```diff
-     class tx {
-       constructor() {
-         this.relays = new Map
-       }
-       for (xx) {
-         let Hx = this.relays.get(xx.recordingId);
-         return void 0 === Hx && (Hx = Jx(xx.partJoiner), this.relays.set(xx.recordingId, Hx)), Hx
-       }
+ 
+     function ie(ee, Me, Pe, Be, Ee, Ne) {
+       let Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const ge = ee.xd();
+       if (!Ne && !(Ne = ee.activeCamera) && !(Ne = ee.cameraToUseForPointers)) return ee;
+       const Ue = Ne.viewport,
+         Ke = ge.getRenderHeight(),
+         {
+           x: ke,
+           y: ie,
+           width: de,
+           height: me
+         } = Ue.toGlobal(ge.getRenderWidth(), Ke),
+         Oe = 1 / ge.getHardwareScalingLevel();
+       return Me = Me * Oe - ke, Pe = Pe * Oe - (Ke - ie - me), Ee.update(Me, Pe, de, me, Be || fe.e.IdentityReadOnly, Qe ? fe.e.IdentityReadOnly : Ne.getViewMatrix(), Ne.getProjectionMatrix(), Fe), ee
```

#### 36. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L334-L335` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L457-L459) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L334-L335)

```diff
-     function Jx(xx) {
-       return 6e4 + Math.ceil(xx / 16384 * 1e3)
+     function de(ee, Me, Pe, Be) {
+       const fe = Ke.Zero();
+       return me(ee, Me, Pe, fe, Be), fe
```

#### 37. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L338-L347` → after: `L462-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L462-L476) · [Before (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L338-L347)

```diff
-     function tx(xx, Hx, Ox) {
-       const Kx = new FormData;
-       let hx = Hx.byteLength + cx;
-       for (const [cx, Jx] of Object.entries(xx.fields)) Kx.append(cx, Jx), hx += (0, rx.k)(cx) + (0, rx.k)(Jx);
-       return Kx.append("file", new Blob([Hx], {
-         type: Ox
-       })), {
-         form: Kx,
-         byteLength: hx
-       }
+     function me(ee, Me, Pe, Be, Ee) {
+       if (!Qe.e) return ee;
+       const Ne = ee.xd();
+       if (!Ee && !(Ee = ee.activeCamera) && !(Ee = ee.cameraToUseForPointers)) throw new Error("Active camera not set");
+       const Fe = Ee.viewport,
+         ge = Ne.getRenderHeight(),
+         {
+           x: Ue,
+           y: Ke,
+           width: ke,
+           height: ie
+         } = Fe.toGlobal(Ne.getRenderWidth(), ge),
+         de = fe.e.Identity(),
+         me = 1 / Ne.getHardwareScalingLevel();
+       return Me = Me * me - Ue, Pe = Pe * me - (ge - Ke - ie), Be.update(Me, Pe, ke, ie, de, de, Ee.getProjectionMatrix()), ee
```

#### 38. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L350-L351` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L479-L480) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L350-L351)

```diff
-     function Sx(xx, Hx, Ox) {
-       return new hx.e(`Segment ${xx} failed with ${Hx}${null===Ox?"":` (${Ox})`}`, Hx, Ox)
+     function Oe(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
+       return Re(ee, Pe, Be, Me(Be, Pe.enableDistantPicking), fe, Ee, Ne, Qe)
```

#### 39. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L354-L355` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L483-L485) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L354-L355)

```diff
-     function Dx(xx) {
-       if (xx < 200 || xx > 299) throw Sx("POST", xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     function Re(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
+       const Fe = Me.intersects(Be, fe, Ne, Ee, Pe, Qe);
+       return Fe && Fe.hit ? !fe && null != ee && Fe.distance >= ee.distance ? null : Fe : null
```

#### 40. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L359` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L489) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L359)

```diff
-       if ((xx < 200 || xx > 299) && (!Hx || 412 !== xx)) throw Sx("PUT", xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+       return "InstancedLinesMesh" === ee || "LinesMesh" === ee ? Me.intersectionThreshold : 0
```

#### 41. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L361-L368` → after: `L491-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L491-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L491-L501) · [Before (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L361-L368)

```diff
-     async function ix(xx) {
-       var Hx, Ox;
-       if (xx.ok) return null;
-       let rx;
-       try {
-         rx = await xx.text()
-       } catch (Kx) {
-         return console.warn("Session replay couldn't read storage's error answer", Kx), null
+ 
+     function Ze(ee) {
+       const Me = ee.getClassName();
+       if ("GreasedLineMesh" === Me) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const Pe = ee.rawBoundingInfo;
+       return {
+         rawBoundingInfo: Pe,
+         intersectionThreshold: Pe ? ue(Me, ee) : 0
```

#### 42. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L372-L440` → after: `L504-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L504-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L504-L507) · [Before (L372-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L372-L440)

```diff
-     class Xx {
-       constructor(xx) {
-         var Hx;
-         let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = xx, this.deadline = void 0, this.relay = void 0, this.deadline = Ox.deadline, this.relay = null !== (Hx = Ox.relay) && void 0 !== Hx ? Hx : null
-       }
-       requestPutUrl(xx) {
-         return this.presign(xx)
-       }
-       requestPostTargets(xx) {
-         return this.presign(xx)
-       }
-       async presign(xx) {
-         const Hx = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Se(ee, Me, Pe, Be, fe) {
+       const Ee = ee(Pe, Me.enableDistantPicking);
+       return Ee.intersectsSphere(Be.GFe, fe) && Ee.intersectsBox(Be.boundingBox, fe) ? Ee : null
```

#### 43. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L442-L446` → after: `L509-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L509-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L509-L547) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L442-L446)

```diff
-     class Ix {
-       async requestPutUrl(xx) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
+ 
+     function re(ee, Me, Pe, Be, Ee, Ne) {
+       let Fe = null;
+       const ge = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
+         Ke = ee.cameraToUseForPointers || ee.activeCamera,
+         ke = Ue.internalPickerForMesh || Oe,
+         ie = ke === Oe;
+       for (let Qe = 0; Qe < ee.meshes.length; Qe++) {
+         const Ue = ee.meshes[Qe];
+         if (Pe) {
+           if (!Pe(Ue, -1)) continue
+         } else if (!Ue.isEnabled() || !Ue.isVisible || !Ue.fO) continue;
+         const de = ge && Ue.isWorldMatrixCameraDependent(),
+           me = Ue.computeWorldMatrix(de, Ke);
+         if (Ue.hasThinInstances && Ue.WBe) {
+           const ee = ke(Fe, Me, Ue, me, !0, !0, Ne);
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L449-L457` → after: `L550-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L550-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L550-L589) · [Before (L449-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L449-L457)

```diff
-       async requestPostTargets(xx) {
-         return {
-           targets: Array.from({
-             length: xx.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+       return Fe || new Qe.e
+     }
+ 
+     function Ie(ee, Me, Pe, Be) {
+       if (!Qe.e) return null;
+       const Ee = [],
+         Ne = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
+         Fe = ee.cameraToUseForPointers || ee.activeCamera,
+         ge = Ue.internalPickerForMesh || Oe,
+         Ke = ge === Oe;
+       for (let Qe = 0; Qe < ee.meshes.length; Qe++) {
+         const Ue = ee.meshes[Qe];
+         if (Pe) {
+           if (!Pe(Ue, -1)) continue
+         } else if (!Ue.isEnabled() || !Ue.isVisible || !Ue.fO) continue;
+         const ke = Ne && Ue.isWorldMatrixCameraDependent(),
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L460-L465` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L592) · [Before (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L460-L465)

```diff
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
+       return Ee
```

#### 46. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L475-L476` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L595-L598) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L475-L476)

```diff
-     function hx() {
-       return Kx()('(()=>{var xx={9:(xx,Hx,Ox)=>{function rx(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Kx(xx){return xx instanceof Uint8Array&&(!rx()||!Buffer.isBuffer(xx))}function hx(xx){return xx i … [truncated]
+     function De(ee, Me, Pe, Be, Ee, Ne) {
+       if (!Qe.e) return null;
+       const Fe = re(ee, (Be => (ee._tempPickingRay || (ee._tempPickingRay = Ke.Zero()), ie(ee, Me, Pe, Be, ee._tempPickingRay, Ne || null), ee._tempPickingRay)), Be, Ee, !0);
+       return Fe && (Fe.ray = ke(ee, Me, Pe, fe.e.Identity(), Ne || null)), Fe
```

#### 47. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L478-L550` → after: `L600-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L600-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L600-L603) · [Before (L478-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L478-L550)

```diff
-     class cx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = xx, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(xx) {
-         return new Promise(((Hx, Ox) => {
-           var rx;
-           const Kx = null !== (rx = this.worker) && void 0 !== rx ? rx : this.start();
-           if (null === Kx) return void Ox(this.failure);
-           const hx = this.nextId++;
-           this.waiting.set(hx, {
-             resolve: Hx,
-             reject: Ox
-           });
-           const cx = {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function be(ee, Me, Pe, Be, Ee, Ne, Qe) {
+       const Fe = re(ee, ((Be, fe) => (ee._tempPickingRay || (ee._tempPickingRay = Ke.Zero()), ie(ee, Me, Pe, Be, ee._tempPickingRay, Ne || null, !1, fe), ee._tempPickingRay)), Be, Ee, !1, Qe);
+       return Fe && (Fe.ray = ke(ee, Me, Pe, fe.e.Identity(), Ne || null)), Fe
```

#### 48. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L559-L564` → after: `L606-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L606-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L606-L627) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L559-L564)

```diff
-     function Kx(xx) {
-       const Hx = (new TextEncoder).encode(xx);
-       return {
-         bytes: (0, rx.b)(Hx),
-         inflatedBytes: Hx.byteLength
-       }
+     function ve(ee, Me, Pe, Be, Ee) {
+       const Ne = re(ee, (Pe => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = fe.e.Identity()), Pe.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = Ke.Zero()), Ke.TransformToRef(Me, ee._pickWithRayInverseMatrix … [truncated]
+       return Ne && (Ne.ray = Me), Ne
+     }
+ 
+     function ne(ee, Me, Pe, Be, fe, Ee) {
+       return Ie(ee, (Be => ke(ee, Me, Pe, Be, fe || null)), Be, Ee)
+     }
+ 
+     function Ae(ee, Me, Pe, Be) {
+       return Ie(ee, (Pe => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = fe.e.Identity()), Pe.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = Ke.Zero()), Ke.TransformToRef(Me, ee._pickWithRayInverseMatrix, ee … [truncated]
+     }
+ 
+     function ae(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         Be = arguments.length > 3 ? arguments[3] : void 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L567` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L644) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L567)

```diff
-   42198: (xx, Hx, Ox) => {
+   55222: (ee, Me, Pe) => {
```

#### 50. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L569` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L646) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L569)

```diff
-       c: () => hx
+       e: () => Ee.E
```

#### 51. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L571-L578` → after: `L648-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L648-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L648-L671) · [Before (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L571-L578)

```diff
-     const rx = 20;
-     let Kx = Date.now() - performance.now();
- 
-     function hx() {
-       const xx = performance.now(),
-         Hx = Date.now();
-       return Math.abs(Hx - (xx + Kx)) > rx && (Kx = Hx - xx), xx + Kx
-     }
+     var Be = Pe(43100),
+       fe = Pe(43218),
+       Ee = Pe(55230);
+     let Ne = !1;
+     Ne || (Ne = !0, (0, Ee.e)(Be.d, fe.d), Be.d.prototype.createPickingRayToRef = function(ee, Me, Pe, Be, fe) {
+       let Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, Ee.m)(this, ee, Me, Pe, Be, fe, Ne, Qe)
+     }, Be.d.prototype.createPickingRayInCameraSpace = function(ee, Me, Pe) {
+       return (0, Ee.j)(this, ee, Me, Pe)
+     }, Be.d.prototype.createPickingRayInCameraSpaceToRef = function(ee, Me, Pe, Be) {
+       return (0, Ee.i)(this, ee, Me, Pe, Be)
+     }, Be.d.prototype.pickWithBoundingInfo = function(ee, Me, Pe, Be, fe) {
+       return (0, Ee.v)(this, ee, Me, Pe, Be, fe)
+     }, Be.d.prototype.ki = function(ee, Me, Pe, Be, fe, Ne) {
+       let Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L580` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L673) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L580)

```diff
-   42177: (xx, Hx, Ox) => {
+   55232: (ee, Me, Pe) => {
```

#### 53. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L584-L592` → after: `L677-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L677-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L677-L904) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L584-L592)

```diff
-     var rx = Ox(42186),
-       Kx = Ox(1373);
- 
-     function hx() {
-       return {
-         segmentUploadUrl: `${Kx.clientSideServerUrls.indexUrl}${rx.j}`,
-         manifestUrl: `${Kx.clientSideServerUrls.indexUrl}${rx.e}`
-       }
-     }
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39549),
+       Ne = Pe(43268),
+       Qe = Pe(55237),
+       Fe = Pe(43225),
+       ge = Pe(39593);
+     let Ue = (() => {
+         var ee;
+         let Me, Pe, Fe, ge, Ue, Ke, ke, ie, de = Qe.d,
+           me = [],
+           Oe = [],
+           Re = [],
+           ue = [],
+           Ze = [],
+           Se = [],
+ ... (212 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L594` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L906) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L594)

```diff
-   42188: (xx, Hx, Ox) => {
+   41314: (ee, Me, Pe) => {
```

#### 55. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L597-L598` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L909-L911) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L597-L598)

```diff
-       h: () => hx,
-       k: () => Kx
+       f: () => Ee,
+       g: () => Ne,
+       i: () => Qe
```

#### 56. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L600-L607` → after: `L913-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L913-L916) · [Before (L600-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L600-L607)

```diff
-     const rx = 32768;
- 
-     function Kx(xx) {
-       return (new TextEncoder).encode(xx).byteLength
-     }
-     const hx = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
+     var Be = Pe(39674);
+     class fe {
+       constructor(ee, Me, Pe) {
+         this.gradient = ee, this.color1 = Me, this.color2 = Pe
```

#### 57. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L609-L626` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L918-L919) · [Before (L609-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L609-L626)

```diff
-       async fetch(xx, Hx, Ox, rx) {
-         if (this.inFlightBytes + Ox > 49152) return await fetch(xx, Hx);
-         this.inFlightBytes += Ox, this.countLabel(rx, 1);
-         const Kx = () => {
-           this.inFlightBytes -= Ox, this.countLabel(rx, -1)
-         };
-         let hx;
-         try {
-           hx = await fetch(xx, {
-             ...Hx,
-             keepalive: !0
-           })
-         } catch (Jx) {
-           var cx;
-           if (Kx(), null !== (cx = Hx.signal) && void 0 !== cx && cx.aborted) throw Jx;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", Jx), await fetch(xx, Hx)
- ... (2 more removed lines; see GitHub link above)
+       getColorToRef(ee) {
+         this.color2 ? Be.c.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.tV(this.color1)
```

#### 58. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L628-L630` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L921-L924) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L628-L630)

```diff
-       isInFlight(xx) {
-         var Hx;
-         return (null !== (Hx = this.inFlightLabels.get(xx)) && void 0 !== Hx ? Hx : 0) > 0
+     }
+     class Ee {
+       constructor(ee, Me) {
+         this.gradient = ee, this.color = Me
```

#### 59. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L632-L636` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L926-L929) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L632-L636)

```diff
-       sendBeacon(xx, Hx) {
-         const Ox = Kx(Hx);
-         return !(this.inFlightBytes + Ox > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([Hx], {
-           type: "text/plain"
-         })), Ox)
+     }
+     class Ne {
+       constructor(ee, Me, Pe) {
+         this.gradient = ee, this.factor1 = Me, this.factor2 = Pe
```

#### 60. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L638-L639` → after: `L931-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L931-L932) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L638-L639)

```diff
-       sendUploadBeacon(xx, Hx, Ox) {
-         return !(this.inFlightBytes + Ox > 40960) && this.beaconSent(navigator.sendBeacon(xx, Hx), Ox)
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
```

#### 61. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L641-L648` → after: `L934-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L934-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L934-L946) · [Before (L641-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L641-L648)

```diff
-       countLabel(xx, Hx) {
-         var Ox;
-         void 0 !== xx && this.inFlightLabels.set(xx, (null !== (Ox = this.inFlightLabels.get(xx)) && void 0 !== Ox ? Ox : 0) + Hx)
-       }
-       beaconSent(xx, Hx) {
-         return xx && (this.inFlightBytes += Hx, setTimeout((() => {
-           this.inFlightBytes -= Hx
-         }), 1e4)), xx
+     }
+     class Qe {
+       static GetCurrentGradient(ee, Me, Pe) {
+         if (Me[0].gradient > ee) return void Pe(Me[0], Me[0], 1);
+         for (let fe = 0; fe < Me.length - 1; fe++) {
+           const Be = Me[fe],
+             Ee = Me[fe + 1];
+           if (ee >= Be.gradient && ee <= Ee.gradient) {
+             return void Pe(Be, Ee, (ee - Be.gradient) / (Ee.gradient - Be.gradient))
+           }
+         }
+         const Be = Me.length - 1;
+         Pe(Me[Be], Me[Be], 1)
```

#### 62. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L652` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L950) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L652)

```diff
-   42202: (xx, Hx, Ox) => {
+   41322: (ee, Me, Pe) => {
```

#### 63. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L654` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L952) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L654)

```diff
-       d: () => cx
+       c: () => Ne
```

#### 64. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L656-L676` → after: `L954-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L954-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L954-L996) · [Before (L656-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L656-L676)

```diff
-     var rx = Ox(42188),
-       Kx = Ox(1379);
-     const hx = 6e4;
-     async function cx(xx, Hx) {
-       const Ox = JSON.stringify(Hx);
-       try {
-         const Hx = await rx.h.fetch(xx, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: Ox,
-           signal: (0, Kx.s)(hx)
-         }, (0, rx.k)(Ox));
-         return await async function(xx) {
-           if (!xx.ok) return 413 === xx.status ? "refused" : "retryLater";
- ... (5 more removed lines; see GitHub link above)
+     var Be = Pe(39549),
+       fe = Pe(39582),
+       Ee = Pe(41285);
+     class Ne {
+       constructor() {
+         this.direction1 = new Be.v(0, 1, 0), this.direction2 = new Be.v(0, 1, 0), this.minEmitBox = new Be.v(-.5, -.5, -.5), this.maxEmitBox = new Be.v(.5, .5, .5)
+       }
+       startDirectionFunction(ee, Me, Pe, Ee) {
+         const Ne = (0, fe.RandomRange)(this.direction1.x, this.direction2.x),
+           Qe = (0, fe.RandomRange)(this.direction1.y, this.direction2.y),
+           Fe = (0, fe.RandomRange)(this.direction1.z, this.direction2.z);
+         if (Ee) return Me.x = Ne, Me.y = Qe, void(Me.z = Fe);
+         Be.v.TransformNormalFromFloatsToRef(Ne, Qe, Fe, ee, Me)
+       }
+       startPositionFunction(ee, Me, Pe, Ee) {
+         const Ne = (0, fe.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
+ ... (27 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L680` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1000) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L680)

```diff
-   42208: (xx, Hx, Ox) => {
+   41280: (ee, Me, Pe) => {
```

#### 66. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L683` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1003) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L683)

```diff
-       e: () => tx
+       c: () => Ne
```

#### 67. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L685-L723` → after: `L1005-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1005-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1005-L1053) · [Before (L685-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L685-L723)

```diff
-     var rx = Ox(42188);
-     const Kx = 16384,
-       hx = 100,
-       cx = (0, rx.k)(',"domSegments":[]');
- 
-     function Jx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
-       const {
-         domSegments: Jx,
-         ...tx
-       } = xx.manifest, Sx = () => ({
-         ...xx,
-         manifest: {
-           ...tx,
-           videoSegments: [],
-           telemetrySegments: [],
- ... (23 more removed lines; see GitHub link above)
+     var Be = Pe(39549),
+       fe = Pe(39582),
+       Ee = Pe(41285);
+     class Ne {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = ee, this.height = Me, this.radiusRange = Pe, this.directionRandomizer = fe, this._tempVector = Be.v.Zero()
+       }
+       startDirectionFunction(ee, Me, Pe, Ee, Ne) {
+         Pe.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), Be.v.TransformNormalToRef(this._tempVector, Ne, this._tempVector);
+         const Qe = (0, fe.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
+         let Fe = Math.atan2(this._tempVector.x, this._tempVector.z);
+         Fe += (0, fe.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Qe, this._tempVector.x = Math.sin(Fe), this._tempVector.z = Math.cos(Fe), this._tempVector.normalize(), Ee ? Me.tV(this._tempVector) : Be.v.TransformNormalFromFloatsToRef … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L725-L751` → after: `L1055-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1055-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1055-L1092) · [Before (L725-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L725-L751)

```diff
- 
-     function tx(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx;
-       return Jx(xx, function(xx) {
-         var Hx;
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
- ... (11 more removed lines; see GitHub link above)
+     class Qe extends Ne {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Be.v(0, 1, 0),
+           Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Be.v(0, 1, 0);
+         super(ee, Me, Pe), this.direction1 = fe, this.direction2 = Ee
+       }
+       startDirectionFunction(ee, Me, Pe, Ee) {
+         const Ne = (0, fe.RandomRange)(this.direction1.x, this.direction2.x),
+           Qe = (0, fe.RandomRange)(this.direction1.y, this.direction2.y),
+           Fe = (0, fe.RandomRange)(this.direction1.z, this.direction2.z);
+         Ee ? Me.FPe(Ne, Qe, Fe) : Be.v.TransformNormalFromFloatsToRef(Ne, Qe, Fe, ee, Me)
+       }
+       clone() {
+ ... (22 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L754` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1095) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L754)

```diff
-   42196: (xx, Hx, Ox) => {
+   55250: (ee, Me, Pe) => {
```

#### 70. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L756` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1097) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L756)

```diff
-       e: () => rx
+       c: () => qM
```

#### 71. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L758-L761` → after: `L1099-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1099-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1099-L1144) · [Before (L758-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L758-L761)

```diff
-     class rx extends Error {
-       constructor(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(xx), this.status = Hx, this.storageCode = Ox
+     var Be = Pe(41314),
+       fe = Pe(39579),
+       Ee = Pe(39549),
+       Ne = Pe(43146),
+       Qe = Pe(55256),
+       Fe = Pe(39574),
+       ge = Pe(43289),
+       Ue = Pe(39674),
+       Ke = Pe(41322),
+       ke = Pe(41285),
+       ie = Pe(39582);
+     class de {
+       constructor() {
+         this.direction1 = new Ee.v(0, 1, 0), this.direction2 = new Ee.v(0, 1, 0)
+       }
+       startDirectionFunction(ee, Me, Pe, Be) {
+ ... (30 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L764-L780` → after: `L1147-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1147-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1147-L1749) · [Before (L764-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L764-L780)

```diff
-   },
-   42186: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Jx,
-       e: () => Kx,
-       i: () => hx,
-       j: () => rx,
-       k: () => cx
-     });
-     const rx = "/index/replay/segment-upload-url",
-       Kx = "/index/replay/manifest";
-     const hx = 65536;
- 
-     function cx(xx) {
-       return {
-         count: Math.ceil(xx.segmentDurationMs / xx.partDurationMs) + 1,
- ... (1 more removed lines; see GitHub link above)
+     class me {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = ee, this.radiusRange = Me, this.directionRandomizer = Pe
+       }
+       startDirectionFunction(ee, Me, Pe, Be) {
+         const fe = Pe.position.subtract(ee.getTranslation()).normalize(),
+           Ne = (0, ie.RandomRange)(0, this.directionRandomizer),
+           Qe = (0, ie.RandomRange)(0, this.directionRandomizer),
+           Fe = (0, ie.RandomRange)(0, this.directionRandomizer);
+         fe.x += Ne, fe.y += Qe, fe.z += Fe, fe.normalize(), Be ? Me.tV(fe) : Ee.v.TransformNormalFromFloatsToRef(fe.x, fe.y, fe.z, ee, Me)
+       }
+       startPositionFunction(ee, Me, Pe, Be) {
+         const fe = this.radius - (0, ie.RandomRange)(0, this.radius * this.radiusRange),
+ ... (587 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L783` → after: `L1752-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1752-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L1752-L4594) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L783)

```diff
-     const Jx = 432e5
+     be._Count = 0;
+     var ve = Pe(43898);
+     class ne {
+       get currentFrame() {
+         return this._currentFrame
+       }
+       get _evaluatedFrom() {
+         return this._playbackFrom
+       }
+       get _evaluatedTo() {
+         return this._playbackTo
+       }
+       get _evaluatedProgress() {
+         return this._playbackProgress
+       }
+       get _evaluatedSyncRoot() {
+ ... (2827 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   42249: (xx, Hx, Ox) => {
+   43894: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L6-L7)

```diff
-       d: () => NS,
-       g: () => BX
+       c: () => Ne,
+       e: () => Ue,
+       h: () => ge
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9-L175` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L10-L24) · [Before (L9-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L9-L175)

```diff
-     const rx = "0.9.4",
-       Kx = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: rx
-       };
-     var hx = Kx;
-     const cx = "$early_access_features",
-       Jx = "$active_feature_flags",
-       tx = "$feature_flag_details",
-       Sx = "$feature_flag_errors",
-       Dx = "$feature_flag_evaluated_at",
-       ox = "$feature_flag_request_id",
-       ix = "$minimal_flag_called_events",
-       Xx = "$enabled_feature_flags",
- ... (151 more removed lines; see GitHub link above)
+     var Be, fe = Pe(39582),
+       Ee = Pe(39549);
+     ! function(ee) {
+       ee[ee.CW = 0] = "CW", ee[ee.CCW = 1] = "CCW"
+     }(Be || (Be = {}));
+     class Ne {
+       static Interpolate(ee, Me, Pe, Be, fe) {
+         if (0 === ee) return 0;
+         const Ee = 1 - 3 * Be + 3 * Me,
+           Ne = 3 * Be - 6 * Me,
+           Qe = 3 * Me;
+         let Fe = ee;
+         for (let ge = 0; ge < 5; ge++) {
+           const Me = Fe * Fe;
+           Fe -= (Ee * (Me * Fe) + Ne * Me + Qe * Fe - ee) * (1 / (3 * Ee * Me + 2 * Ne * Fe + Qe)), Fe = Math.min(1, Math.max(0, Fe))
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L177-L251` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L26) · [Before (L177-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L177-L251)

```diff
-         return !1
-       },
-       WO = xx => void 0 === xx,
-       YO = xx => "[object String]" == fO.call(xx),
-       FO = xx => YO(xx) && 0 === xx.trim().length,
-       uO = xx => null === xx,
-       dO = xx => WO(xx) || uO(xx),
-       GO = xx => "[object Number]" == fO.call(xx) && xx == xx,
-       bO = xx => GO(xx) && xx > 0,
-       MO = xx => "[object Boolean]" === fO.call(xx),
-       QO = xx => iO(DO, xx),
-       mO = xx => iO(oO, xx);
- 
-     function sO(xx) {
-       return null === xx || "object" != typeof xx
-     }
- ... (59 more removed lines; see GitHub link above)
+         return 3 * Math.pow(1 - Fe, 2) * Fe * Pe + 3 * (1 - Fe) * Math.pow(Fe, 2) * fe + Math.pow(Fe, 3)
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L254-L277` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L29) · [Before (L254-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L254-L277)

```diff
-     const VO = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       wO = new Map,
-       BO = function(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!xx) return !1;
-         const Ox = function(xx, Hx) {
-             let Ox = "";
-             for (let rx = 0; Hx.length > rx; rx++) {
-               const xx = Hx[rx];
-               Ox += xx.length + ":" + xx
-             }
-             return xx.length + ":" + xx + "|" + Hx.length + ":" + Ox
-           }(xx, Hx),
-           rx = wO.get(Ox);
-         if (void 0 !== rx) return rx;
-         const Kx = xx.toLowerCase(),
- ... (8 more removed lines; see GitHub link above)
+     class Qe {
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L279-L524` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L31) · [Before (L279-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L279-L524)

```diff
-         this._buckets = {}, this._onBucketRateLimited = xx._onBucketRateLimited, this._bucketSize = ZO(xx.bucketSize, 0, 100, xx._logger), this._refillRate = ZO(xx.refillRate, 0, this._bucketSize, xx._logger), this._refillInterval = ZO(xx.refillInterval, 0, 864e5, xx._logger)
-       }
-       _applyRefill(xx, Hx) {
-         const Ox = Math.floor((Hx - xx.lastAccess) / this._refillInterval);
-         Ox > 0 && (xx.tokens = Math.min(xx.tokens + Ox * this._refillRate, this._bucketSize), xx.lastAccess = xx.lastAccess + Ox * this._refillInterval)
-       }
-       consumeRateLimit(xx) {
-         var Hx;
-         const Ox = Date.now(),
-           rx = String(xx);
-         let Kx = this._buckets[rx];
-         return Kx ? this._applyRefill(Kx, Ox) : (Kx = {
-           tokens: this._bucketSize,
-           lastAccess: Ox
-         }, this._buckets[rx] = Kx), 0 === Kx.tokens || (Kx.tokens--, 0 === Kx.tokens && (null === (Hx = this._onBucketRateLimited) || void 0 === Hx || Hx.call(this, xx)), 0 === Kx.tokens)
-       }
- ... (230 more removed lines; see GitHub link above)
+         this._radians = ee, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L530` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L33-L34) · [Before (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L526-L530)

```diff
-       remainingMs() {
-         const xx = Date.now();
-         if (this._installedAt - 5e3 > xx) return this.reset(), 0;
-         const Hx = Math.min(hK, Math.max(0, this._until - xx));
-         return 0 === Hx && this.reset(), Hx
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L532-L533` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L36-L37) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L532-L533)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
+       radians() {
+         return this._radians
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L536` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L39-L42) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       static BetweenTwoPoints(ee, Me) {
+         const Pe = Me.subtract(ee),
+           Be = Math.atan2(Pe.y, Pe.x);
+         return new Qe(Be)
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L538-L570` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L44-L51) · [Before (L538-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L538-L570)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
-       }
-     };
-     const JK = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
- 
-     function tK(xx, Hx) {
-       return "string" == typeof(Ox = xx) && JK.test(Ox) ? xx : Hx();
-       var Ox
-     }
- 
-     function SK(xx, Hx) {
-       const Ox = new Error(Hx);
-       try {
-         Object.defineProperty(Ox, "name", {
-           value: xx,
- ... (17 more removed lines; see GitHub link above)
+       static BetweenTwoVectors(ee, Me) {
+         let Pe = ee.lengthSquared() * Me.lengthSquared();
+         if (0 === Pe) return new Qe(Math.PI / 2);
+         Pe = Math.sqrt(Pe);
+         let Be = ee.dot(Me) / Pe;
+         Be = (0, fe.Clamp)(Be, -1, 1);
+         const Ee = Math.acos(Be);
+         return new Qe(Ee)
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L572-L637` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L53-L54) · [Before (L572-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L572-L637)

```diff
-     }
- 
-     function iK(xx, Hx) {
-       const Ox = setTimeout(xx, Hx);
-       return null != Ox && Ox.unref && (null == Ox || Ox.unref()), Ox
-     }
- 
-     function XK(xx, Hx, Ox) {
-       return IK.apply(this, arguments)
-     }
- 
-     function IK() {
-       return (IK = LO((function*(xx, Hx, Ox) {
-         let rx;
-         try {
-           return yield Promise.race([xx, new Promise(((xx, Kx) => {
- ... (50 more removed lines; see GitHub link above)
+       static FromRadians(ee) {
+         return new Qe(ee)
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L639-L649` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L56-L57) · [Before (L639-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L639-L649)

```diff
-       return Ox
-     }
- 
-     function fK(xx) {
-       for (var Hx = 1; arguments.length > Hx; Hx++) {
-         var Ox = null != arguments[Hx] ? arguments[Hx] : {};
-         Hx % 2 ? AK(Object(Ox), !0).forEach((function(Hx) {
-           NK(xx, Hx, Ox[Hx])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : AK(Object(Ox)).forEach((function(Hx) {
-           Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
-         }))
+       static FromDegrees(ee) {
+         return new Qe(ee * Math.PI / 180)
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L686-L690` → after: `L60-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L60-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L60-L74) · [Before (L686-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L686-L690)

```diff
- 
-     function YK(xx, Hx, Ox) {
-       return xx && Ox ? Hx.length === Object.keys(Ox).length && Hx.every((Hx => xx[Hx] === Ox[Hx])) : xx === Ox
-     }
-     var FK = class {
+     class Fe {
+       constructor(ee, Me, Pe) {
+         this.startPoint = ee, this.midPoint = Me, this.endPoint = Pe;
+         const Be = Math.pow(Me.x, 2) + Math.pow(Me.y, 2),
+           fe = (Math.pow(ee.x, 2) + Math.pow(ee.y, 2) - Be) / 2,
+           Ne = (Be - Math.pow(Pe.x, 2) - Math.pow(Pe.y, 2)) / 2,
+           Fe = (ee.x - Me.x) * (Me.y - Pe.y) - (Me.x - Pe.x) * (ee.y - Me.y);
+         this.centerPoint = new Ee.s((fe * (Me.y - Pe.y) - Ne * (ee.y - Me.y)) / Fe, ((ee.x - Me.x) * Ne - (Me.x - Pe.x) * fe) / Fe), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Qe.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const ge = this.startAngle.degrees();
+         let Ue = Qe.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           Ke = Qe.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         Ue - ge > 180 && (Ue -= 360), Ue - ge < -180 && (Ue += 360), Ke - Ue > 180 && (Ke -= 360), Ke - Ue < -180 && (Ke += 360), this.orientation = Ue - ge < 0 ? 0 : 1, this.angle = Qe.FromDegrees(0 === this.orientation ? ge - Ke : Ke - ge)
+       }
+     }
+     class ge {
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L692-L706` → after: `L76-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L76-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L76-L147) · [Before (L692-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L692-L706)

```diff
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = xx, this.stackParser = Hx, this.modifiers = Ox
-       }
-       buildFromUnknown(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const Ox = Hx && Hx.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           rx = this.buildCoercingContext(Ox, Hx, 0).apply(xx),
-           Kx = this.buildParsingContext(Hx),
-           hx = this.parseStacktrace(rx, Kx);
-         return {
-           $exception_list: this.convertToExceptionList(hx, Ox),
-           $exception_level: "error"
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ee.s(ee, Me))
+       }
+       addLineTo(ee, Me) {
+         if (this.closed) return this;
+         const Pe = new Ee.s(ee, Me),
+           Be = this._points[this._points.length - 1];
+         return this._points.push(Pe), this._length += Pe.subtract(Be).length(), this
+       }
+       addArcTo(ee, Me, Pe, Be) {
+         let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const Ne = this._points[this._points.length - 1],
+           Qe = new Ee.s(ee, Me),
+           ge = new Ee.s(Pe, Be),
+           Ue = new Fe(Ne, Qe, ge);
+         let Ke = Ue.angle.radians() / fe;
+ ... (56 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L709-L714` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L151-L152) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L709-L714)

```diff
-       modifyFrames(xx) {
-         var Hx = this;
-         return LO((function*() {
-           for (const Ox of xx) Ox.stacktrace && Ox.stacktrace.frames && TO(Ox.stacktrace.frames) && (Ox.stacktrace.frames = yield Hx.applyModifiers(Ox.stacktrace.frames));
-           return xx
-         }))()
+       close() {
+         return this.closed = !0, this
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L716-L722` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L154-L158) · [Before (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L716-L722)

```diff
-       coerceFallback(xx) {
-         var Hx;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (Hx = xx.syntheticException) || void 0 === Hx ? void 0 : Hx.stack,
-           synthetic: !0
+       length() {
+         let ee = this._length;
+         if (this.closed) {
+           const Me = this._points[this._points.length - 1];
+           ee += this._points[0].subtract(Me).length()
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L725-L735` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L162-L166) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L725-L735)

```diff
-       parseStacktrace(xx, Hx) {
-         var Ox;
-         let rx, Kx;
-         if (null != xx.cause && (rx = this.parseStacktrace(xx.cause, Hx)), "" != xx.stack && null != xx.stack) try {
-           Kx = this.applyChunkIds(this.stackParser(xx.stack, xx.synthetic ? Hx.skipFirstLines : 0), Hx.chunkIdMap)
-         } catch (xx) {}
-         return fK(fK({}, xx), {}, {
-           cause: rx,
-           stack: Kx,
-           errors: null === (Ox = xx.errors) || void 0 === Ox ? void 0 : Ox.map((xx => this.parseStacktrace(xx, Hx)))
-         })
+       area() {
+         const ee = this._points.length;
+         let Me = 0;
+         for (let Pe = ee - 1, Be = 0; Be < ee; Pe = Be++) Me += this._points[Pe].x * this._points[Be].y - this._points[Be].x * this._points[Pe].y;
+         return .5 * Me
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L737-L738` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L168-L169) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L737-L738)

```diff
-       applyChunkIds(xx, Hx) {
-         return xx.map((xx => (xx.filename && Hx && (xx.chunk_id = Hx[xx.filename]), xx)))
+       getPoints() {
+         return this._points
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L740-L743` → after: `L171-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L171-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L171-L187) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L740-L743)

```diff
-       applyCoercers(xx, Hx) {
-         for (const Ox of this.coercers)
-           if (Ox.match(xx)) return Ox.coerce(xx, Hx);
-         return this.coerceFallback(Hx)
+       getPointAtLengthPosition(ee) {
+         if (ee < 0 || ee > 1) return Ee.s.Zero();
+         const Me = ee * this.length();
+         let Pe = 0;
+         for (let Be = 0; Be < this._points.length; Be++) {
+           const ee = (Be + 1) % this._points.length,
+             fe = this._points[Be],
+             Ne = this._points[ee].subtract(fe),
+             Qe = Ne.length() + Pe;
+           if (Me >= Pe && Me <= Qe) {
+             const ee = Ne.normalize(),
+               Be = Me - Pe;
+             return new Ee.s(fe.x + ee.x * Be, fe.y + ee.y * Be)
+           }
+           Pe = Qe
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L745-L751` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L189-L190) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L745-L751)

```diff
-       applyModifiers(xx) {
-         var Hx = this;
-         return LO((function*() {
-           let Ox = xx;
-           for (const xx of Hx.modifiers) Ox = yield xx(Ox);
-           return Ox
-         }))()
+       static StartingAt(ee, Me) {
+         return new ge(ee, Me)
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L753` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L192-L195) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L753)

```diff
-       convertToExceptionList(xx, Hx) {
+     }
+     class Ue {
+       static CreateQuadraticBezier(ee, Me, Pe, Be) {
+         Be = Be > 2 ? Be : 3;
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L755-L792` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L197-L199) · [Before (L755-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L755-L792)

```diff
-           rx = (xx, Kx, hx) => {
-             var cx;
-             const Jx = Ox.length,
-               tx = void 0 === Kx ? fK(fK({
-                 type: "string" == typeof Hx.type && Hx.type.length > 0 ? Hx.type : "generic"
-               }, "boolean" == typeof Hx.handled ? {
-                 handled: Hx.handled
-               } : void 0 === Hx.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof Hx.synthetic ? Hx.synthetic : xx.synthetic,
-                 exception_id: Jx
-               }) : {
-                 type: "chained",
-                 source: hx,
-                 synthetic: xx.synthetic,
- ... (22 more removed lines; see GitHub link above)
+           Ne = (ee, Me, Pe, Be) => (1 - ee) * (1 - ee) * Me + 2 * ee * (1 - ee) * Pe + ee * ee * Be;
+         for (let Qe = 0; Qe <= Be; Qe++) fe.push(new Ee.v(Ne(Qe / Be, ee.x, Me.x, Pe.x), Ne(Qe / Be, ee.y, Me.y, Pe.y), Ne(Qe / Be, ee.z, Me.z, Pe.z)));
+         return new Ue(fe)
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L794-L808` → after: `L201-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L201-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L201-L206) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L794-L808)

```diff
-       getAggregateErrors(xx) {
-         try {
-           if (lO(xx)) {
-             let Ox = Object.getPrototypeOf(xx);
-             for (let rx = 0; Ox && 100 > rx; rx++) {
-               var Hx;
-               const rx = null === (Hx = Object.getOwnPropertyDescriptor(Ox, "constructor")) || void 0 === Hx ? void 0 : Hx.value;
-               if ("function" == typeof rx && "AggregateError" === rx.name) {
-                 const Hx = xx.errors;
-                 return TO(Hx) ? Hx : void 0
-               }
-               Ox = Object.getPrototypeOf(Ox)
-             }
-           }
-         } catch (xx) {}
+       static CreateCubicBezier(ee, Me, Pe, Be, fe) {
+         fe = fe > 3 ? fe : 4;
+         const Ne = [],
+           Qe = (ee, Me, Pe, Be, fe) => (1 - ee) * (1 - ee) * (1 - ee) * Me + 3 * ee * (1 - ee) * (1 - ee) * Pe + 3 * ee * ee * (1 - ee) * Be + ee * ee * ee * fe;
+         for (let Fe = 0; Fe <= fe; Fe++) Ne.push(new Ee.v(Qe(Fe / fe, ee.x, Me.x, Pe.x, Be.x), Qe(Fe / fe, ee.y, Me.y, Pe.y, Be.y), Qe(Fe / fe, ee.z, Me.z, Pe.z, Be.z)));
+         return new Ue(Ne)
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L810-L885` → after: `L208-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L208-L212) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L810-L885)

```diff
-       buildCoercingContext(xx, Hx) {
-         var Ox = this;
-         let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Kx = 0,
-           hx = 0,
-           cx = !1;
-         const Jx = new Set,
-           tx = [],
-           Sx = {},
-           Dx = function(xx, Hx) {
-             let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Dx = ox(Hx, rx),
-               ix = Dx.apply;
-             if (Dx.apply = Hx => {
-                 tx.push(xx);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       static CreateHermiteSpline(ee, Me, Pe, Be, fe) {
+         const Ne = [],
+           Qe = 1 / fe;
+         for (let Fe = 0; Fe <= fe; Fe++) Ne.push(Ee.v.Hermite(ee, Me, Pe, Be, Fe * Qe));
+         return new Ue(Ne)
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L887-L933` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L214-L217) · [Before (L887-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L887-L933)

```diff
-     };
-     const uK = /^([a-z][a-z0-9.+-]+):/i,
-       dK = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
- 
-     function GK(xx) {
-       if (!xx || "<anonymous>" === xx) return !1;
-       const Hx = uK.exec(xx);
-       return !Hx || dK.includes(Hx[1].toLowerCase())
-     }
- 
-     function bK(xx, Hx, Ox, rx, Kx) {
-       const hx = {
-         platform: xx,
-         filename: Hx,
-         function: "<anonymous>" === Ox ? "?" : Ox,
-         in_app: GK(Hx)
- ... (31 more removed lines; see GitHub link above)
+       static CreateCatmullRomSpline(ee, Me, Pe) {
+         const Be = [],
+           fe = 1 / Me;
+         let Ne = 0;
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L935-L1045` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L219-L222) · [Before (L935-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L935-L1045)

```diff
-           if (Ox[3] && Ox[3].indexOf(" > eval") > -1) {
-             const xx = eK.exec(Ox[3]);
-             xx && (Ox[1] = Ox[1] || "eval", Ox[3] = xx[1], Ox[4] = xx[2], Ox[5] = "")
-           }
-           let xx = Ox[3],
-             rx = Ox[1] || "?";
-           return [rx, xx] = MK(rx, xx), bK(Hx, xx, rx, Ox[4] ? +Ox[4] : void 0, Ox[5] ? +Ox[5] : void 0)
-         }
-       },
-       EK = /\(error: (.*)\)/;
- 
-     function RK(xx, Hx) {
-       return xx.filename === Hx.filename && xx.function === Hx.function && xx.module === Hx.module && xx.lineno === Hx.lineno && xx.colno === Hx.colno
-     }
- 
-     function UK(xx) {
- ... (95 more removed lines; see GitHub link above)
+           const Pe = ee.length;
+           for (let Qe = 0; Qe < Pe; Qe++) {
+             Ne = 0;
+             for (let Fe = 0; Fe < Me; Fe++) Be.push(Ee.v.CatmullRom(ee[Qe % Pe], ee[(Qe + 1) % Pe], ee[(Qe + 2) % Pe], ee[(Qe + 3) % Pe], Ne)), Ne += fe
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1047-L1062` → after: `L224-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L224-L231) · [Before (L1047-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1047-L1062)

```diff
-         }
-         getType(xx) {
-           return xx.name || xx.constructor.name
-         }
-         getMessage(xx, Hx) {
-           const Ox = xx.message;
-           return String(Ox.error && "string" == typeof Ox.error.message ? Ox.error.message : Ox)
-         }
-         getStack(xx) {
-           try {
-             const Hx = xx.stacktrace;
-             if ("string" == typeof Hx && Hx.length > 0) return Hx;
-             const Ox = xx.stack;
-             return "string" == typeof Ox && Ox.length > 0 ? Ox : void 0
-           } catch (xx) {
-             return
+           Be.push(Be[0])
+         } else {
+           const Pe = [];
+           Pe.push(ee[0].clone()), Pe.push(...ee), Pe.push(ee[ee.length - 1].clone());
+           let Qe = 0;
+           for (; Qe < Pe.length - 3; Qe++) {
+             Ne = 0;
+             for (let ee = 0; ee < Me; ee++) Be.push(Ee.v.CatmullRom(Pe[Qe], Pe[Qe + 1], Pe[Qe + 2], Pe[Qe + 3], Ne)), Ne += fe
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1065-L1093` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L235) · [Before (L1065-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1065-L1093)

```diff
-       },
-       CK = class {
-         match(xx) {
-           return !!nO(xx, "ErrorEvent") && (null != xx.error || this._hasUsableMessage(xx))
-         }
-         coerce(xx, Hx) {
-           var Ox;
-           if (null != xx.error) return Hx.apply(xx.error);
-           const rx = Hx.apply(xx.message);
-           return fK(fK({}, rx), {}, {
-             stack: null !== (Ox = this._buildLocationStack(xx)) && void 0 !== Ox ? Ox : rx.stack,
-             synthetic: !0
-           })
-         }
-         _hasUsableMessage(xx) {
-           return YO(xx.message) && xx.message.length > 0
- ... (13 more removed lines; see GitHub link above)
+         return new Ue(Be)
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1095-L1102` → after: `L237-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L237-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L237-L269) · [Before (L1095-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1095-L1102)

```diff
-       coerce(xx, Hx) {
-         var Ox;
-         const [rx, Kx] = this.getInfos(xx);
-         return {
-           type: null != rx ? rx : "Error",
-           value: null != Kx ? Kx : xx,
-           stack: null === (Ox = Hx.syntheticException) || void 0 === Ox ? void 0 : Ox.stack,
-           synthetic: !0
+       static ArcThru3Points(ee, Me, Pe) {
+         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const Qe = [],
+           Fe = Me.subtract(ee),
+           ge = Pe.subtract(Me),
+           Ke = ee.subtract(Pe),
+           ke = Ee.v.Cross(Fe, ge),
+           ie = ke.length();
+         if (ie < Math.pow(10, -8)) return new Ue(Qe);
+         const de = Fe.lengthSquared(),
+           me = ge.lengthSquared(),
+           Oe = Ke.lengthSquared(),
+           Re = ke.lengthSquared(),
+           ue = .5 * Fe.length() * ge.length() * Ke.length() / ie,
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1256-L1296` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L274) · [Before (L1256-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1256-L1296)

```diff
-         this._entries = [], this._totalBytes = 0, this._config = Sh(xx)
-       }
-       setConfig(xx) {
-         this._config = Sh(xx), this._trimToMaxBytes()
-       }
-       add(xx) {
-         const Hx = function(xx) {
-           let Hx;
-           try {
-             Hx = jO(xx)
-           } catch (xx) {
-             return
-           }
-           try {
-             const xx = JSON.parse(Hx);
-             if (!PO(xx)) return;
- ... (25 more removed lines; see GitHub link above)
+         this._length = 0, this._points = ee, this._length = this._computeLength(ee)
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1298-L1299` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L276-L277) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((xx => xx.step))
+       getPoints() {
+         return this._points
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1301-L1302` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L279-L280) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+       length() {
+         return this._length
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1304-L1311` → after: `L282-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L282-L287) · [Before (L1304-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1304-L1311)

```diff
-       size() {
-         return this._entries.length
-       }
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const xx = this._entries.shift();
-           xx && (this._totalBytes -= xx.bytes)
-         }
+       continue (ee) {
+         const Me = this._points[this._points.length - 1],
+           Pe = this._points.slice(),
+           Be = ee.getPoints();
+         for (let fe = 1; fe < Be.length; fe++) Pe.push(Be[fe].subtract(Be[0]).add(Me));
+         return new Ue(Pe)
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1313-L1324` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L289-L291) · [Before (L1313-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1313-L1324)

```diff
-     };
- 
-     function oh(xx, Hx) {
-       if (!GO(xx) || 1 / 0 === xx || -1 / 0 === xx) return Hx;
-       const Ox = Math.floor(xx);
-       return 0 > Ox ? Hx : Ox
-     }
-     const ih = xx => {
-       if ("string" != typeof xx) return xx;
-       try {
-         return JSON.parse(xx)
-       } catch (Kx) {
+       _computeLength(ee) {
+         let Me = 0;
+         for (let Pe = 1; Pe < ee.length; Pe++) Me += ee[Pe].subtract(ee[Pe - 1]).length();
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1554-L1556` → after: `L295-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L295-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L295-L306) · [Before (L1554-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1554-L1556)

```diff
- 
-     function Jc(xx, Hx) {
-       return xx.replace(nh, (Ox => function(xx, Hx) {
+   },
+   41285: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee
+     });
+     var Be = Pe(41287);
+     const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
+       ...ee
+     } : null : ee.clone(Me) : null;
+     class Ee {
+       static DeepCopy(ee, Me, Pe, Ee) {
+         let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1558-L1573` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L308-L312) · [Before (L1558-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1558-L1573)

```diff
-           if (!xx.includes("://")) return [];
-           const Hx = [...xx.matchAll(Rh)].map((xx => xx.index)),
-             Ox = [],
-             rx = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
-             };
-           let Kx = 0,
-             hx = !1,
-             cx = "";
-           for (let Jx = 0; xx.length > Jx && Hx.length > Kx; Jx++) {
-             Hx[Kx] === Jx && (Jx > 0 && "=" !== cx && Ox.push(Jx), Kx++);
-             const tx = xx[Jx];
-             hc(tx, rx, cx) ? (cx = tx, hx = !0) : hx && "=&".includes(tx) && (cx = tx)
-           }
+           const Me = [];
+           do {
+             const Pe = Object.getOwnPropertyNames(ee);
+             for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
+           } while (ee = Object.getPrototypeOf(ee));
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1859-L1861` → after: `L316-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L316-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L316-L331) · [Before (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1859-L1861)

```diff
-           let xx;
-           try {
-             xx = Dx[Ox]
+           if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
+           if (ge.endsWith("Observable")) continue;
+           if (Pe && -1 !== Pe.indexOf(ge)) continue;
+           const Qe = ee[ge],
+             Ue = typeof Qe;
+           if ("function" !== Ue) try {
+             if ("object" === Ue)
+               if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
+               else if (Qe instanceof Array) {
+               if (Me[ge] = [], Qe.length > 0)
+                 if ("object" == typeof Qe[0])
+                   for (let ee = 0; ee < Qe.length; ee++) {
+                     const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
+                   } else Me[ge] = Qe.slice(0)
+             } else Me[ge] = fe(Qe, Me, Ne);
+             else Me[ge] = Qe
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1863` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L333) · [Before (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1863)

```diff
-             xx = OK
+             Be.d.Warn(Fe.message)
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1929-L2469` → after: `L338-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L338-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L338-L341) · [Before (L1929-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L1929-L2469)

```diff
- 
-     function Gc(xx, Hx, Ox, rx) {
-       const Kx = Math.min(Math.max(0, Hx - 1), 6),
-         hx = xx * Math.pow(2, Kx);
-       return Math.round((void 0 === rx ? hx : Math.min(hx, Math.max(rx, xx))) * Ox)
-     }
-     var bc = class {
-       constructor(xx, Hx, Ox, rx, Kx) {
-         let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           cx = arguments.length > 6 ? arguments[6] : void 0;
-         var Jx;
-         this._instance = xx, this._config = Hx, this._logger = Ox, this._getContext = rx, this._onReady = Kx, this._waitForStoragePersist = hx, this._scopeName = cx, this._flushTimer = new uc((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
-       }
-       clearQueue() {
-         this._queueGeneration++, this._instance.setPersistedProperty(tO.LogsQueue, [])
-       }
- ... (525 more removed lines; see GitHub link above)
+   },
+   41287: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Be
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2471-L2991` → after: `L343-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L343-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L343-L388) · [Before (L2471-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L2471-L2991)

```diff
-     var kc = class xx {
-         constructor(xx) {
-           if (this.bytes = xx, 16 !== xx.length) throw new TypeError("not 128-bit length")
-         }
-         static fromFieldsV7(Hx, Ox, rx, Kx) {
-           if (!Number.isInteger(Hx) || !Number.isInteger(Ox) || !Number.isInteger(rx) || !Number.isInteger(Kx) || 0 > Hx || 0 > Ox || 0 > rx || 0 > Kx || Hx > 0xffffffffffff || Ox > 4095 || rx > 1073741823 || Kx > 4294967295) throw new RangeError("invalid field value");
-           const hx = new Uint8Array(16);
-           return hx[0] = Hx / Math.pow(2, 40), hx[1] = Hx / Math.pow(2, 32), hx[2] = Hx / Math.pow(2, 24), hx[3] = Hx / Math.pow(2, 16), hx[4] = Hx / 256, hx[5] = Hx, hx[6] = 112 | Ox >>> 8, hx[7] = Ox, hx[8] = 128 | rx >>> 24, hx[9] = rx >>> 16, hx[10] = rx >>> 8, hx[11] = rx, h … [truncated]
-         }
-         toString() {
-           let xx = "";
-           for (let Hx = 0; this.bytes.length > Hx; Hx++) xx = xx + (this.bytes[Hx] >>> 4).toString(16) + (15 & this.bytes[Hx]).toString(16), 3 !== Hx && 5 !== Hx && 7 !== Hx && 9 !== Hx || (xx += "-");
-           if (36 !== xx.length) throw new Error("Invalid UUIDv7 was generated");
-           return xx
-         }
-         clone() {
- ... (505 more removed lines; see GitHub link above)
+     class Be {
+       static _CheckLimit(ee, Me) {
+         let Pe = Be._LogLimitOutputs[ee];
+         return Pe ? Pe.current++ : (Pe = {
+           limit: Me,
+           current: 1
+         }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
+       }
+       static _GenerateLimitMessage(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Pe = Be._LogLimitOutputs[ee];
+         if (!Pe || !Be.MessageLimitReached) return;
+         const fe = this._Levels[Me];
+         Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
+       }
+       static _AddLogEntry(ee) {
+ ... (30 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2993-L12783` → after: `L390-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L390-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/290.js#L390-L408) · [Before (L2993-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/290.js#L2993-L12783)

```diff
-           if (CJ(Ox)) return kJ(Ox);
-         for (const Ox of Hx) {
-           try {
-             if ("pointer" !== (null == CH ? void 0 : CH.getComputedStyle(Ox).getPropertyValue("cursor"))) break
-           } catch (xx) {
-             break
-           }
-           const Hx = kJ(Ox);
-           if (Hx.safeText || Hx.ariaLabel) return Hx
-         }
-         return kJ(xx)
-       }(xx, Jx)) || RJ(Jx, Ox))
-     }
-     const Ht = xx => !xx || GJ(xx, "html") || !dJ(xx),
-       Ot = (xx, Hx) => {
-         if (!CH || Ht(xx)) return {
- ... (9775 more removed lines; see GitHub link above)
+           if ((ee & Pe) === Pe) {
+             const ee = this._Levels[Pe];
+             Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
+           }
+       }
+     }
+     Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L12` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L4-L17) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L4-L12)

```diff
-   42513: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       playDocsSound: () => tx
-     });
-     var rx = Ox(6030),
-       Kx = Ox(38772),
-       hx = Ox(1373),
-       cx = Ox(38781);
-     const Jx = new Map;
+   41399: (ee, Me, Pe) => {
+     var Be = {
+       "./cape_cow_cream.png": 29561,
+       "./cape_cow_normal.png": 29567,
+       "./cape_creator_level1.png": 29569,
+       "./cape_creator_level2.png": 29574,
+       "./cape_creator_level3.png": 29577,
+       "./cape_none.png": 29586,
+       "./cape_pig.png": 29590,
+       "./cape_sheep.png": 29594,
+       "./cape_super.png": 29602,
+       "./cape_super_inverted.png": 29604,
+       "./cape_youtuber.png": 29613
+     };
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L14-L39` → after: `L19-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L19-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L19-L57) · [Before (L14-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L14-L39)

```diff
-     function tx(xx, Hx, Ox, tx, Sx) {
-       let Dx, ox = 0;
-       if (Hx) Dx = new rx.Howl({
-         src: [`${hx.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
-         html5: !0,
-         volume: Ox
-       });
-       else {
-         const Hx = (0, Kx.v)(xx);
-         ox = Hx.ms / 1e3, Dx = Jx.get(xx), Dx || (Dx = new rx.Howl({
-           src: [...Hx.src],
-           volume: 1
-         }), Jx.set(xx, Dx))
-       }
-       const ix = Hx ? Dx.play() : Dx.play(cx.c);
-       Dx.volume(Ox, ix), tx > 0 && Dx.seek(tx, ix);
- ... (10 more removed lines; see GitHub link above)
+     function fe(ee) {
+       var Me = Ee(ee);
+       return Pe(Me)
+     }
+ 
+     function Ee(ee) {
+       if (!Pe.o(Be, ee)) {
+         var Me = new Error("Cannot find module '" + ee + "'");
+         throw Me.code = "MODULE_NOT_FOUND", Me
+       }
+       return Be[ee]
+     }
+     fe.keys = function() {
+       return Object.keys(Be)
+     }, fe.resolve = Ee, ee.exports = fe, fe.id = 41399
+   },
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L41-L42` → after: `L59-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L59-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L59-L181) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L41-L42)

```diff
-         Ax = () => {
-           jx(!1)
+         half: [Me.width / 2, Me.height / 2, Me.depth / 2]
+       }
+     }
+     Pe.d(Me, {
+       d: () => fe
+     })
+   },
+   41745: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => fe,
+       f: () => Be
+     });
+     const Be = 130,
+       fe = {
+         hat: {
+           hat_0_0: 141,
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L44-L45` → after: `L183-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L183-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L183-L214) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L44-L45)

```diff
-         fx = (Hx, Ox) => {
-           console.error(`Could not play docs sound ${xx}`, Ox), jx(!0)
+         head: {
+           head_10_0: 139,
+           head_10_1: 139,
+           head_10_2: 139,
+           head_10_3: 139,
+           head_10_4: 139,
+           head_10_5: 139,
+           head_10_6: 139,
+           head_11_0: 156,
+           head_11_1: 156,
+           head_11_2: 156,
+           head_11_3: 156,
+           head_11_4: 156,
+           head_11_5: 156,
+           head_11_6: 156,
+           head_14_0: 141,
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L47-L48` → after: `L216-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L216-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L216-L426) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L47-L48)

```diff
-         Tx = (Ox, rx) => {
-           Hx || Jx.get(xx) !== Dx || (Jx.delete(xx), Dx.unload()), fx(Ox, rx)
+         back: {
+           back_11: 135
+         }
+       }
+   },
+   41714: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ee,
+       h: () => ge,
+       j: () => Fe,
+       k: () => Ne
+     });
+     var Be = Pe(228);
+     const fe = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       Ee = "PetRoot";
+     let Ne = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+ ... (195 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L50-L55` → after: `L428-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L428-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L428-L648) · [Before (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L50-L55)

```diff
-       return Dx.on("play", Nx, ix), Dx.once("end", Ax, ix), Dx.once("loaderror", Tx), Dx.once("playerror", fx, ix), {
-         pause: () => {
-           Dx.pause(ix)
-         },
-         resume: () => {
-           Dx.play(ix)
+         Ue = (0, Ne.c)(Pe.choice, [Qe]), ee.replaceWith(ee.cloneNode(!1))
+       } else "lite" === Pe.requested ? (0, ke.setWebGpuFallbackReason)("load_failed") : "default" === Pe.source && Me.webGpuDefaultOffReason ? (0, ke.setWebGpuFallbackReason)(Me.webGpuDefaultOffReason) : (0, ke.setWebGpuFallbackReason)("not_requested");
+       return (0, Ne.k)({
+         ...Pe,
+         choice: "webgl2",
+         fallbackReason: Ue
+       }), ge.d.followGameGpu(null), {
+         lite: null
+       }
+     }
+ 
+     function re() {
+       return Promise.all([Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(311), Pe.e(305), Pe.e(306), Pe.e(289), Pe.e(0)]).then((() => Pe(55215)))
+     }
+     async function Ie() {
+       return (await re()).createSceneParticleSystem
+ ... (205 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L57-L60` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L650-L651) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L57-L60)

```diff
-         seek: xx => {
-           const Hx = Xx(),
-             Ox = Math.max(xx, 0);
-           Dx.seek(Hx > 0 ? Math.min(Ox, Hx) : Ox, ix)
+         bind(ee) {
+           for (let Me = 0; Me < this.skeleLen; Me++) ee.updateVector3(`skele${Me}`, Ke.sU(this.skele, 3 * Me))
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L62-L64` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L653-L654) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L62-L64)

```diff
-         fW: () => {
-           const xx = Dx.seek(ix);
-           return "number" === typeof xx ? Math.max(0, xx) : 0
+         uniformsVersion() {
+           return this.bonesVersion
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L66-L68` → after: `L656-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L656-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L656-L692) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L66-L68)

```diff
-         getDuration: Xx,
-         setVolume: xx => {
-           Dx.volume(xx, ix)
+         getCustomCode(ee, Me) {
+           return "vertex" !== ee ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: Fe(Me),
+             CUSTOM_VERTEX_UPDATE_POSITION: ge(Me, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: Ue(Me)
+           }
+         }
+       };
+     (0, Ne.m)(ke)
+   },
+   41295: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ue,
+       e: () => Ke
+     });
+     var Be = Pe(39681),
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L70-L71` → after: `L694-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L694-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/291.js#L694-L843) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/291.js#L70-L71)

```diff
-         stop: () => {
-           Ix || (Dx.stop(ix), jx(!1))
+         uniformsVersion: () => 0,
+         getCustomCode(ee, Me) {
+           if ("fragment" !== ee) return null;
+           const Pe = (0, Ee.I)(Me, `vec4 ${ge}(sampler2D s, vec2 uv, float bias)`, `fn ${ge}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
+             Be = (0, Ee.I)(Me, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
+             fe = `${(0,Ee.S)(Me,"vDiffuseUV")} + uvOffset`,
+             Ne = (0, Ee.I)(Me, `${ge}(diffuseSampler, ${fe}, ${(0,Ee.yb)(Me,Qe)})`, `${ge}(diffuseSampler, diffuseSamplerSampler, ${fe}, ${(0,Ee.yb)(Me,Qe)})`);
+           return {
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Pe} {\n\t\t\t\t\t${(0,Ee.A)(Me,"vec4","texel",Be)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ee … [truncated]
+             [(0, Ee.B)(Me)]: `baseColor = ${Ne};`
+           }
+         }
+       };
+     (0, Ne.m)(Ke)
+   },
+   41340: (ee, Me, Pe) => {
+ ... (134 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   42525: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => Zx
+   43847: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ee,
+       f: () => Ne
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L66` → after: `L9-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L9-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L9-L78) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L8-L66)

```diff
-     Ox(7772);
-     var rx = Ox(64),
-       Kx = Ox(42528),
-       hx = Ox(42841),
-       cx = Ox(42973),
-       Jx = Ox(43009),
-       tx = Ox(43021),
-       Sx = Ox(39549),
-       Dx = Ox(39424),
-       ox = Ox(43148),
-       ix = Ox(43201),
-       Xx = (Ox(43233), Ox(1399)),
-       Ix = Ox(212),
-       jx = Ox(1360),
-       Nx = Ox(17),
-       Ax = Ox(4104),
- ... (43 more removed lines; see GitHub link above)
+     var Be = Pe(2277);
+     let fe = !1;
+ 
+     function Ee() {
+       fe = !0
+     }
+ 
+     function Ne() {
+       fe && (fe = !1, (0, Be.c)())
+     }
+   },
+   43698: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       B: () => Ge,
+       D: () => le,
+       H: () => je,
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L69-L447` → after: `L81-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L81-L86) · [Before (L69-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L69-L447)

```diff
-       let {
-         heatmap: Hx,
-         scale: Ox,
-         fullyOpaqueFrom: mx,
-         bounds: px,
-         fitBounds: Ex,
-         schematic: Rx,
-         controls: Ux,
-         onStepTime: qx,
-         onShowAllTime: Lx,
-         onTogglePlaying: Vx,
-         getReadout: Bx = null
-       } = xx;
-       const {
-         t: Zx
-       } = (0, jx.D)(), {
- ... (363 more removed lines; see GitHub link above)
+       let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (ee !== De) {
+         De = ee;
+         for (const ee of [...ve]) ee(De);
+         Me && xe()
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L451-L556` → after: `L90-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L90-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L90-L254) · [Before (L451-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L451-L556)

```diff
-       let {
-         heading: Hx,
-         pitch: Ox,
-         onViewFrom: Kx,
-         onTurn: hx,
-         onFlip: cx
-       } = xx;
-       const {
-         t: Jx
-       } = (0, jx.D)(), tx = (0, rx.useRef)(null), Sx = xH({
-         heading: Hx,
-         pitch: Ox
-       }), Dx = HH(Hx), ox = SH(Sx, Dx), ix = qx + Lx + 2, Xx = Ux.flatMap((xx => [1, -1].map((Hx => {
-         const Ox = JH(xx.direction, Hx);
-         return {
-           ...xx,
- ... (90 more removed lines; see GitHub link above)
+       return ve.add(ee), () => {
+         ve.delete(ee)
+       }
+     }
+ 
+     function Xe() {
+       (0, Qe.h)(Ne.A.Menu, (0, Ee.z)() ? 0 : Ne.A.Menu)
+     }
+ 
+     function le() {
+       Ze = !1, Se = 0, Xe(), xe()
+     }
+ 
+     function Ge(ee) {
+       return be.add(ee), () => {
+         be.delete(ee)
+ ... (149 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L562-L563` → after: `L259-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L259-L267) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L562-L563)

```diff
-         chunkGridOrigin: Kx,
-         camera: hx
+         terrainOpaque: Me,
+         terrainTransparent: Pe,
+         earthSky: Be,
+         skyMeshes: fe,
+         regular: Ee,
+         thin: Ne,
+         line: Qe,
+         text: Fe,
+         particles: ge
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L565-L593` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L269) · [Before (L565-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L565-L593)

```diff
-       if (null === Kx) return;
-       const cx = [hx.position.x, hx.position.y, hx.position.z],
-         Jx = [0, 2].map((xx => Math.floor((cx[xx] + Kx[xx]) / Ix.i.Ro))),
-         tx = xx.chunkGridCentre;
-       if (null !== tx && tx.every(((xx, Hx) => xx === Jx[Hx]))) return;
-       const ox = null === (Hx = null === (Ox = xx.chunkGrid) || void 0 === Ox ? void 0 : Ox.isVisible) || void 0 === Hx || Hx;
-       null === (rx = xx.chunkGrid) || void 0 === rx || rx.dispose();
-       const [Xx, jx] = [0, 2].map(((xx, Hx) => {
-         const Ox = [];
-         for (let rx = Jx[Hx] - sx; rx <= Jx[Hx] + sx + 1; rx++) Ox.push(rx * Ix.i.Ro - Kx[xx]);
-         return Ox
-       })), Nx = -Kx[1], Ax = [];
-       for (const Sx of jx) Ax.push([new Dx.hj(Xx[0], Nx, Sx), new Dx.hj(Xx[Xx.length - 1], Nx, Sx)]);
-       for (const Sx of Xx) Ax.push([new Dx.hj(Sx, Nx, jx[0]), new Dx.hj(Sx, Nx, jx[jx.length - 1])]);
-       const fx = (0, ix.d)("Heatmap3DChunkGrid", {
-         lines: Ax
- ... (13 more removed lines; see GitHub link above)
+       return Me + Pe + Be + fe + Ee + Ne + Qe + Fe + ge
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L597-L609` → after: `L324-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L324-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L324-L357) · [Before (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L597-L609)

```diff
-       const {
-         camera: Hx,
-         translucent: Ox
-       } = xx, rx = [Hx.position.x, Hx.position.y, Hx.position.z], Kx = xx.translucentSortedFrom;
-       if (null !== Kx && Math.hypot(rx[0] - Kx[0], rx[1] - Kx[1], rx[2] - Kx[2]) < mx) return;
-       xx.translucentSortedFrom = rx;
-       const hx = new Float64Array(Ox.count),
-         cx = new Uint32Array(Ox.count);
-       for (let Sx = 0; Sx < Ox.count; Sx++) {
-         const xx = Ox.WN[3 * Sx] - rx[0],
-           Hx = Ox.WN[3 * Sx + 1] - rx[1],
-           Kx = Ox.WN[3 * Sx + 2] - rx[2];
-         hx[Sx] = xx * xx + Hx * Hx + Kx * Kx, cx[Sx] = Sx
+       const Me = (0, Ee.e)();
+       return null !== Me && +ee === Me.api.localId
+     }
+ 
+     function ke() {
+       Ue || (Ue = !0, (0, Fe.j)(Ne.n, (ee => {
+         var Me, Pe;
+         const Be = (0, Qe.g)(Ne.n, ee);
+         if (!(0, Qe.e)(Be)) return;
+         const fe = Be;
+         Ke(fe.Ue) && ie(fe.Ke, {
+           icon: fe.ie,
+           level: fe.Oe,
+           displayName: null !== (Me = fe.ke) && void 0 !== Me ? Me : null,
+           durationMs: null !== (Pe = fe.de) && void 0 !== Pe ? Pe : null
+         })
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L620-L624` → after: `L374-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L374-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L374-L417) · [Before (L620-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L620-L624)

```diff
-       const Ox = (Ox, rx, Kx) => new Dx.hj(0 === Ox ? xx[0] : Hx[0], 0 === rx ? xx[1] : Hx[1], 0 === Kx ? xx[2] : Hx[2]),
-         rx = [];
-       for (const Kx of [0, 1])
-         for (const xx of [0, 1]) rx.push([Ox(0, Kx, xx), Ox(1, Kx, xx)], [Ox(Kx, 0, xx), Ox(Kx, 1, xx)], [Ox(Kx, xx, 0), Ox(Kx, xx, 1)]);
-       return rx
+       var Pe;
+       return null === (Pe = ge.get(ee)) || void 0 === Pe ? void 0 : Pe[Me]
+     }(0, Ne.j)(Be.kc.NewOtherEntitySettings, (ee => {
+       ee.payloadKind === fe.dc.Msgpack && Fe.some((Me => function(ee, Me) {
+         const Pe = Me[0];
+         for (let Be = ee.indexOf(Pe); - 1 !== Be && Be + Me.length <= ee.length; Be = ee.indexOf(Pe, Be + 1)) {
+           let Pe = 1;
+           for (; Pe < Me.length && ee[Be + Pe] === Me[Pe];) Pe++;
+           if (Pe === Me.length) return !0
+         }
+         return !1
+       }(ee.payload, Me))) && function(ee) {
+         if (null === ee || "object" !== typeof ee || null === ee.settings || "object" !== typeof ee.settings) return;
+         const Me = String(ee.eId),
+           Pe = ee.settings;
+         let Be = ge.get(Me);
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L628` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L422) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L628)

```diff
-       return [Math.sin(xx.heading) * Math.cos(xx.pitch), -Math.sin(xx.pitch), Math.cos(xx.heading) * Math.cos(xx.pitch)]
+       return ke.add(ee)
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L632-L652` → after: `L426-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L426-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L426-L465) · [Before (L632-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L632-L652)

```diff
-       return [Math.cos(xx), 0, -Math.sin(xx)]
-     }
- 
-     function OH(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: px,
-         pitch: Ex
-       };
-       const Kx = [xx.max[0] - xx.min[0], xx.max[1] - xx.min[1], xx.max[2] - xx.min[2]],
-         hx = xH(rx),
-         cx = HH(rx.heading),
-         Jx = SH(hx, cx),
-         tx = Math.tan(Ox / 2),
-         Sx = tx * Hx;
-       let Dx = 1;
-       for (const ox of [-Kx[0] / 2, Kx[0] / 2])
- ... (5 more removed lines; see GitHub link above)
+       ke.callEach(ee, "a roster listener")
+     }(0, Fe.j)(Ne.W, (ee => {
+       const Me = (0, Qe.g)(Ne.W, ee);
+       if (void 0 === Me) return;
+       const Pe = Me.Ze.some((ee => {
+           let {
+             Se: Me,
+             Ie: Pe
+           } = ee;
+           return null !== Pe && ge.has(Me) && ge.getName(Me) !== Pe
+         })),
+         {
+           added: Be,
+           removed: Ee,
+           settingChanges: Fe
+         } = ge.apply(Me),
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L654-L657` → after: `L467-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L467-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L467-L474) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L654-L657)

```diff
-       return {
-         position: cH([xx.min[0] + Kx[0] / 2, xx.min[1] + Kx[1] / 2, xx.min[2] + Kx[2] / 2], JH(hx, -Dx * Rx)),
-         heading: rx.heading,
-         pitch: rx.pitch
+           of Me) Ue[ee] = {
+           ...Ue[ee],
+           [Pe]: Be
+         };
+         de({
+           kind: "cosmetics",
+           updates: Me
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L659` → after: `L476-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L476-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L476-L503) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L659)

```diff
-     }
+     })), (0, Fe.f)((() => {
+       ge.clear(), Ue = {}, fe.c.clear(), de({
+         kind: "reset"
+       })
+     })), (0, Fe.h)((() => {
+       ge.clear(), de({
+         kind: "reset"
+       })
+     }))
+   },
+   43834: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ae,
+       f: () => Oe,
+       j: () => Je,
+       k: () => Xe
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L661-L665` → after: `L505-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L505-L512) · [Before (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L661-L665)

```diff
-     function rH(xx, Hx, Ox) {
-       const rx = hH(xx),
-         Kx = hH(Ox),
-         hx = cH(xx.position, JH(Hx, -1)),
-         cx = [0, 1, 2].reduce(((xx, Hx) => cH(xx, JH(Kx[Hx], tH(hx, rx[Hx])))), [0, 0, 0]);
+     function de(ee) {
+       let {
+         deadEId: Me,
+         killerEId: Pe,
+         killerLifeformType: Be,
+         withItem: fe,
+         killstreak: Ee
+       } = ee;
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L667-L669` → after: `L514-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L514-L522) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L667-L669)

```diff
-         position: cH(Hx, cx),
-         heading: Ox.heading,
-         pitch: Ox.pitch
+         killer: Se({
+           eId: Pe,
+           lifeformType: Be
+         }),
+         victim: Se({
+           eId: Me
+         }),
+         withItem: fe,
+         killstreak: Ee
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L674` → after: `L527-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L527-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L527-L537) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L674)

```diff
-       return JH(cH(xx.min, xx.max), .5)
+       let {
+         killer: Me,
+         victim: Pe,
+         withItem: Be
+       } = ee;
+       return {
+         killer: Se(Me),
+         victim: Se(Pe),
+         withItem: Be,
+         killstreak: 0
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L678-L680` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L541) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L678-L680)

```diff
-       const Hx = xH(xx),
-         Ox = HH(xx.heading);
-       return [Hx, Ox, SH(Hx, Ox)]
+       be && ne((() => "killed" === ee.kind ? de(ee.body) : me(ee.body)))
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L684` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L547-L548) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L684)

```diff
-       return [xx[0] + Hx[0], xx[1] + Hx[1], xx[2] + Hx[2]]
+       var Pe;
+       return Ke.g.has(ee) ? null === (Pe = Ke.g.getSettings(ee)) || void 0 === Pe ? void 0 : Pe[Me] : (0, Ue.b)(ee, Me)
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L687-L688` → after: `L551-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L551-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L551-L588) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L687-L688)

```diff
-     function JH(xx, Hx) {
-       return [xx[0] * Hx, xx[1] * Hx, xx[2] * Hx]
+     function Se(ee) {
+       var Me, Pe, Ne, Qe, Ue;
+       let {
+         eId: ke,
+         name: ie,
+         colour: de,
+         lifeformType: me
+       } = ee;
+       if (void 0 === ke || null === ke || "" === ke) {
+         const ee = ie || null;
+         return {
+           id: null,
+           shownName: ee,
+           lifeformType: null === ee && null !== me && void 0 !== me ? me : null,
+           colour: de || null,
+           local: !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L691-L692` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L596-L597) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L691-L692)

```diff
-     function tH(xx, Hx) {
-       return xx[0] * Hx[0] + xx[1] * Hx[1] + xx[2] * Hx[2]
+     function ne(ee) {
+       null === De ? (Ie.length === re && Ie.shift(), Ie.push(ee)) : De(ee())
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L695-L696` → after: `L600-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L600-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/292.js#L600-L710) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/292.js#L695-L696)

```diff
-     function SH(xx, Hx) {
-       return [xx[1] * Hx[2] - xx[2] * Hx[1], xx[2] * Hx[0] - xx[0] * Hx[2], xx[0] * Hx[1] - xx[1] * Hx[0]]
+     function Ae() {
+       ve || (ve = !0, (0, ie.j)(Ne.kc.PlayerKilled, (ee => {
+         const Me = (0, ke.j)(ee);
+         (0, ke.e)(Me) && ne((() => de(Me)))
+       })), (0, ie.j)(Ne.kc.CustomKillfeed, (ee => {
+         const Me = (0, ke.j)(ee);
+         (0, ke.e)(Me) && (0, ke.e)(Me.killer) && (0, ke.e)(Me.victim) && ne((() => me(Me)))
+       })), (0, ie.f)((() => {
+         Ie = []
+       })))
+     }
+     const ae = Object.freeze([0, 0, 0]),
+       oe = [0, 0, 0],
+       we = [0, 0, 0],
+       Je = {
+         kill: {
+ ... (95 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   42986: (xx, Hx, Ox) => {
+   41887: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6-L7)

```diff
-       d: () => Nx,
-       h: () => Tx
+       e: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L9-L614` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L8) · [Before (L9-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L9-L614)

```diff
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(42867),
-       cx = Ox(39463),
-       Jx = Ox(39428),
-       tx = Ox(42989),
-       Sx = Ox(41066),
-       Dx = Ox(39478),
-       ox = Ox(42595),
-       ix = Ox(40448),
-       Xx = Ox(40111),
-       Ix = Ox(42681),
-       jx = Ox(42758);
-     let Nx = (() => {
-       var xx;
-       let Hx, Ox, Dx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx = tx.c,
- ... (590 more removed lines; see GitHub link above)
+     const Be = 1e3;
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L617-L639` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L11-L12) · [Before (L617-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L617-L639)

```diff
-       const Ox = xx.type,
-         rx = Nx.GetConstructorFromName(Ox, xx.name, Hx, xx.interaxial_distance, xx.isStereoscopicSideBySide),
-         Kx = jx.c.Parse(rx, xx, Hx);
-       if (void 0 !== xx.parentId && (Kx._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (Kx._waitingParentInstanceIndex = xx.parentInstanceIndex), Kx.inputs && (Kx.inputs.parse(xx), Kx._setupInputs()), xx.upVector && (Kx.upVector = Jx.n.FromArray(xx.upVector … [truncated]
-         const Hx = xx.interaxial_distance ? {
-           interaxialDistance: xx.interaxial_distance
-         } : {};
-         Kx.setCameraRigMode(xx.cameraRigMode, Hx)
-       }
-       if (xx.animations) {
-         for (let Hx = 0; Hx < xx.animations.length; Hx++) {
-           const Ox = xx.animations[Hx],
-             rx = (0, Dx.d)("BABYLON.Animation");
-           rx && Kx.animations.push(rx.Parse(Ox))
-         }
-         tx.c.ParseAnimationRanges(Kx, xx, Hx)
- ... (7 more removed lines; see GitHub link above)
+       const Pe = performance.now() + ee;
+       return 0 !== Me && Math.abs(Pe - Me) < Be ? Me : Pe
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L642` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L15) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L642)

```diff
-   42994: (xx, Hx, Ox) => {
+   41883: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L644` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L17-L18) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L644)

```diff
-       b: () => Kx
+       b: () => Ee,
+       c: () => Ne
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L646` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L20-L21) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L646)

```diff
-     var rx = Ox(39428);
+     var Be = Pe(26),
+       fe = Pe(1650);
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L648-L674` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L23-L24) · [Before (L648-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L648-L674)

```diff
-       constructor(xx, Hx, Ox) {
-         this._cameraPosition = Hx, this._behavior = Ox, this.activeInput = !1, this.speed = 1, this.M_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const xx = this._scene.rj().getDeltaTime(),
-           Hx = this._getEffectiveDeltaMs(xx);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.NHx(0), this.rotationDeltaCurrentFrame.NHx(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.BHx(this._calculateCurrentVelocity(this._p … [truncated]
-       }
-       resetRotationVelocity() {
-         this._rotationVelocity.NHx(0), this.rotationAccumulatedPixels.NHx(0)
-       }
-       resetPanVelocity() {
-         this._panVelocity.NHx(0), this.panAccumulatedPixels.NHx(0)
-       }
- ... (11 more removed lines; see GitHub link above)
+       constructor(ee, Me) {
+         this.sliceEvent = ee, this.slices = Me, this.seq = 0
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L676-L679` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L26-L27) · [Before (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L676-L679)

```diff
-       getFrameIndependentInputScale(xx) {
-         const Hx = 1 - xx;
-         if (Hx <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(xx)) / Hx
+       get(ee) {
+         return this.slices[ee]
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L681-L682` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L29-L30) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L681-L682)

```diff
-       _getEffectiveDeltaMs(xx) {
-         return xx > 0 ? xx : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       set(ee, Me) {
+         this.slices[ee] = Me, Be.i.cU(this.sliceEvent(ee), Me, !0)
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L684-L694` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L32-L37) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L684-L694)

```diff
-       _calculateCurrentVelocity(xx, Hx, Ox) {
-         let rx = xx;
-         const Kx = this._scene.rj().getDeltaTime(),
-           hx = this._getEffectiveDeltaMs(Kx);
-         if (0 === hx) return rx;
-         const cx = this.getFrameIndependentDecay(Ox);
-         if (rx *= cx, 0 !== Hx || this.activeInput) {
-           const xx = 1 - Ox;
-           rx += Hx / hx * (xx > 0 ? (1 - cx) / xx : 1)
-         } else Math.abs(rx) < 1e-6 && (rx = 0);
-         return rx
+       entry(ee) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: ee
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L698-L700` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L45-L47) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L698-L700)

```diff
-   42999: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => rx
+   42306: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => xM
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L702-L745` → after: `L49-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L49-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L49-L76) · [Before (L702-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L702-L745)

```diff
-     class rx {
-       constructor(xx, Hx) {
-         this.inputMap = [], this.handlers = xx, this._createDefaultEntries = Hx, this.resetInputMap()
-       }
-       resolveInteraction(xx, Hx) {
-         for (const Ox of this.inputMap)
-           if (Ox.source === xx && this._entryMatches(Ox, Hx)) return Ox;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(xx, Hx, Ox) {
-         const rx = this.inputMap;
-         for (let Kx = 0; Kx < rx.length; Kx++) {
-           const hx = rx[Kx];
- ... (28 more removed lines; see GitHub link above)
+     var Be = Pe(59);
+     const fe = "shootingLobby",
+       Ee = {
+         Red: "#fc6464",
+         Blue: "#4f94f1"
+       };
+     var Ne = Pe(3547),
+       Qe = Pe(42123),
+       Fe = Pe(42117),
+       ge = Pe(41857),
+       Ue = Pe(1251),
+       Ke = Pe.n(Ue),
+       ke = Pe(1585),
+       ie = Pe(39165),
+       de = Pe(1355),
+       me = Pe(41871),
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L747-L757` → after: `L78-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L78-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L78-L216) · [Before (L747-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L747-L757)

```diff
-       _entryCoversAllConditionsOf(xx, Hx) {
-         if (!Hx) return !0;
-         const Ox = xx;
-         for (const rx of Object.keys(Hx)) {
-           const xx = Hx[rx];
-           if (void 0 !== xx)
-             if ("modifiers" === rx) {
-               const Hx = Ox.modifiers ?? {};
-               for (const Ox of Object.keys(xx))
-                 if (void 0 !== xx[Ox] && void 0 === Hx[Ox]) return !1
-             } else if (void 0 === Ox[rx]) return !1
+     }
+     const re = {
+         Red: `${ue}teamRed`,
+         Blue: `${ue}teamBlue`
+       },
+       Ie = {
+         diamonds: `${ue}mutation_diamonds`,
+         explosives: `${ue}mutation_explosives`,
+         gungame: `${ue}mutation_gungame`
+       };
+ 
+     function De(ee) {
+       return Object.hasOwn(Ee, ee)
+     }
+     const be = {
+       normal: "streak",
+ ... (123 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L759` → after: `L218-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L218-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L218-L246) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L759)

```diff
-         return !0
+       })
+     }
+     var Xe = Pe(41887);
+ 
+     function le(ee) {
+       return `shooting:${ee}`
+     }
+     class Ge extends ne.b {
+       constructor() {
+         super(le, {
+           hud: {
+             wire: null,
+             endsAt: 0,
+             spawnProtectionEndsAt: 0
+           },
+           lobby: {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L761-L766` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L248-L273) · [Before (L761-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L761-L766)

```diff
-       setInteractions(xx, Hx, Ox) {
-         let rx = 0;
-         const Kx = this.inputMap;
-         for (let hx = 0; hx < Kx.length; hx++) {
-           const cx = Kx[hx];
-           cx.source === xx && this._entryMatches(cx, Hx) && (cx.interaction = Ox, rx++)
+       ZK(ee, Me) {
+         switch (ee) {
+           case "shootingHud":
+             return this.receiveHud(Me), !0;
+           case fe: {
+             const ee = Me;
+             return this.set("lobby", {
+               wire: ee,
+               startsAt: "lobby" === ee[0] ? (0, Xe.e)(ee[2], this.get("lobby").startsAt) : 0
+             }), !0
+           }
+           case "shootingRoundEnd": {
+             const ee = Me;
+             return this.set("roundEnd", {
+               wire: ee,
+               lobbyAt: "roundEnd" === ee[0] ? performance.now() + ee[17] : 0
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L770-L780` → after: `L276-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L276-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L276-L284) · [Before (L770-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L770-L780)

```diff
-       _entryMatches(xx, Hx) {
-         switch (xx.source) {
-           case "pointer":
-             return (void 0 === xx.button || xx.button === Hx?.button) && this._matchModifiers(xx.modifiers, Hx?.modifiers);
-           case "wheel":
-             return this._matchModifiers(xx.modifiers, Hx?.modifiers);
-           case "touch":
-             return void 0 === xx.touchCount || xx.touchCount === Hx?.touchCount;
-           case "keyboard":
-             return (void 0 === xx.key || (Array.isArray(xx.key) ? -1 !== xx.key.indexOf(Hx?.key ?? -1) : xx.key === Hx?.key)) && this._matchModifiers(xx.modifiers, Hx?.modifiers)
-         }
+       receiveHud(ee) {
+         var Me;
+         const Pe = this.get("hud"),
+           Be = (null === (Me = Pe.wire) || void 0 === Me ? void 0 : Me[1]) === ee[1];
+         Pe.wire && !Be && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
+           wire: ee,
+           endsAt: (0, Xe.e)(ee[4], Be ? Pe.endsAt : 0),
+           spawnProtectionEndsAt: 0 === ee[13] ? 0 : (0, Xe.e)(ee[13], Pe.spawnProtectionEndsAt)
+         })
```

#### 18. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L782-L796` → after: `L286-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L286-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L286-L295) · [Before (L782-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L782-L796)

```diff
-       _entryConditionsMatch(xx, Hx) {
-         if (!Hx) return !0;
-         switch (xx.source) {
-           case "pointer":
-             return (!("button" in Hx) || xx.button === Hx.button) && (!("modifiers" in Hx) || this._entryModifiersMatch(xx.modifiers, Hx.modifiers));
-           case "wheel":
-             return !("modifiers" in Hx) || this._entryModifiersMatch(xx.modifiers, Hx.modifiers);
-           case "touch":
-             return !("touchCount" in Hx) || xx.touchCount === Hx.touchCount;
-           case "keyboard":
-             if ("key" in Hx) {
-               if (void 0 === xx.key) return void 0 === Hx.key;
-               if (void 0 === Hx.key || (Array.isArray(xx.key) ? -1 === xx.key.indexOf(Hx.key) : xx.key !== Hx.key)) return !1
-             }
-             return !("modifiers" in Hx) || this._entryModifiersMatch(xx.modifiers, Hx.modifiers)
+       receiveEvent(ee) {
+         switch (ee[0]) {
+           case "kill":
+             this.set("kill", this.entry(ee));
+             break;
+           case "tier":
+             this.set("tier", this.entry(ee));
+             break;
+           case "death":
+             this.set("death", this.entry(ee))
```

#### 19. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L811-L830` → after: `L299-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L299-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L299-L547) · [Before (L811-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L811-L830)

```diff
-   },
-   42981: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Ax,
-       d: () => jx
-     });
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(42986),
-       cx = Ox(39428),
-       Jx = Ox(39437),
-       tx = Ox(42992),
-       Sx = Ox(42989),
-       Dx = Ox(42994),
-       ox = Ox(42999);
-     class ix extends Dx.b {
- ... (4 more removed lines; see GitHub link above)
+     var Ve = Pe(41892),
+       ye = Pe(41895),
+       Le = Pe(41904);
+ 
+     function Ce(ee) {
+       var Me;
+       let {
+         store: Pe,
+         votes: Be,
+         variation: fe
+       } = ee;
+       const {
+         t: Ee
+       } = (0, de.A)(), Ne = (0, ne.c)(Pe, "lobby");
+       if ("lobby" !== Ne.wire[0]) return null;
+       const Qe = Ne.wire;
+ ... (233 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L832-L833` → after: `L549-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L549-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L549-L606) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L832-L833)

```diff
-           rotate: (xx, Hx) => {
-             this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += Hx
+           children: [(0, Ae.jsx)("span", {
+             className: "CubeWarfareYouTag",
+             children: Pe("shootingOverlays:you")
+           }), (0, Ae.jsxs)("div", {
+             className: "CubeWarfareSideText",
+             children: [(0, Ae.jsx)("div", {
+               className: "CubeWarfareSideName",
+               children: (0, Ae.jsx)("span", {
+                 className: "CubeWarfareSideLabel",
+                 children: Pe("cubeWarfareHud:rank", {
+                   rank: ee.myRank
+                 })
+               })
+             }), (0, Ae.jsx)("div", {
+               className: "CubeWarfareSideScore SmallTextBold",
+               children: ee.myScore
+ ... (42 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L835-L854` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L608-L609) · [Before (L835-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L835-L854)

```diff
-         }, (() => this._createDefaultInputMap()))
-       }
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
- ... (4 more removed lines; see GitHub link above)
+         })
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L856-L1064` → after: `L611-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L611-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L611-L778) · [Before (L856-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L856-L1064)

```diff
-     const Xx = cx.b.Zero(),
-       Ix = cx.f.Identity();
-     let jx = (() => {
-         var xx;
-         let Hx, Ox, Sx, Dx, ox = hx.d,
-           jx = [],
-           Nx = [],
-           Ax = [],
-           fx = [],
-           Tx = [],
-           ax = [],
-           Px = [],
-           zx = [];
-         return xx = class extends ox {
-           get inertia() {
-             return this._targetInertia
- ... (193 more removed lines; see GitHub link above)
+     var te = Pe(39134);
+     const eM = (0, Be.memo)((function(ee) {
+       let {
+         wire: Me
+       } = ee;
+       const {
+         isTouchScreen: Pe
+       } = (0, Ye.o)(["isTouchScreen"]);
+       return Pe ? (0, Ae.jsx)("div", {
+         className: "CubeWarfarePerkColumnTouch",
+         children: (0, Ae.jsx)(MM, {
+           wire: Me,
+           touch: !0
+         })
+       }) : (0, Ae.jsx)(te.i, {
+         placement: "bottomLeft",
+ ... (152 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1066-L1068` → after: `L780-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L780-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L780-L794) · [Before (L1066-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1066-L1068)

```diff
-         })(), xx._RigCamTransformMatrix = new cx.b, xx._TargetTransformMatrix = new cx.b, xx._TargetFocalPoint = new cx.n, xx
-       })(),
-       Nx = !1;
+         }), (0, Ae.jsxs)("div", {
+           children: [(0, Ae.jsx)("div", {
+             className: "CubeWarfareTierTitle",
+             children: fe("cubeWarfareHud:tierReached", {
+               tier: Me
+             })
+           }), (0, Ae.jsx)("div", {
+             className: "CubeWarfareTierPerk SmallTextBold",
+             children: Pe ? fe("cubeWarfareHud:perkActive", {
+               perk: Pe
+             }) : fe("cubeWarfareHud:noPerk")
+           })]
+         })]
+       })
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1070-L1071` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L796-L797) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1070-L1071)

```diff
-     function Ax() {
-       Nx || (Nx = !0, Sx.c.AddNodeConstructor("TargetCamera", ((xx, Hx) => () => new jx(xx, cx.n.Zero(), Hx))))
+     function FM(ee, Me) {
+       return (0, PM.e)(ee ? ee.at + Me : 0), ee && performance.now() - ee.at < Me ? ee : null
```

#### 25. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1073-L1079` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L799) · [Before (L1073-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1073-L1079)

```diff
-   },
-   42675: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => hx
-     });
-     var rx = Ox(42617);
-     let Kx = !1;
+     var gM = Pe(3529);
```

#### 26. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1082-L1095` → after: `L802-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L802-L818) · [Before (L1082-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1082-L1095)

```diff
-       Kx || (Kx = !0, rx.d.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, rx.d.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, rx.d.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, rx.d.prototype.getAspectRatio = function(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Ox = xx.viewport;
-         return this.getRenderWidth(Hx) * Ox.width / (this.getRenderHeight(Hx) * Ox.height)
-       }, rx.d.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, rx.d.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
+       var ee, Me;
+       const Pe = null === (ee = (0, gM.k)("currencyAmounts")) || void 0 === ee || null === (Me = ee.gold) || void 0 === Me ? void 0 : Me.amount,
+         [fe, Ee] = (0, Be.useState)(0),
+         Ne = (0, Be.useRef)(Pe);
+       return (0, Be.useEffect)((() => {
+         void 0 !== Pe && void 0 !== Ne.current && Pe > Ne.current && Ee((ee => ee + 1)), Ne.current = Pe
+       }), [Pe]), void 0 === Pe ? null : (0, Ae.jsx)(te.i, {
+         placement: "statBars",
+         children: (0, Ae.jsxs)("div", {
+           className: Ke()("CubeWarfareWallet SmallTextBold", {
+             Bump: fe > 0
+           }),
+           children: [(0, Ae.jsx)(ke.c, {
+             name: "coins",
+             className: "CubeWarfareCoin"
+           }), Pe]
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1123-L1139` → after: `L822-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L822-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L822-L932) · [Before (L1123-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1123-L1139)

```diff
-     function hx() {
-       Kx || (Kx = !0, rx.d.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, rx.d.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, rx.d.prototype.createRenderPassId = function(xx) {
-         const Hx = ++rx.d._RenderPassIdCounter;
-         return this._renderPassNames[Hx] = xx ?? "NONAME", Hx
-       }, rx.d.prototype.releaseRenderPassId = function(xx) {
-         this._renderPassNames[xx] = void 0;
-         for (let Hx = 0; Hx < this.scenes.length; ++Hx) {
-           const Ox = this.scenes[Hx];
-           for (let Hx = 0; Hx < Ox.meshes.length; ++Hx) {
-             const rx = Ox.meshes[Hx];
-             if (rx._releaseRenderPassId(xx), rx.YG)
-               for (let Hx = 0; Hx < rx.YG.length; ++Hx) {
- ... (1 more removed lines; see GitHub link above)
+     function KM(ee) {
+       let {
+         endsAt: Me
+       } = ee;
+       return 0 === Me ? null : (0, Ae.jsx)(iM, {
+         endsAt: Me
+       }, Me)
+     }
+ 
+     function kM(ee) {
+       let {
+         endsAt: Me
+       } = ee;
+       return (0, PM.e)(Me), Me <= performance.now() ? null : (0, Ae.jsx)("div", {
+         className: "CubeWarfareProtectionEdge"
+       })
+ ... (95 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1141-L1143` → after: `L934-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L934-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L934-L947) · [Before (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1141-L1143)

```diff
-           }
-         }
-         this._onReleaseRenderPassObservable?.notifyObservers(xx)
+             }, Ne.key)]
+           }), (0, Ae.jsx)("span", {
+             className: "CubeWarfareAmmoGun",
+             children: (0, Ae.jsx)(qe.d, {
+               itemName: Me.name,
+               amount: 0,
+               gunTransform: "none"
+             })
+           }), Qe && null === Ne && (0, Ae.jsx)(mM.e, {
+             noaAction: "ReloadGun",
+             className: "CubeWarfareAmmoKey",
+             padHidesKey: !0
+           })]
+         })
```

#### 29. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1160-L1167` → after: `L951-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L951-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L951-L977) · [Before (L1160-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1160-L1167)

```diff
-     function hx() {
-       Kx || (Kx = !0, rx.ThinEngine.prototype.setAlphaMode = function(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[Ox] === xx) {
-           if (!Hx) {
-             const Hx = 0 === xx;
-             this.depthCullingState.depthMask !== Hx && (this.depthCullingState.depthMask = Hx)
+     function uM(ee) {
+       let {
+         store: Me
+       } = ee;
+       const Pe = (0, ne.c)(Me, "hud"),
+         fe = (0, ne.c)(Me, "leaderboard"),
+         Ee = (0, Oe.o)();
+       ! function(ee) {
+         (0, Be.useEffect)((() => {
+           const Me = (0, xe.s)({
+               headshot: (Me, Pe) => {
+                 var Be;
+                 const fe = performance.now(),
+                   Ee = ee.get("killfeed").findLast((ee => {
+                     let {
+                       at: Be,
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1169-L1172` → after: `L979-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L979-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L979-L999) · [Before (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1169-L1172)

```diff
-           return
-         }
-         const rx = 0 === xx;
-         this._alphaState.setAlphaBlend(!rx, Ox), this._alphaState.setAlphaMode(xx, Ox), Hx || (this.depthCullingState.depthMask = rx), this._alphaMode[Ox] = xx
+         }), [ee])
+       }(Me);
+       const Ne = Pe.wire;
+       if (!Ne || "match" !== Ne[1] || Ee) return null;
+       const Qe = !Ne[7];
+       return (0, Ae.jsxs)("div", {
+         className: "CubeWarfareHud",
+         children: [(0, Ae.jsx)(pe, {
+           wire: Ne,
+           endsAt: Pe.endsAt,
+           leaderboard: fe
+         }), Qe && (0, Ae.jsxs)(Ae.Fragment, {
+           children: [(0, Ae.jsx)(eM, {
+             wire: Ne
+           }), (0, Ae.jsx)(ZM, {
+             store: Me,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1175-L1283` → after: `L1002-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1002-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1002-L1128) · [Before (L1175-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1175-L1283)

```diff
-   },
-   42701: (xx, Hx, Ox) => {
-     var rx = Ox(42540),
-       Kx = Ox(41066),
-       hx = Ox(42556),
-       cx = Ox(42710),
-       Jx = Ox(42658);
-     class tx extends cx.e {
-       setDepthStencilTexture(xx) {
-         let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(xx, Hx), !xx) return;
-         const Ox = this._engine,
-           rx = this._context,
-           Kx = xx._hardwareTexture;
-         if (Kx && xx._autoMSAAManagement && this._MSAAFramebuffer) {
-           const Hx = Ox._currentFramebuffer;
- ... (93 more removed lines; see GitHub link above)
+ 
+     function ZM(ee) {
+       let {
+         store: Me,
+         protectionEndsAt: Pe
+       } = ee;
+       const {
+         isTouchScreen: Be
+       } = (0, Ye.o)(["isTouchScreen"]), fe = (0, Te.i)("aimingOverlay", "none"), Ee = (0, Ae.jsx)(KM, {
+         endsAt: Pe
+       }), Ne = (0, Ae.jsx)(EM, {
+         store: Me
+       }), Qe = (0, Ae.jsx)(fM, {
+         store: Me
+       });
+       if (!Be) return (0, Ae.jsxs)(dM.b, {
+ ... (111 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1286-L1322` → after: `L1131-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1131-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1131-L1143) · [Before (L1286-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1286-L1322)

```diff
-     let Sx = !1;
-     Sx || (Sx = !0, hx.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(xx, Hx, Ox) {
-       const rx = new tx(xx, Hx, Ox, this, this._gl);
-       return this._renderTargetWrapperCache.push(rx), rx
-     }, hx.ThinEngine.prototype.createRenderTargetTexture = function(xx, Hx) {
-       const Ox = this._createHardwareRenderTargetWrapper(!1, !1, xx);
-       let rx, Kx, hx = !0,
-         cx = !1,
-         Jx = !1,
-         tx = 1;
-       void 0 !== Hx && "object" === typeof Hx && (hx = Hx.generateDepthBuffer ?? !0, cx = !!Hx.generateStencilBuffer, Jx = !!Hx.noColorAttachment, rx = Hx.colorAttachment, tx = Hx.samples ?? 1, Kx = Hx.label);
-       const Sx = rx || (Jx ? null : this._createInternalTexture(xx, Hx, !0, 5)),
-         Dx = xx.width || xx,
-         ox = xx.height || xx,
-         ix = this._currentFramebuffer,
-         Xx = this._gl,
- ... (21 more removed lines; see GitHub link above)
+     var AM = Pe(2306);
+     const aM = [1, 0, 2],
+       oM = [`${ue}place1`, `${ue}place2`, `${ue}place3`],
+       wM = [`${ue}place1Short`, `${ue}place2Short`, `${ue}place3Short`],
+       JM = {
+         streak: `${ue}reasonTimeUp_streak`,
+         diamonds: `${ue}reasonTimeUp_diamonds`,
+         kills: `${ue}reasonTimeUp_kills`
+       },
+       XM = {
+         streak: null,
+         diamonds: `${ue}reasonTarget_diamonds`,
+         kills: `${ue}reasonTarget_kills`
```

#### 33. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1324-L1384` → after: `L1145-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1145-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1145-L1178) · [Before (L1324-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1324-L1384)

```diff
-       if (this._bindTextureDirectly(Sx, Dx, !0), this._setupDepthStencilTexture(Dx, xx, 0 !== ox.comparisonFunction && ox.bilinearFiltering, ox.comparisonFunction, ox.samples), void 0 !== ox.depthTextureFormat) {
-         if (15 !== ox.depthTextureFormat && 16 !== ox.depthTextureFormat && 17 !== ox.depthTextureFormat && 13 !== ox.depthTextureFormat && 14 !== ox.depthTextureFormat && 18 !== ox.depthTextureFormat) return Kx.d.Error(`Depth texture ${ox.depthTextureFormat} format is not suppor … [truncated]
-         Dx.format = ox.depthTextureFormat
-       } else Dx.format = ox.generateStencil ? 13 : 16;
-       const ix = (0, Jx.c)(Dx.format),
-         Xx = this._getWebGLTextureTypeFromDepthTextureFormat(Dx.format),
-         Ix = ix ? hx.DEPTH_STENCIL : hx.DEPTH_COMPONENT,
-         jx = this._getInternalFormatFromDepthTextureFormat(Dx.format, !0, ix);
-       return Dx.is2DArray ? hx.texImage3D(Sx, 0, jx, Dx.width, Dx.height, cx, 0, Ix, Xx, null) : Dx.is3D ? hx.texImage3D(Sx, 0, jx, Dx.width, Dx.height, tx, 0, Ix, Xx, null) : hx.texImage2D(Sx, 0, jx, Dx.width, Dx.height, 0, Ix, Xx, null), this._bindTextureDirectly(Sx, null), thi … [truncated]
-     }, hx.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(xx, Hx) {
-       if (this.mj < 2 || !xx) return 1;
-       if (xx.samples === Hx) return Hx;
-       const Ox = this._gl;
-       Hx = Math.min(Hx, this.getCaps().maxMSAASamples), xx._depthStencilBuffer && (Ox.deleteRenderbuffer(xx._depthStencilBuffer), xx._depthStencilBuffer = null), xx._MSAAFramebuffer && (Ox.deleteFramebuffer(xx._MSAAFramebuffer), xx._MSAAFramebuffer = null);
-       const rx = xx.texture?._hardwareTexture;
-       if (rx?.releaseMSAARenderBuffers(), xx.texture && Hx > 1 && "function" === typeof Ox.renderbufferStorageMultisample) {
- ... (45 more removed lines; see GitHub link above)
+ 
+     function lM(ee) {
+       let {
+         store: Me
+       } = ee;
+       const Pe = (0, ne.c)(Me, "roundEnd"),
+         Be = (0, ne.c)(Me, "hud").wire,
+         fe = (0, AM.h)("localPlayerAlive"),
+         Ee = (0, ie.g)(Pe.lobbyAt),
+         Ne = (0, Oe.o)();
+       return "roundEnd" !== Pe.wire[0] || !Be || !fe || Ee <= 0 || Ne ? null : (0, Ae.jsx)(GM, {
+         wire: Pe.wire,
+         hud: Be,
+         lobbyAt: Pe.lobbyAt,
+         secondsLeft: Ee
+       }, Pe.lobbyAt)
+ ... (18 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1386-L1387` → after: `L1180-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1180-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1180-L1255) · [Before (L1386-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1386-L1387)

```diff
-         enumerable: !1,
-         configurable: !0
+         children: [(0, Ae.jsx)(Oe.f, {
+           children: VM(Ne, Me, Ce, Le, Fe)
+         }), (0, Ae.jsxs)("div", {
+           className: "ShootingResultsScore FullyFancyText",
+           children: [Ce && (0, Ae.jsxs)(Ae.Fragment, {
+             children: [(0, Ae.jsx)("span", {
+               className: "ShootingResultsTeam",
+               children: We("Red")
+             }), (0, Ae.jsx)("b", {
+               style: Se("Red", "tdm"),
+               children: Ze
+             }), (0, Ae.jsx)("span", {
+               className: "ShootingResultsDash",
+               children: "\u2013"
+             }), (0, Ae.jsx)("b", {
+               style: Se("Blue", "tdm"),
+ ... (60 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1389-L1405` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1257) · [Before (L1389-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1389-L1405)

```diff
-     }();
-     var cx = Ox(42540),
-       Jx = Ox(41066),
-       tx = Ox(42651);
-     let Sx = !1;
-     ! function() {
-       function xx(xx, Hx, Ox, rx) {
-         let Kx, hx = 1;
-         1 === rx ? Kx = new Float32Array(Hx * Ox * 4) : 2 === rx ? (Kx = new Uint16Array(Hx * Ox * 4), hx = 15360) : Kx = 7 === rx ? new Uint32Array(Hx * Ox * 4) : new Uint8Array(Hx * Ox * 4);
-         for (let cx = 0; cx < Hx; cx++)
-           for (let rx = 0; rx < Ox; rx++) {
-             const Ox = 3 * (rx * Hx + cx),
-               Jx = 4 * (rx * Hx + cx);
-             Kx[Jx + 0] = xx[Ox + 0], Kx[Jx + 1] = xx[Ox + 1], Kx[Jx + 2] = xx[Ox + 2], Kx[Jx + 3] = hx
-           }
-         return Kx
- ... (1 more removed lines; see GitHub link above)
+     }));
```

#### 36. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1407-L1418` → after: `L1259-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1259-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1259-L1268) · [Before (L1407-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1407-L1418)

```diff
-       function Hx(xx) {
-         return function(Hx, Ox, rx, Kx, hx, Jx, tx, Sx) {
-           let Dx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             ox = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const ix = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Xx = xx ? 10 : 11,
-             Ix = new cx.c(this, Xx);
-           Ix.baseWidth = Ox, Ix.baseHeight = rx, Ix.baseDepth = Kx, Ix.width = Ox, Ix.height = rx, Ix.depth = Kx, Ix.format = hx, Ix.type = ox, Ix.generateMipMaps = Jx, Ix.samplingMode = Sx, xx ? Ix.is3D = !0 : Ix.is2DArray = !0, this._doNotHandleContextLost || (Ix._bufferView =  … [truncated]
-           const jx = this._getSamplingParameters(Sx, Jx);
-           return this._gl.texParameteri(ix, this._gl.TEXTURE_MAG_FILTER, jx.mag), this._gl.texParameteri(ix, this._gl.TEXTURE_MIN_FILTER, jx.min), Jx && this._gl.generateMipmap(ix), this._bindTextureDirectly(ix, null), this._internalTexturesCache.push(Ix), Ix
-         }
-       }
+     function VM(ee, Me, Pe, Be, fe) {
+       const [, Ee, Ne, Qe, , Fe] = Me;
+       return Be && Pe ? ee(`${ue}teamWins`, {
+         team: De(Qe) ? ee(re[Qe]) : Qe
+       }) : Be ? "" === Fe ? ee(`${ue}matchOver`) : ee(`${ue}playerWins`, {
+         name: fe(Fe)
+       }) : "win" === Ee ? ee(`${ue}victory`) : Pe || 0 === Ne ? ee(`${ue}defeat`) : Ne <= oM.length ? ee(oM[Ne - 1]) : ee(`${ue}placeNth`, {
+         place: String(Ne)
+       })
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1420-L1465` → after: `L1270-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1270-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1270-L1278) · [Before (L1420-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1420-L1465)

```diff
-       function Ox(xx) {
-         return function(Hx, Ox, rx, Kx) {
-           let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const Jx = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             tx = this._getWebGLTextureType(cx),
-             Sx = this._getInternalFormat(rx),
-             Dx = this._getRGBABufferInternalSizedFormat(cx, rx);
-           this._bindTextureDirectly(Jx, Hx, !0), this._unpackFlipY(void 0 === Kx || !!Kx), this._doNotHandleContextLost || (Hx._bufferView = Ox, Hx.format = rx, Hx.invertY = Kx, Hx._compression = hx), Hx.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), hx && … [truncated]
-         }
-       }
-       Sx || (Sx = !0, Kx.ThinEngine.prototype.updateRawTexture = function(xx, Hx, Ox, rx) {
-         let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!xx) return;
- ... (30 more removed lines; see GitHub link above)
+     function yM(ee, Me, Pe, Be, fe) {
+       switch (Me) {
+         case "timeUp":
+           return ee(JM[Be]);
+         case "target": {
+           const Me = XM[Be];
+           return Me && fe > 0 ? ee(Me, {
+             target: String(fe)
+           }) : ee(`${ue}reasonTarget`)
```

#### 38. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1467-L1541` → after: `L1280-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1280-L1281) · [Before (L1467-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1467-L1541)

```diff
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ix, !0), xx && Kx && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
-         const Ax = this._getSamplingParameters(Sx, Kx);
-         return ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_MAG_FILTER, Ax.mag), ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_MIN_FILTER, Ax.min), ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_WRAP_S, ox.CLAMP_TO_EDGE), ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_ … [truncated]
-       }, Kx.ThinEngine.prototype.updateRawCubeTexture = function(Hx, Ox, rx, Kx, hx) {
-         let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         Hx._bufferViewArray = Ox, Hx.format = rx, Hx.type = Kx, Hx.invertY = hx, Hx._compression = cx;
-         const Sx = this._gl,
-           Dx = this._getWebGLTextureType(Kx);
-         let ox = this._getInternalFormat(rx);
-         const ix = this._getRGBABufferInternalSizedFormat(Kx);
-         let Xx = !1;
-         ox === Sx.RGB && (ox = Sx.RGBA, Xx = !0), this._bindTextureDirectly(Sx.TEXTURE_CUBE_MAP, Hx, !0), this._unpackFlipY(void 0 === hx || !!hx), Hx.width % 4 !== 0 && Sx.pixelStorei(Sx.UNPACK_ALIGNMENT, 1);
-         for (let tx = 0; tx < 6; tx++) {
-           let rx = Ox[tx];
-           cx ? Sx.compressedTexImage2D(Sx.TEXTURE_CUBE_MAP_POSITIVE_X + tx, Jx, this.getCaps().s3tc[cx], Hx.width, Hx.height, 0, rx) : (Xx && (rx = xx(rx, Hx.width, Hx.height, Kx)), Sx.texImage2D(Sx.TEXTURE_CUBE_MAP_POSITIVE_X + tx, Jx, ix, Hx.width, Hx.height, 0, ox, Dx, rx))
- ... (59 more removed lines; see GitHub link above)
+         case "lastTeam":
+           return ee(Pe ? `${ue}reasonLastTeam` : `${ue}reasonLastPlayer`)
```

#### 39. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1543-L1563` → after: `L1283-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1283-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1283-L1346) · [Before (L1543-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1543-L1563)

```diff
-       ox.bindFramebuffer(ox.FRAMEBUFFER, this._dummyFramebuffer), rx > -1 && (xx.is2DArray || xx.is3D) ? ox.framebufferTextureLayer(ox.FRAMEBUFFER, ox.COLOR_ATTACHMENT0, xx._hardwareTexture?.underlyingResource, Kx, rx) : rx > -1 ? ox.framebufferTexture2D(ox.FRAMEBUFFER, ox.COLOR_ … [truncated]
-       let ix = void 0 !== xx.type ? this._getWebGLTextureType(xx.type) : ox.UNSIGNED_BYTE;
-       return Jx ? hx || (hx = (0, Dx.r)(xx.type, 4 * Hx * Ox)) : ix === ox.UNSIGNED_BYTE ? (hx || (hx = new Uint8Array(4 * Hx * Ox)), ix = ox.UNSIGNED_BYTE) : (hx || (hx = new Float32Array(4 * Hx * Ox)), ix = ox.FLOAT), cx && this.flushFramebuffer(), ox.readPixels(tx, Sx, Hx, Ox, … [truncated]
-     }, Kx.ThinEngine.prototype._readTexturePixels = function(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         cx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-         Sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-       return Promise.resolve(this._readTexturePixelsSync(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx))
-     }), (0, Ox(42696).e)();
-     let ix = !1;
-     ix || (ix = !0, Kx.ThinEngine.prototype._createDepthStencilCubeTexture = function(xx, Hx) {
-       const Ox = new cx.c(this, 12);
- ... (5 more removed lines; see GitHub link above)
+     }
+ 
+     function LM(ee) {
+       let {
+         entry: Me,
+         place: Pe,
+         mvp: Be,
+         tdm: fe
+       } = ee;
+       const {
+         t: Ee
+       } = (0, de.A)(), Ne = (0, Oe.s)(), [Qe, Fe, ge, Ue, ie] = Me, me = (0, Oe.n)();
+       return (0, Ae.jsxs)("div", {
+         className: Ke()("ShootingPodiumCard", `Place${Pe+1}`, {
+           Mvp: Be,
+           Mine: Qe === me,
+ ... (48 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1565-L1621` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1348) · [Before (L1565-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1565-L1621)

```diff
-         },
-         Kx = this._gl;
-       this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, Ox, !0), this._setupDepthStencilTexture(Ox, xx, rx.bilinearFiltering, rx.comparisonFunction);
-       for (let hx = 0; hx < 6; hx++) rx.generateStencil ? Kx.texImage2D(Kx.TEXTURE_CUBE_MAP_POSITIVE_X + hx, 0, Kx.DEPTH24_STENCIL8, xx, xx, 0, Kx.DEPTH_STENCIL, Kx.UNSIGNED_INT_24_8, null) : Kx.texImage2D(Kx.TEXTURE_CUBE_MAP_POSITIVE_X + hx, 0, Kx.DEPTH_COMPONENT24, xx, xx, 0, K … [truncated]
-       return this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(Ox), Ox
-     }, Kx.ThinEngine.prototype._setCubeMapTextureParams = function(xx, Hx, Ox) {
-       const rx = this._gl;
-       rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_MAG_FILTER, rx.LINEAR), rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_MIN_FILTER, Hx ? rx.LINEAR_MIPMAP_LINEAR : rx.LINEAR), rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_WRAP_S, rx.CLAMP_TO_EDGE), rx.texParameteri(rx.T … [truncated]
-     }, Kx.ThinEngine.prototype.createCubeTexture = function(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         cx = arguments.length > 6 ? arguments[6] : void 0,
-         Sx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         Dx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         ox = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-         ix = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
- ... (41 more removed lines; see GitHub link above)
+         }), (0, Ae.jsx)(CM, {
```

#### 41. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1623-L1668` → after: `L1350-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1350-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1350-L1395) · [Before (L1623-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1623-L1668)

```diff
-         };
-       rx.generateStencilBuffer = rx.generateDepthBuffer && rx.generateStencilBuffer, (1 !== rx.type || this._caps.textureFloatLinearFiltering) && (2 !== rx.type || this._caps.textureHalfFloatLinearFiltering) || (rx.samplingMode = 1);
-       const Kx = this._gl,
-         hx = new cx.c(this, 5);
-       this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, hx, !0);
-       const tx = this._getSamplingParameters(rx.samplingMode, rx.generateMipMaps);
-       1 !== rx.type || this._caps.textureFloat || (rx.type = 0, Jx.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Kx.texParameteri(Kx.TEXTURE_CUBE_MAP, Kx.TEXTURE_MAG_FILTER, tx.mag), Kx.texParameteri(Kx.TEXTURE_CUBE_MAP … [truncated]
-       for (let cx = 0; cx < 6; cx++) Kx.texImage2D(Kx.TEXTURE_CUBE_MAP_POSITIVE_X + cx, 0, this._getRGBABufferInternalSizedFormat(rx.type, rx.format), xx, xx, 0, this._getInternalFormat(rx.format), this._getWebGLTextureType(rx.type), null);
-       const Sx = Kx.createFramebuffer();
-       return this._bindUnboundFramebuffer(Sx), Ox._depthStencilBuffer = this._setupFramebufferDepthAttachments(rx.generateStencilBuffer, rx.generateDepthBuffer, xx, xx), rx.generateMipMaps && Kx.generateMipmap(Kx.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, n … [truncated]
-     });
-     var jx = Ox(42718),
-       Nx = Ox(42727);
-     let Ax = !1;
-     Ax || (Ax = !0, Kx.ThinEngine.prototype.createPrefilteredCubeTexture = function(xx, Hx, rx, Kx) {
-       let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
- ... (30 more removed lines; see GitHub link above)
+         }), (0, Ae.jsx)(Ce, {
+           ...ee
+         })]
+       })
+     }
+     const YM = "CubeWarfareUi",
+       TM = "CubeWarfareFfa",
+       xM = function(ee, Me, Pe, Ee) {
+         let {
+           localPlayerId: Ue
+         } = Ee;
+         const Ke = new Ge,
+           ke = "tdm" === Pe ? "tdm" : "ffa";
+         let ie = null,
+           de = null,
+           me = null;
+ ... (30 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1818` → after: `L1398-L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1398-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1398-L1432) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1818)

```diff
-       return this._createDepthStencilTexture(xx, Hx, Ox)
+   },
+   41915: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe
+     });
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(39134),
+       Ne = Pe(1456);
+ 
+     function Qe(ee) {
+       let {
+         place: Me,
+         hidden: Pe = !1,
+         children: Be
+       } = ee;
+ ... (19 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1820-L1828` → after: `L1434-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1434-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1434-L1452) · [Before (L1820-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1820-L1828)

```diff
-     Ox(42773), Ox(42827);
-     let ux = !1;
-     ux || (ux = !0, Kx.ThinEngine.prototype.enableScissor = function(xx, Hx, Ox, rx) {
-       const Kx = this._gl;
-       Kx.enable(Kx.SCISSOR_TEST), Kx.scissor(xx, Hx, Ox, rx)
-     }, Kx.ThinEngine.prototype.disableScissor = function() {
-       const xx = this._gl;
-       xx.disable(xx.SCISSOR_TEST)
-     })
+     var Be = Pe(59),
+       fe = Pe(1456);
+     const Ee = (0, Be.memo)((function(ee) {
+       let {
+         controller: Me
+       } = ee;
+       return (0, fe.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: Me.bindElement,
+         children: [(0, fe.jsx)("div", {
+           className: "DamageFeedbackLow",
+           children: (0, fe.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+         }), (0, fe.jsx)("div", {
+           className: "DamageFeedbackArcs"
+ ... (3 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1830` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1454) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1830)

```diff
-   42531: (xx, Hx, Ox) => {
+   42117: (ee, Me, Pe) => {
```

#### 45. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1832` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1456) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1832)

```diff
-       c: () => Px
+       b: () => Qe
```

#### 46. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1834-L1837` → after: `L1458-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1458-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1458-L1461) · [Before (L1834-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1834-L1837)

```diff
-     var rx = Ox(42540),
-       Kx = Ox(39456),
-       hx = Ox(42556),
-       cx = Ox(42624);
+     var Be = Pe(26);
+     const fe = "DamageFeedbackArcsShown",
+       Ee = .45,
+       Ne = .2;
```

#### 47. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1839-L1841` → after: `L1463-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1463-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1463-L1493) · [Before (L1839-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1839-L1841)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
-         this._enabled = !0, this._rollingFrameTime = new tx(xx)
+       constructor(ee, Me) {
+         let {
+           arcs: Pe = !0,
+           edgeGlow: fe = !0,
+           lowHealthShade: Ee = !0,
+           enabled: Ne = !0
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.api = ee, this.localPlayerId = Me, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.maxHealth = null, this.Xf = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ee => {
+           var Me, Pe;
+           this.clearHits(), this.root = ee, this.lowLayer = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackLow")) && void 0 !== Me ? Me : null, this.arcLayer = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".Damag … [truncated]
+         }, this.parts = {
+           arcs: Pe,
+           edgeGlow: fe,
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1843-L1848` → after: `L1495-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1495-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1495-L1591) · [Before (L1843-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1843-L1848)

```diff
-       sampleFrame() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.e.Now;
-         if (this._enabled) {
-           if (null != this._lastFrameTimeMs) {
-             const Hx = xx - this._lastFrameTimeMs;
-             this._rollingFrameTime.add(Hx)
+       dispose() {
+         Be.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(fe)
+       }
+       showCustomDamage() {
+         document.body.classList.toggle(fe, this.enabled && this.parts.arcs)
+       }
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
+       }
+       syncHealth() {
+         const ee = this.api.getClientOption(this.localPlayerId, "_health"),
+           Me = this.api.getClientOption(this.localPlayerId, "_shield"),
+           Pe = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
+         if (Object.is(ee, this.readHealth) && Object.is(Me, this.readShield) && Object.is(Pe, this.readMaxHealth)) return;
+         if (this.readHealth = ee, this.readShield = Me, this.readMaxHealth = Pe, null === ee || void 0 === ee || !Pe) return this.lastHealthPool = null, this.maxHealth = null, this.Xf = 1, this.dead = !1, void this.drawLow();
+         const Be = ee + (null !== Me && void 0 !== Me ? Me : 0);
+ ... (81 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1853-L1854` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1595-L1597) · [Before (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1853-L1854)

```diff
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
+       drawArcAngle(ee) {
+         const Me = ee.direction - this.cameraHeading;
+         (null === ee.drawnAngle || Math.abs(Me - ee.drawnAngle) > .005) && (ee.drawnAngle = Me, ee.element.style.rotate = `${Me}rad`)
```

#### 50. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1856-L1857` → after: `L1599-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1599-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1599-L1676) · [Before (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1856-L1857)

```diff
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
+       flashEdge(ee, Me) {
+         var Pe, Be, fe;
+         if (!this.root) return;
+         let Ee = this.flashes.find((Me => null === Me.angle || null === ee ? Me.angle === ee : Fe(Me.angle, ee) < .5));
+         if (!Ee) {
+           const Me = document.createElement("div");
+           Me.className = "DamageFeedbackFlash";
+           const Pe = Me.appendChild(document.createElement("div"));
+           Pe.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Me, this.arcLayer), Ee = {
+             element: Me,
+             glow: Pe,
+             angle: ee,
+             level: 0,
+             animation: null
+           }, this.flashes.push(Ee)
+         }
+ ... (62 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1859-L2524` → after: `L1678-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1678-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1678-L1688) · [Before (L1859-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L1859-L2524)

```diff
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
-       }
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
-       }
-       get instantaneousFPS() {
-         const xx = this._rollingFrameTime.history(0);
-         return 0 === xx ? 0 : 1e3 / xx
-       }
-       get isSaturated() {
-         return this._rollingFrameTime.isSaturated()
-       }
-       enable() {
-         this._enabled = !0
-       }
- ... (650 more removed lines; see GitHub link above)
+       clearHits() {
+         for (const Be of this.arcs) {
+           var ee, Me;
+           null === (ee = Be.fade) || void 0 === ee || ee.cancel(), Be.fade = null, null === (Me = Be.pop) || void 0 === Me || Me.cancel(), Be.element.remove()
+         }
+         this.arcs.length = 0;
+         for (const Be of this.flashes) {
+           var Pe;
+           null === (Pe = Be.animation) || void 0 === Pe || Pe.cancel(), Be.element.remove()
+         }
+         this.flashes.length = 0
```

#### 52. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2537-L2539` → after: `L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1693) · [Before (L2537-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2537-L2539)

```diff
-       (function(xx) {
-         return Kx.delete(xx)
-       })(xx) && rx.d.Warn(`Extension with the name '${xx}' already exists`), Kx.set(xx, Hx)
+       return Math.abs(Math.atan2(Math.sin(ee - Me), Math.cos(ee - Me)))
```

#### 53. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2542-L2639` → after: `L1696-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1696-L1697) · [Before (L2542-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2542-L2639)

```diff
-     function cx(xx, Hx) {
-       "image/ktx" !== Hx && "image/ktx2" !== Hx || (xx = ".ktx"), Kx.has(xx) || (xx.endsWith(".ies") && hx(".ies", (async () => await Ox.e(633).then((() => Ox(55157))).then((xx => new xx._IESTextureLoader)))), xx.endsWith(".dds") && hx(".dds", (async () => await Ox.e(631).then((( … [truncated]
-       const rx = Kx.get(xx);
-       return rx ? Promise.resolve(rx(Hx)) : null
-     }
-   },
-   43195: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx,
-       d: () => Sx
-     });
-     var rx = Ox(43039),
-       Kx = Ox(42760),
-       hx = Ox(39478);
-     class cx extends rx.b {
-       get qHx() {
- ... (82 more removed lines; see GitHub link above)
+     function ge(ee) {
+       return Math.max(0, Math.min(1, ee))
```

#### 54. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2644-L2652` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1701) · [Before (L2644-L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2644-L2652)

```diff
-       const Ox = new cx(xx.name, Hx);
-       if (Ox.id = xx.id, Ox._loadedUniqueId = xx.uniqueId, Kx.e && Kx.e.AddTagsTo(Ox, xx.tags), xx.materialsUniqueIds) Ox._waitingSubMaterialsUniqueIds = xx.materialsUniqueIds;
-       else
-         for (const rx of xx.materials) Ox.qHx.push(Hx.getLastMaterialById(rx));
-       return Ox
-     }
- 
-     function Sx() {
-       Jx || (Jx = !0, cx.ParseMultiMaterial = tx, (0, hx.f)("BABYLON.MultiMaterial", cx))
+       const Pe = ee.indexOf(Me); - 1 !== Pe && ee.splice(Pe, 1)
```

#### 55. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2655` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1704) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2655)

```diff
-   42992: (xx, Hx, Ox) => {
+   41892: (ee, Me, Pe) => {
```

#### 56. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2659-L2739` → after: `L1708-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1708-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1708-L1723) · [Before (L2659-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2659-L2739)

```diff
-     var rx, Kx, hx = Ox(39428);
-     ! function(xx) {
-       xx[xx.LOCAL = 0] = "LOCAL", xx[xx.WORLD = 1] = "WORLD", xx[xx.BONE = 2] = "BONE"
-     }(rx || (rx = {}));
-     class cx {}
-     cx.X = new hx.n(1, 0, 0), cx.Y = new hx.n(0, 1, 0), cx.Z = new hx.n(0, 0, 1),
-       function(xx) {
-         xx[xx.X = 0] = "X", xx[xx.Y = 1] = "Y", xx[xx.Z = 2] = "Z"
-       }(Kx || (Kx = {}))
-   },
-   42718: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => tx,
-       g: () => Sx
-     });
-     var rx = Ox(39428);
- ... (65 more removed lines; see GitHub link above)
+     var Be = Pe(39134),
+       fe = Pe(2306),
+       Ee = Pe(41879),
+       Ne = Pe(1456);
+ 
+     function Qe(ee) {
+       let {
+         status: Me,
+         cards: Pe
+       } = ee;
+       const Qe = (0, fe.h)("localPlayerAlive");
+       return (0, Ee.o)() ? null : (0, Ne.jsxs)(Ne.Fragment, {
+         children: [Me, Qe && Pe && (0, Ne.jsx)(Be.i, {
+           children: Pe
+         })]
+       })
```

#### 57. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2742` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1726) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2742)

```diff
-   43186: (xx, Hx, Ox) => {
+   41895: (ee, Me, Pe) => {
```

#### 58. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2745` → after: `L1729-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1729-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1729-L1731) · [Before (L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2745)

```diff
-       f: () => sx
+       i: () => Re,
+       l: () => ie,
+       m: () => Oe
```

#### 59. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2747-L2770` → after: `L1733-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1733-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1733-L1742) · [Before (L2747-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2747-L2770)

```diff
-     var rx = Ox(42735),
-       Kx = Ox(39463),
-       hx = Ox(39428),
-       cx = Ox(42912),
-       Jx = Ox(43165),
-       tx = Ox(43190),
-       Sx = Ox(42906),
-       Dx = Ox(43059),
-       ox = Ox(42898);
-     class ix {
-       constructor() {
-         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new hx.n(0, 0, 0), this._diffPositionForCollisions = new hx.n(0, 0, 0), this._collisionResponse = !0
-       }
-     }
-     var Xx, Ix, jx, Nx = Ox(42595),
-       Ax = Ox(42819),
- ... (8 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(1585),
+       Qe = Pe(36302),
+       Fe = Pe(39165),
+       ge = Pe(24),
+       Ue = Pe(1355),
+       Ke = Pe(1456);
+     const ke = 10;
```

#### 60. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2772-L2773` → after: `L1744-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1744-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1744-L1768) · [Before (L2772-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2772-L2773)

```diff
-     function ux(xx, Hx) {
-       return xx - Math.floor(xx / Hx) * Hx
+     function ie(ee) {
+       let {
+         waiting: Me,
+         startsAt: Pe,
+         children: fe
+       } = ee;
+       const [Ee, Ne] = (0, Be.useState)(null), [Fe, ge] = (0, Be.useState)(null), Ue = (0, Qe.p)(Ee, Fe);
+       return (0, Ke.jsx)("div", {
+         ref: ge,
+         className: "LobbyStatusContainer",
+         style: null === Ue ? void 0 : {
+           top: Ue
+         },
+         children: (0, Ke.jsxs)("div", {
+           ref: Ne,
+           className: "LobbyStatus",
+ ... (9 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2776-L2777` → after: `L1771-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1771-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1771-L1795) · [Before (L2776-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2776-L2777)

```diff
-     function dx(xx, Hx, Ox) {
-       xx instanceof Float32Array ? hx.b.FromArrayToRef(xx, Hx, Ox) : Ox.BHx((0, Ax.e)(xx[Hx]), (0, Ax.e)(xx[Hx + 1]), (0, Ax.e)(xx[Hx + 2]), (0, Ax.e)(xx[Hx + 3]), (0, Ax.e)(xx[Hx + 4]), (0, Ax.e)(xx[Hx + 5]), (0, Ax.e)(xx[Hx + 6]), (0, Ax.e)(xx[Hx + 7]), (0, Ax.e)(xx[Hx + 8]), ( … [truncated]
+     function de(ee) {
+       let {
+         waiting: Me,
+         startsAt: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Ue.A)(), fe = (0, Fe.g)(Me ? 0 : Pe);
+       return (0, Ke.jsxs)("div", {
+         className: "LobbyCountdown",
+         children: [Me && (0, Ke.jsx)("span", {
+           className: "LobbyCountdownLabel",
+           children: Be("clientGameLobby:waiting")
+         }), !Me && (0, Ke.jsxs)(Ke.Fragment, {
+           children: [(0, Ke.jsx)("span", {
+             className: "LobbyCountdownLabel",
+ ... (9 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2780-L2817` → after: `L1798-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1798-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1798-L1825) · [Before (L2780-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2780-L2817)

```diff
-     function Gx(xx, Hx, Ox, rx, Kx, Jx, tx, Sx, Dx) {
-       const ox = Ox.texture,
-         ix = ox?.getInternalTexture(),
-         Xx = ix?._bufferView;
-       if (!(Xx instanceof Float32Array) && !(Xx instanceof Uint16Array)) return zx.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
-       const Ix = ox.getSize(),
-         jx = function(xx, Hx) {
-           const Ox = xx.y - xx.x + 1,
-             rx = Hx * xx.w / Ox,
-             Kx = rx < 1 ? 0 : 1,
-             hx = Ox - Kx;
-           let cx = ux(rx - Math.floor(rx), 1) * hx;
-           return cx = ux(cx + xx.z, hx), Math.floor(cx) + xx.x + Kx
-         }(rx, Ox.time);
-       if (!isFinite(jx) || jx < 0 || jx >= Ix.height) return zx.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
-       const Nx = hx.j.hj[0],
- ... (22 more removed lines; see GitHub link above)
+     function me(ee) {
+       let {
+         count: Me,
+         cap: Pe,
+         mine: Be,
+         style: fe,
+         label: Ne,
+         className: Qe,
+         title: Fe
+       } = ee;
+       const {
+         t: ge
+       } = (0, Ue.A)();
+       return (0, Ke.jsxs)("span", {
+         className: Ee()("LobbyPad", Qe, {
+           Mine: Be,
+ ... (12 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2819-L2822` → after: `L1827-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1827-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1827-L1840) · [Before (L2819-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L2819-L2822)

```diff
-     class Mx {
-       constructor() {
-         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new bx, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
-       }
+ 
+     function Oe(ee) {
+       let {
+         onPad: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Ue.A)(), {
+         isTouchScreen: Be
+       } = (0, ge.o)(["isTouchScreen"]);
+       return (0, Ke.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: Pe(Be ? "clientGameLobby:teamHintTouch" : Me ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       })
```

#### 64. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6326-L6866` → after: `L1843-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1843-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1843-L1860) · [Before (L6326-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6326-L6866)

```diff
-     function vx() {
-       yx || (yx = !0, (0, Ex.f)("BABYLON.Mesh", kx))
-     }(rx = kx.prototype).wV ?? (rx.wV = (0, Rx.j)("Mesh", "wV")), (Kx = kx.prototype).simplify ?? (Kx.simplify = (0, Rx.j)("Mesh", "simplify")), (hx = kx.prototype).thinInstanceAdd ?? (hx.thinInstanceAdd = (0, Rx.j)("Mesh", "thinInstanceAdd")), (cx = kx.prototype).thinInstanceAdd … [truncated]
-   },
-   43165: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Ix
-     });
-     var rx = Ox(42735),
-       Kx = Ox(39428),
-       hx = Ox(42912),
-       cx = Ox(42595),
-       Jx = Ox(39555),
-       tx = Ox(41066),
-       Sx = Ox(42738),
-       Dx = Ox(43162),
- ... (525 more removed lines; see GitHub link above)
+     function Re(ee) {
+       let {
+         count: Me,
+         max: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Ue.A)();
+       return (0, Ke.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, Ke.jsx)(Ne.c, {
+           name: "user-group"
+         }), Be("clientGameLobby:players", {
+           count: Me,
+           max: Pe
+         })]
+ ... (2 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6868-L6874` → after: `L1862-L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1862-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1862-L1923) · [Before (L6868-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6868-L6874)

```diff
-   43233: (xx, Hx, Ox) => {
-     var rx = Ox(39428),
-       Kx = Ox(41066),
-       hx = Ox(43059),
-       cx = Ox(43156),
-       Jx = Ox(42912);
-     const tx = "bakedVertexAnimationSettingsInstanced";
+   41857: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne,
+       d: () => Fe
+     });
+     var Be = Pe(41863),
+       fe = Pe(26),
+       Ee = Pe(41147);
+     const Ne = "clientGame:mapVote";
+     class Qe {
+       constructor(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.d;
+         this.cU = ee, this.sendCommand = Me, this.pacer = Pe, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = ee => {
+ ... (46 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6877-L6878` → after: `L1926-L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1926-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1926-L1930) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6877-L6878)

```diff
-       const Hx = xx.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return Hx instanceof Float32Array || Hx instanceof Uint16Array
+       return new Qe((ee => {
+         fe.i.cU(Ne, ee, !0)
+       }), (Me => {
+         ee.sendCommand(Me)
+       }))
```

#### 67. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6881-L6888` → after: `L1963-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1963-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L1963-L2144) · [Before (L6881-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6881-L6888)

```diff
-     function Dx(xx, Hx, Ox, rx) {
-       Ox.NHx(Number.POSITIVE_INFINITY), rx.NHx(Number.NEGATIVE_INFINITY);
-       for (let Kx = 0; Kx < 3 * Hx; Kx += 3) {
-         const Hx = xx[Kx],
-           hx = xx[Kx + 1],
-           cx = xx[Kx + 2];
-         Hx < Ox.x && (Ox.x = Hx), hx < Ox.y && (Ox.y = hx), cx < Ox.z && (Ox.z = cx), Hx > rx.x && (rx.x = Hx), hx > rx.y && (rx.y = hx), cx > rx.z && (rx.z = cx)
-       }
+     function ae(ee) {
+       var Me, Pe, fe, de, me;
+       let {
+         maps: re,
+         myVoteWeight: Ae,
+         votes: ae,
+         imageDir: we,
+         mutationLabel: Je,
+         className: Xe
+       } = ee;
+       const {
+         t: le
+       } = (0, Ie.A)(), Ge = (0, Fe.usePurchasesAllowed)(), Ve = Ae > 1, ye = !Ve && Ge && (0, Ue.b)(Date.now()), Le = (0, Ze.i)(be.b, ae.getView()), {
+         isTouchScreen: Ce,
+         openInGameMenuName: We,
+         openEverythingMenuName: Ye
+ ... (166 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6891-L6892` → after: `L2147-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2147-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2147-L2161) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6891-L6892)

```diff
-     function ox(xx, Hx, Ox) {
-       Ox && (xx.x -= xx.x * Ox.x + Ox.y, xx.y -= xx.y * Ox.x + Ox.y, xx.z -= xx.z * Ox.x + Ox.y, Hx.x += Hx.x * Ox.x + Ox.y, Hx.y += Hx.y * Ox.x + Ox.y, Hx.z += Hx.z * Ox.x + Ox.y)
+     function we(ee) {
+       let {
+         voters: Me
+       } = ee;
+       const Pe = (0, re.h)("players");
+       return (0, ve.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: Me.slice(0, Ae).map((ee => {
+           var Me;
+           const Be = null === (Me = Pe.byId[ee]) || void 0 === Me ? void 0 : Me.cosmetics;
+           return Be && (0, ve.jsx)(me.c, {
+             cosmetics: Be
+           }, ee)
+         }))
+       })
```

#### 69. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6895-L6900` → after: `L2180-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2180-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2180-L2221) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6895-L6900)

```diff
-     function ix(xx, Hx, Ox, Kx, hx) {
-       const cx = rx.j.hj[7],
-         Jx = rx.j.hj[8];
-       for (let tx = 0; tx < 2; ++tx)
-         for (let Sx = 0; Sx < 2; ++Sx)
-           for (let Dx = 0; Dx < 2; ++Dx) cx.set(tx ? Hx.x : xx.x, Sx ? Hx.y : xx.y, Dx ? Hx.z : xx.z), rx.n.TransformCoordinatesToRef(cx, Ox, Jx), Kx.minimizeInPlace(Jx), hx.maximizeInPlace(Jx)
+     function ke(ee) {
+       let {
+         titleId: Me,
+         title: Pe,
+         meta: Be,
+         className: Fe,
+         children: Ue,
+         footer: ke
+       } = ee;
+       return (0, Ke.jsx)(Qe.c, {
+         close: ge.r,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, Ke.jsxs)("section", {
+           className: fe()("MatchBoard", Fe),
+           role: "dialog",
+ ... (26 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6903-L6905` → after: `L2224-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2224-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2224-L2245) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6903-L6905)

```diff
-     function Xx(xx, Hx, Ox, Kx, hx) {
-       const cx = rx.j.hj[7];
-       for (let Jx = 0; Jx < 3 * Hx; Jx += 3) rx.n.TransformCoordinatesFromFloatsToRef(xx[Jx], xx[Jx + 1], xx[Jx + 2], Ox, cx), Kx.minimizeInPlace(cx), hx.maximizeInPlace(cx)
+     function ie(ee) {
+       let {
+         columns: Me,
+         teamStyle: Pe,
+         rows: Be,
+         getRowKey: Ee,
+         renderRow: Ne,
+         className: Qe
+       } = ee;
+       return (0, Ke.jsx)("div", {
+         className: fe()("MatchBoardColumn", Qe),
+         style: Pe,
+         children: (0, Ke.jsx)(Fe.c, {
+           className: fe()("MatchBoardTable", {
+             Team: void 0 !== Pe
+           }),
+ ... (6 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6907-L7065` → after: `L2247-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2247-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2247-L2374) · [Before (L6907-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L6907-L7065)

```diff
-     let Ix = !1;
-     Ix || (Ix = !0, cx.c.prototype.thinInstanceAdd = function(xx) {
-       let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.qL().rj().getCaps().instancedArrays) return Kx.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(xx) ? xx.length : 1);
-       const Ox = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(xx))
-         for (let rx = 0; rx < xx.length; ++rx) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, xx[rx], rx === xx.length - 1 && Hx);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, xx, Hx);
-       return Ox
-     }, cx.c.prototype.thinInstanceAddSelf = function() {
-       let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       return this.thinInstanceAdd(rx.b.IdentityReadOnly, xx)
-     }, cx.c.prototype.thinInstanceRegisterAttribute = function(xx, Hx) {
-       xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind), this.removeVerticesData(xx), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[xx] = Hx, this._userThinInstanceBuffersStorage.sizes[xx] = Hx * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, cx.c.prototype.thinInstanceSetMatrixAt = function(xx, Hx) {
- ... (143 more removed lines; see GitHub link above)
+ 
+     function de(ee) {
+       let {
+         playerId: Me,
+         name: Pe,
+         mine: Be,
+         dead: Ee,
+         values: Ne,
+         lead: Qe,
+         note: Fe,
+         style: ge
+       } = ee;
+       return (0, Ke.jsxs)("tr", {
+         className: fe()({
+           Mine: Be,
+           Dead: Ee
+ ... (112 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7067-L7069` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2376) · [Before (L7067-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7067-L7069)

```diff
-     }, cx.c.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
+     }
```

#### 73. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7071` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2378) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7071)

```diff
-   43190: (xx, Hx, Ox) => {
+   41879: (ee, Me, Pe) => {
```

#### 74. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7074` → after: `L2381-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2381-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2381-L2385) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7074)

```diff
-       i: () => jx
+       f: () => me,
+       j: () => de,
+       n: () => ke,
+       o: () => ie,
+       s: () => Ue
```

#### 75. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7076-L7672` → after: `L2387-L2393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2387-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2387-L2393) · [Before (L7076-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7076-L7672)

```diff
-     var rx, Kx, hx, cx, Jx = Ox(42735),
-       tx = Ox(42738),
-       Sx = Ox(42758),
-       Dx = Ox(39463),
-       ox = Ox(39428),
-       ix = Ox(42989),
-       Xx = Ox(39478),
-       Ix = Ox(42595);
-     let jx = (() => {
-       var xx;
-       let Hx, Ox, rx, Kx, hx, cx, Xx, Ix, jx, Nx = ix.c,
-         Ax = [],
-         fx = [],
-         Tx = [],
-         ax = [],
-         Px = [],
- ... (581 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(2306),
+       Qe = Pe(3448),
+       Fe = Pe(1426),
+       ge = Pe(1456);
```

#### 76. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7674-L7684` → after: `L2395-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2395-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2395-L2408) · [Before (L7674-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7674-L7684)

```diff
-     function Nx(xx, Hx, Ox) {
-       const rx = Sx.c.Parse((() => new jx(xx.name, Hx)), xx, Hx, Ox);
-       if (xx.localMatrix ? rx.setPreTransformMatrix(ox.b.FromArray(xx.localMatrix)) : xx.pivotMatrix && rx.setPivotMatrix(ox.b.FromArray(xx.pivotMatrix)), rx.aY(xx.isEnabled), rx._waitingParsedUniqueId = xx.uniqueId, void 0 !== xx.parentId && (rx._waitingParentId = xx.parentId),  … [truncated]
-         for (let Hx = 0; Hx < xx.animations.length; Hx++) {
-           const Ox = xx.animations[Hx],
-             Kx = (0, Xx.d)("BABYLON.Animation");
-           Kx && rx.animations.push(Kx.Parse(Ox))
-         }
-         ix.c.ParseAnimationRanges(rx, xx, Hx)
-       }
-       return xx.autoAnimate && Hx.beginAnimation(rx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), rx
+     function Ue() {
+       const ee = (0, Ne.h)("hiddenPlayerNames");
+       return (0, Be.useCallback)((Me => "" === Me ? "" : (0, Fe.g)(Me, ee)), [ee])
+     }
+ 
+     function Ke(ee) {
+       var Me;
+       let {
+         playerId: Pe
+       } = ee;
+       const Be = null === (Me = (0, Ne.h)("players").byId[Pe]) || void 0 === Me ? void 0 : Me.cosmetics;
+       return (0, ge.jsx)(Qe.c, {
+         cosmetics: null !== Be && void 0 !== Be ? Be : {}
+       })
```

#### 77. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7689-L7701` → after: `L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2412) · [Before (L7689-L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7689-L7701)

```diff
-       Ax || (Ax = !0, jx.Parse = Nx)
-     }(rx = jx.prototype).Ay ?? (rx.Ay = (0, Ix.j)("TransformNode", "Ay")), (Kx = jx.prototype).applyImpulse ?? (Kx.applyImpulse = (0, Ix.j)("TransformNode", "applyImpulse")), (hx = jx.prototype).applyAngularImpulse ?? (hx.applyAngularImpulse = (0, Ix.j)("TransformNode", "applyAng … [truncated]
-   },
-   43162: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox) {
-       try {
-         const rx = xx.next();
-         rx.done ? Hx(rx) : rx.value ? rx.value.then((() => {
-           rx.value = void 0, Hx(rx)
-         }), Ox) : Hx(rx)
-       } catch (rx) {
-         Ox(rx)
-       }
+       return (0, Ne.e)("players", (ee => ee.localId))
```

#### 78. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7705-L7711` → after: `L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2416) · [Before (L7705-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7705-L7711)

```diff
-       let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (Ox, Kx, hx) => {
-         const cx = performance.now();
-         void 0 === xx || cx - xx > Hx ? (xx = cx, setTimeout((() => {
-           rx(Ox, Kx, hx)
-         }), 0)) : rx(Ox, Kx, hx)
-       }
+       return (0, Ne.e)("connectedGame", (ee => ee.replay))
```

#### 79. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7714-L7724` → after: `L2419-L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2419-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2419-L2437) · [Before (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7714-L7724)

```diff
-     function hx(xx, Hx, Ox, rx, Kx) {
-       const hx = () => {
-         let cx;
-         const Jx = xx => {
-           xx.done ? Ox(xx.value) : void 0 === cx ? cx = !0 : hx()
-         };
-         do {
-           cx = void 0, Kx && Kx.aborted ? rx(new Error("Aborted")) : Hx(xx, Jx, rx), void 0 === cx && (cx = !1)
-         } while (cx)
-       };
-       hx()
+     function de(ee) {
+       let {
+         icon: Me,
+         value: Pe,
+         label: Be,
+         gold: fe = !1
+       } = ee;
+       return (0, ge.jsxs)("div", {
+         className: "MatchStat",
+         children: [(0, ge.jsxs)("b", {
+           className: Ee()("FullyFancyText", {
+             Gold: fe
+           }),
+           children: [Me, Pe]
+         }), (0, ge.jsx)("span", {
+           className: "SmallTextBold",
+ ... (3 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7727-L7731` → after: `L2440-L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2440-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2440-L2447) · [Before (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7727-L7731)

```diff
-     function cx(xx, Hx) {
-       let Ox;
-       return hx(xx, rx, (xx => Ox = xx), (xx => {
-         throw xx
-       }), Hx), Ox
+     function me(ee) {
+       let {
+         children: Me
+       } = ee;
+       return (0, ge.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: Me
+       })
```

#### 81. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7733-L7736` → after: `L2449-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2449-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2449-L2483) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7733-L7736)

```diff
-     async function Jx(xx, Hx, Ox) {
-       return await new Promise(((rx, Kx) => {
-         hx(xx, Hx, rx, Kx, Ox)
-       }))
+   },
+   41930: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ee
+     });
+     var Be = Pe(59),
+       fe = Pe(3547);
+ 
+     function Ee(ee) {
+       (0, Be.useEffect)((() => {
+         if (!ee) return;
+         const Me = (0, fe.L)(fe.I);
+         return () => {
+           Me(), (0, fe.n)()
+         }
+       }), [ee])
+ ... (19 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7740-L7742` → after: `L2497-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2497-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2497-L2517) · [Before (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7740-L7742)

```diff
-       return function() {
-         return cx(xx(...arguments), Hx)
-       }
+       (0, Be.useLayoutEffect)((() => {
+         if (!ee || null === Me) return;
+         let Pe = null;
+         const Be = ee => {
+             Pe = ee, null === ee ? document.body.style.removeProperty(Ne) : document.body.style.setProperty(Ne, `${ee}px`)
+           },
+           Fe = () => {
+             var Me;
+             const Ne = document.querySelector(".InGameUi .Killfeed");
+             if (!Ne) return void Be(null);
+             const Fe = Qe * (0, Ee.getRemInPx)(),
+               ge = Ne.getBoundingClientRect().top - (null !== (Me = Pe) && void 0 !== Me ? Me : Fe);
+             Be(Math.max(Math.ceil(Fe), Math.ceil(ee.getBoundingClientRect().bottom + fe.e - ge)))
+           },
+           ge = new ResizeObserver(Fe);
+         ge.observe(ee);
+ ... (5 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L7745-L7749` → after: `L2522-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2522-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/293.js#L2522-L2548) · [Before (L7745-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/293.js#L7745-L7749)

```diff
-       b: () => Kx,
-       c: () => tx,
-       f: () => Jx,
-       j: () => cx
-     })
+       e: () => fe
+     });
+     var Be = Pe(59);
+ 
+     function fe(ee) {
+       const [, Me] = (0, Be.useReducer)((ee => ee + 1), 0);
+       (0, Be.useEffect)((() => {
+         const Pe = ee - performance.now();
+         if (0 === ee || Pe <= 0) return;
+         const Be = window.setTimeout(Me, Pe);
+         return () => {
+           window.clearTimeout(Be)
+         }
+       }), [ee])
+     }
+   },
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L4-L9)

```diff
-   42912: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Jx,
-       f: () => jx,
-       g: () => Sx,
-       k: () => tx
+   42315: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => rM
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L11-L14` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L8-L42) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L11-L14)

```diff
-     var rx = Ox(42648),
-       Kx = Ox(41066),
-       hx = Ox(42811),
-       cx = Ox(42696);
+     const Be = 2.5,
+       fe = 1500,
+       Ee = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var Ne = Pe(59),
+       Qe = Pe(3547),
+       Fe = Pe(1251),
+       ge = Pe.n(Fe),
+       Ue = Pe(39134),
+       Ke = Pe(1355),
+       ke = Pe(1697);
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L16-L71` → after: `L44-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L44-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L44-L161) · [Before (L16-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L16-L71)

```diff
-       get pM() {
-         return this._isDisposed
-       }
-       constructor(xx, Hx, Ox) {
-         let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Jx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           tx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Sx = arguments.length > 7 ? arguments[7] : void 0,
-           Dx = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, cx.e)(), xx && xx.qL ? this._engine = xx.qL().rj() : this._engine = xx, this._updatable = Ox, this._instanced = Jx, this._divisor = Sx || 1, this._label = Dx, Hx instanceof rx.d ? (this._data = null, this._buffer = Hx) … [truncated]
-       }
-       createVertexBuffer(xx, Hx, Ox, rx, Kx) {
-         let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           cx = arguments.length > 6 ? arguments[6] : void 0;
-         const Jx = hx ? Hx : Hx * Float32Array.BYTES_PER_ELEMENT,
- ... (40 more removed lines; see GitHub link above)
+       constructor() {
+         this.round = {
+           wire: ["none"],
+           endsAt: 0
+         }, this.self = {
+           reloadEndsAt: 0,
+           reloadMs: 1,
+           frozenEndsAt: 0,
+           frozenMs: 1,
+           thawing: !1,
+           protectedEndsAt: 0,
+           frost: 0,
+           frostMax: 1
+         }, this.toasts = {
+           plate: null,
+           big: null,
+ ... (102 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L73-L180` → after: `L163-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L163-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L163-L208) · [Before (L73-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L73-L180)

```diff
-     class tx {
-       get pM() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(xx) {
-         const Hx = 0 != xx;
-         this._instanceDivisor = xx, Hx !== this._instanced && (this._instanced = Hx, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const xx = this.getData();
-         return xx ? Array.isArray(xx) ? xx.length / (this.byteStride / 4) - this.byteOffset / 4 : (xx.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(xx, Hx, Ox, rx, Kx, cx, ox, ix, Xx, Ix) {
- ... (92 more removed lines; see GitHub link above)
+ 
+     function Ae(ee) {
+       let {
+         className: Me
+       } = ee;
+       return (0, ve.jsxs)("svg", {
+         className: Me,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, ve.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, ve.jsx)("circle", {
+           cx: "12",
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L184-L205` → after: `L212-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L212-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L212-L241) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L184-L205)

```diff
-       switch (xx) {
-         case tx.UVKind:
-         case tx.UV2Kind:
-         case tx.UV3Kind:
-         case tx.UV4Kind:
-         case tx.UV5Kind:
-         case tx.UV6Kind:
-           return 2;
-         case tx.NormalKind:
-         case tx.PositionKind:
-           return 3;
-         case tx.ColorKind:
-         case tx.ColorInstanceKind:
-         case tx.MatricesIndicesKind:
-         case tx.MatricesIndicesExtraKind:
-         case tx.MatricesWeightsKind:
- ... (6 more removed lines; see GitHub link above)
+       let {
+         className: Me
+       } = ee;
+       return (0, ve.jsxs)("svg", {
+         className: Me,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, ve.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, ve.jsx)("rect", {
+           x: "2",
+           y: "6",
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L209` → after: `L245-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L245-L259) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L209)

```diff
-       return xx instanceof Int8Array ? tx.BYTE : xx instanceof Uint8Array ? tx.UNSIGNED_BYTE : xx instanceof Int16Array ? tx.SHORT : xx instanceof Uint16Array ? tx.UNSIGNED_SHORT : xx instanceof Int32Array ? tx.INT : xx instanceof Uint32Array ? tx.UNSIGNED_INT : tx.FLOAT
+       let {
+         className: Me
+       } = ee;
+       return (0, ve.jsx)("svg", {
+         className: Me,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, ve.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L213` → after: `L542-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L542-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L542-L554) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L213)

```diff
-       return (0, hx.t)(xx)
+       let {
+         icon: Me,
+         className: Pe
+       } = ee;
+       if (!Me || !(Me in we)) return null;
+       const {
+         Icon: Be,
+         fill: fe
+       } = we[Me];
+       return (0, ve.jsx)("div", {
+         className: `FortsBadge Fill-${fe}${Pe?` ${Pe}`:""}`,
+         children: (0, ve.jsx)(Be, {})
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L216-L219` → after: `L598-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L598-L653) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L216-L219)

```diff
-     function ix(xx, Hx, Ox, rx, Kx, cx, Jx, tx) {
-       (0, hx.l)(xx, Hx, Ox, rx, Kx, cx, Jx, ((xx, Hx) => {
-         for (let Ox = 0; Ox < rx; Ox++) tx(xx[Ox], Hx + Ox)
-       }))
+     function ye(ee) {
+       let {
+         toast: Me,
+         team: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Ke.A)(), fe = function(ee) {
+         const [, Me] = (0, Ne.useState)(0);
+         return (0, Ne.useEffect)((() => {
+           const Pe = ee ? ee.until - performance.now() : 0;
+           if (Pe <= 0) return;
+           const Be = window.setTimeout((() => {
+             Me((ee => ee + 1))
+           }), Pe);
+           return () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L222-L223` → after: `L656-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L656-L669) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L222-L223)

```diff
-     function Xx(xx, Hx, Ox, rx, Kx, cx, Jx, tx) {
-       return (0, hx.p)(xx, Hx, Ox, rx, Kx, cx, Jx, tx)
+     function Le(ee) {
+       let {
+         icon: Me,
+         text: Pe
+       } = ee;
+       return (0, ve.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, ve.jsx)(Je, {
+           icon: Me,
+           className: "FortsStepBadge"
+         }), (0, ve.jsx)("span", {
+           children: Pe
+         })]
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L225-L226` → after: `L671-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L671-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L671-L796) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L225-L226)

```diff
-     tx._Counter = 0, tx.BYTE = 5120, tx.UNSIGNED_BYTE = 5121, tx.SHORT = 5122, tx.UNSIGNED_SHORT = 5123, tx.INT = 5124, tx.UNSIGNED_INT = 5125, tx.FLOAT = 5126, tx.HALF_FLOAT = 5131, tx.PositionKind = "position", tx.NormalKind = "normal", tx.TangentKind = "tangent", tx.UVKind = " … [truncated]
-     let Ix = !1;
+     const Ce = (0, Ne.memo)((function(ee) {
+       let {
+         store: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Ke.A)(), Be = (0, ke.i)(Se, Me.roundEnd), fe = Math.max(0, Math.ceil((0, de.e)(Be.nextAt))), Ee = "roundEnd" === Be.wire[0];
+       if (ie("FortsStateRoundOver", Ee), !Ee) return null;
+       const [, Ne, Qe, Fe, Ue, me, , Oe] = Be.wire;
+       return (0, ve.jsxs)("div", {
+         className: ge()("FortsRoundEnd", `Result-${Ne}`, Qe && `Winner-${Qe}`),
+         children: [(0, ve.jsx)("div", {
+           className: "FortsRibbonWrap",
+           children: (0, ve.jsx)("div", {
+             className: "FortsRibbon",
+             children: (0, ve.jsx)("span", {
+ ... (110 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L228-L229` → after: `L798-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L798-L839) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L228-L229)

```diff
-     function jx() {
-       Ix || (Ix = !0, tx.DeduceStride = Sx, tx.GetDataType = Dx, tx.GetTypeByteLength = ox, tx.ForEach = ix, tx.GetFloatData = Xx)
+     function xe(ee) {
+       let {
+         store: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Ke.A)(), Be = (0, ke.i)(Ie, Me.item), fe = (0, de.e)(Be.endsAt);
+       if (!Be.item || fe <= 0) return null;
+       const Ne = Ee[Be.item];
+       return (0, ve.jsxs)("div", {
+         className: ge()("FortsItemChip", `Item-${Be.item}`),
+         children: [(0, ve.jsx)(Je, {
+           icon: Be.item,
+           className: "FortsItemBadge"
+         }), (0, ve.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L231-L242` → after: `L841-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L841-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L841-L916) · [Before (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L231-L242)

```diff
-   },
-   42648: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx
-     });
-     class rx {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.ji = 0, this.is32Bits = !1, this.uniqueId = rx._Counter++
-       }
+     const He = (0, Ne.forwardRef)((function(ee, Me) {
+         let {
+           item: Pe
+         } = ee;
+         const {
+           t: Be
+         } = (0, Ke.A)(), {
+           Icon: fe,
+           fill: Ee
+         } = we[Pe && Pe in we ? Pe : "crate"];
+         return (0, ve.jsxs)("div", {
+           ref: Me,
+           className: "FortsMarker Kind-crate",
+           children: [(0, ve.jsx)("div", {
+             className: `FortsCrateBadge Fill-${Ee}`,
+             children: (0, ve.jsx)(fe, {
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L244-L286` → after: `L918-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L918-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L918-L959) · [Before (L244-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L244-L286)

```diff
-     rx._Counter = 0
-   },
-   42906: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => hx
-     });
-     var rx = Ox(39428),
-       Kx = Ox(42912);
-     class hx {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || Hx && !this.pickedMesh.isVerticesDataPresent(Kx.k.NormalKind)) return null;
- ... (27 more removed lines; see GitHub link above)
+     const ce = (0, Ne.memo)((function(ee) {
+       let {
+         round: Me,
+         markers: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Ke.A)(), [fe, Ee] = (0, Ne.useState)(null), Qe = le(fe), Fe = "round" === Me.wire[0] ? Me.wire[5] : null;
+       if ((0, Ne.useLayoutEffect)((() => {
+           if (!fe) return;
+           const ee = fe.querySelector(".FortsClock"),
+             Me = () => {
+               Pe.setTopBarBottom((null !== ee && void 0 !== ee ? ee : fe).getBoundingClientRect().bottom), Pe.refreshRootFont()
+             };
+           Me();
+           const Be = new ResizeObserver(Me);
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L288-L309` → after: `L961-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L961-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L961-L1006) · [Before (L288-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L288-L309)

```diff
-           }
-           let Ox = xx.getWorldMatrix();
-           xx.nonUniformScaling && (rx.j.Matrix[0].xR(Ox), Ox = rx.j.Matrix[0], Ox.setTranslationFromFloats(0, 0, 0), Ox.invert(), Ox.transposeToRef(rx.j.Matrix[1]), Ox = rx.j.Matrix[1]), rx.n.TransformNormalToRef(Hx, Ox, Hx)
-         };
-         if (xx && Sx(this.pickedMesh, Ox), this.ray) {
-           const Hx = rx.j.hj[0].xR(Ox);
-           xx || Sx(this.pickedMesh, Hx), rx.n.Dot(Hx, this.ray.direction) > 0 && Ox.negateInPlace()
-         }
-         return Ox.normalize(), Ox
-       }
-       getTextureCoordinates() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx.k.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(xx)) return null;
-         const Hx = this.pickedMesh.thx();
-         if (!Hx) return null;
-         const Ox = this.pickedMesh.getVerticesData(xx);
- ... (6 more removed lines; see GitHub link above)
+           }), (0, ve.jsx)("div", {
+             className: "FortsTrackLine",
+             style: {
+               left: `${me}%`
+             }
+           }, ke)]
+         }), (0, ve.jsxs)("div", {
+           className: "FortsCrest Snow",
+           children: [(0, ve.jsx)(Ae, {
+             className: "FortsCrestIcon"
+           }), (0, ve.jsx)("span", {
+             children: Be("snowballFortsHud:snow")
+           }), "Snow" === Ue && (0, ve.jsx)("em", {
+             children: Be("snowballFortsHud:you")
+           })]
+         }), (0, ve.jsx)(je, {
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L311-L317` → after: `L1008-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1008-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1008-L1040) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L311-L317)

```diff
-   },
-   42696: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => hx
-     });
-     var rx = Ox(42556);
-     let Kx = !1;
+     const se = (0, Ne.memo)((function(ee) {
+       let {
+         reticle: Me
+       } = ee;
+       return (0, ve.jsxs)("div", {
+         className: "FortsReticle",
+         ref: Me.bindElement,
+         children: [(0, ve.jsxs)("svg", {
+           viewBox: "-20 -20 40 40",
+           children: [(0, ve.jsx)("circle", {
+             className: "FortsReticleTrack",
+             r: 15
+           }), (0, ve.jsx)("circle", {
+             className: "FortsReticleFill",
+             r: 15,
+             style: {
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L319-L326` → after: `L1042-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1042-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1042-L1068) · [Before (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L319-L326)

```diff
-     function hx() {
-       Kx || (Kx = !0, rx.ThinEngine.prototype.updateDynamicIndexBuffer = function(xx, Hx) {
-         let Ox;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(xx), Ox = xx.is32Bits ? Hx instanceof Uint32Array ? Hx : new Uint32Array(Hx) : Hx instanceof Uint16Array ? Hx : new Uint16Array(Hx), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ox, … [truncated]
-       }, rx.ThinEngine.prototype.updateDynamicVertexBuffer = function(xx, Hx, Ox, rx) {
-         this.bindArrayBuffer(xx), void 0 === Ox && (Ox = 0);
-         const Kx = Hx.byteLength || Hx.length;
-         void 0 === rx || rx >= Kx && 0 === Ox ? Hx instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ox, new Float32Array(Hx)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ox, Hx) : Hx instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ox, new Floa … [truncated]
+     function he(ee) {
+       let {
+         self: Me
+       } = ee;
+       const {
+         frost: Pe,
+         frostMax: Be,
+         frozenEndsAt: fe
+       } = Me;
+       return Pe <= 0 || 0 !== fe ? null : (0, ve.jsxs)(ve.Fragment, {
+         children: [(0, ve.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: Pe / Be
+           }
+         }), (0, ve.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L329-L333` → after: `L1071-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1071-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1071-L1281) · [Before (L329-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L329-L333)

```diff
-   },
-   42654: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => rx
-     });
+ 
+     function te(ee) {
+       let {
+         self: Me,
+         frozenByName: Pe,
+         markers: Be
+       } = ee;
+       const {
+         t: fe
+       } = (0, Ke.A)(), Ee = (0, de.e)(Me.frozenEndsAt), Ne = 0 !== Me.frozenEndsAt && Ee > 0, Qe = (0, de.e)(Me.protectedEndsAt) > 0 && 0 !== Me.protectedEndsAt;
+       return ie("FortsStateFrozen", Ne), Ne ? (0, ve.jsxs)("div", {
+         className: ge()("FortsFrozen", {
+           Thawing: Me.thawing
+         }),
+         children: [(0, ve.jsx)("div", {
+           className: "FortsFrost"
+ ... (195 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L335-L336` → after: `L1283-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1283-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1283-L1375) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L335-L336)

```diff
-       get underlyingResource() {
-         return this._webGLTexture
+       constructor(ee, Me, Pe) {
+         this.api = ee, this.localPlayerId = Me, this.store = Pe, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = QM(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ee => {
+           this.bar = ee ? {
+             root: ee,
+             fill: ee.querySelector(".FortsThawBarFill"),
+             seconds: ee.querySelector(".FortsThawBarSeconds")
+           } : null, this.barShownPct = -1
+         }, this.bindRoot = ee => {
+           this.root = ee, this.shownSelfFrozen = !1
+         }, this.bindArrow = ee => {
+           this.arrow = ee, this.shownArrowDeg = NaN
+         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.nS = () => {
+           this.viewport = {
+ ... (77 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L338-L342` → after: `L1377-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1377-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1377-L1393) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L338-L342)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Hx = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = Hx, !xx && (xx = Hx.createTexture(), !xx)) throw new Error("Unable to create webGL texture");
-         this.set(xx)
+       dispose() {
+         window.removeEventListener("resize", this.nS), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(ee, Me, Pe, Be, Ee, Ne) {
+         let Qe = this.thaw.get(ee);
+         Qe || (Qe = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(ee, Qe)), Pe && !Qe.inRange && (Qe.enteredAt = Ne);
+         let Fe = 0;
+         var ge;
+         (Ee && (Fe = Be + (Ne - this.store.markersAt) / fe * 100), Pe && (Fe = Math.max(Fe, (Ne - Qe.enteredAt) / fe * 100)), Fe = Pe || Ee ? Math.min(100, Math.max(Fe, Qe.shownPct)) : 0, Pe !== Qe.inRange && (Qe.inRange = Pe, Me.marker.classList.toggle("InRange", Pe)), Math.roun … [truncated]
+         Qe.shownPct = Fe;
+         const Ue = FM(Fe);
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L344-L346` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1395-L1397) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L344-L346)

```diff
-       setUsage() {}
-       set(xx) {
-         this._webGLTexture = xx
+       showFlags(ee, Me, Pe, Be) {
+         const fe = (Pe ? 1 : 0) | (Be ? 2 : 0);
+         this.shownFlags.get(ee) === fe && this.shownMarkerEls.get(ee) === Me || (this.shownFlags.set(ee, fe), this.shownMarkerEls.set(ee, Me), Me.classList.toggle("AtEdge", Pe), Me.classList.toggle("NearCentre", Be))
```

#### 21. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L348-L349` → after: `L1399-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1399-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1399-L1413) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L348-L349)

```diff
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
+       spreadOnScreen(ee) {
+         const {
+           width: Me,
+           height: Pe
+         } = this.viewport;
+         for (let Be = 0; Be < 4; Be++) {
+           const Be = this.screenPlaced.find((Be => Math.hypot((Be.x - ee.x) / 100 * Me, (Be.y - ee.y) / 100 * Pe) < 52));
+           if (!Be) break;
+           const fe = ee.x >= Be.x ? 1 : -1;
+           ee.x = Math.max(2, Math.min(98, Be.x + fe * (60 / Me) * 100))
+         }
+         this.screenPlaced.push({
+           x: ee.x,
+           y: ee.y
+         })
```

#### 22. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L351-L352` → after: `L1415-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1415-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1415-L1427) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L351-L352)

```diff
-       addMSAARenderBuffer(xx) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(xx)
+       spreadOnEdge(ee) {
+         const {
+           width: Me,
+           height: Pe
+         } = this.viewport, Be = Math.abs(ee.x - 50) / 100 >= Math.abs(ee.y - 50) / 100 - .001 && (ee.x < 10 || ee.x > 90);
+         for (let fe = 0; fe < 6; fe++) {
+           if (!this.edgePlaced.some((Be => Math.hypot((Be.x - ee.x) / 100 * Me, (Be.y - ee.y) / 100 * Pe) < 48))) break;
+           Be ? ee.y = Math.min(90, ee.y + 48 / Pe * 100) : ee.x = Math.min(90, ee.x + 48 / Me * 100)
+         }
+         this.edgePlaced.push({
+           x: ee.x,
+           y: ee.y
+         })
```

#### 23. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L354-L357` → after: `L1429-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1429-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1429-L1457) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L354-L357)

```diff
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const xx of this._MSAARenderBuffers) this._context.deleteRenderbuffer(xx);
-           this._MSAARenderBuffers = null
+       showBar(ee) {
+         var Me;
+         if (!this.bar) return;
+         const Pe = Math.round(ee);
+         if (Pe === this.barShownPct) return;
+         const Be = Pe >= 0;
+         if (Be !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Be), this.barShownPct = Pe, Pe < 0) return;
+         null === (Me = this.bar.fill) || void 0 === Me || Me.style.setProperty("transform", `scaleX(${Pe/100})`);
+         const fe = FM(ee);
+         this.bar.seconds && fe !== this.barSeconds && (this.barSeconds = fe, this.bar.seconds.textContent = fe)
+       }
+       keepThawFor(ee) {
+         ee !== this.shownCount && (this.shownCount = ee, this.thaw.clear())
+       }
+       drawRing(ee, Me, Pe, fe, Ee, Ne) {
+         var Qe;
+ ... (13 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L360-L365` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1462-L1467) · [Before (L360-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L360-L365)

```diff
-       getMSAARenderBuffer() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[xx] ?? null
-       }
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       turnArrow(ee) {
+         const [Me, Pe, Be] = this.store.frozenBy;
+         if (!this.arrow || !Me || !this.api.checkValid(this.localPlayerId)) return;
+         const fe = this.api.pI(this.localPlayerId),
+           Ee = Math.round(180 * (Math.atan2(Pe - fe[0], Be - fe[2]) - ee) / Math.PI);
+         Ee !== this.shownArrowDeg && (this.shownArrowDeg = Ee, this.arrow.style.transform = `rotate(${Ee}deg)`)
```

#### 25. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L368-L378` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1470-L1472) · [Before (L368-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L368-L378)

```diff
-   },
-   42617: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => fx
-     });
-     var rx = Ox(39463),
-       Kx = Ox(42565),
-       hx = Ox(39456),
-       cx = Ox(41066),
-       Jx = Ox(39450),
-       tx = Ox(42624);
+     const QM = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       FM = ee => `${Math.max(0,(100-ee)/100*1.5).toFixed(1)}s`,
+       gM = "FortsHudActive";
```

#### 26. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L380-L439` → after: `L1474-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1474-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1474-L1516) · [Before (L380-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L380-L439)

```diff
-       constructor() {
-         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, xx && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
-       }
-       set zOffset(xx) {
-         this._zOffset !== xx && (this._zOffset = xx, this._isZOffsetDirty = !0)
-       }
-       get zOffsetUnits() {
-         return this._zOffsetUnits
-       }
- ... (44 more removed lines; see GitHub link above)
+       constructor(ee, Me, Pe) {
+         this.api = ee, this.localPlayerId = Me, this.store = Pe, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ee => {
+           this.element = ee, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = ee => {
+           this.frostElement = ee
+         }, document.body.classList.add(gM)
+       }
+       frame() {
+         const ee = this.element;
+         if (!ee) return;
+         const Me = performance.now(),
+           {
+             reloadEndsAt: Pe,
+             reloadMs: Be,
+             frozenEndsAt: fe
+           } = this.store.self,
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L441` → after: `L1518-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1518-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1518-L1542) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L441)

```diff
-     }
+       dispose() {
+         for (const ee of this.timers.values()) window.clearTimeout(ee);
+         document.body.classList.remove(gM), this.element = null
+       }
+       flash(ee, Me) {
+         const Pe = this.element;
+         Pe && (Pe.classList.remove(ee), Pe.offsetWidth, Pe.classList.add(ee), window.clearTimeout(this.timers.get(ee)), this.timers.set(ee, window.setTimeout((() => {
+           Pe.classList.remove(ee)
+         }), Me)))
+       }
+     }
+     var KM = Pe(3133),
+       kM = Pe(105);
+     const iM = [22, 7, 22],
+       dM = [6, 8],
+       mM = .35,
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L443-L513` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1544-L1545) · [Before (L443-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L443-L513)

```diff
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(xx) {
-         this._func !== xx && (this._func = xx, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(xx) {
-         this._backFunc !== xx && (this._backFunc = xx, this._isStencilFuncDirty = !0)
-       }
-       get funcRef() {
- ... (55 more removed lines; see GitHub link above)
+       constructor(ee) {
+         this.store = ee, this.tier = (0, kM.isMobile)() ? uM : RM, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
```

#### 29. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L515-L516` → after: `L1547-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1547-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1547-L1559) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L515-L516)

```diff
-       set enabled(xx) {
-         this._enabled !== xx && (this._enabled = xx, this._isStencilTestDirty = !0)
+       onAfterRender(ee, Me) {
+         var Pe;
+         const Be = performance.now(),
+           fe = 0 === this.lastMs ? 0 : Math.min(Be - this.lastMs, 250) / 1e3;
+         this.lastMs = Be;
+         const Ee = this.perS();
+         if (Ee <= 0 || !ee.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + Ee * fe, Ee / 4);
+         const Ne = Math.floor(this.budget);
+         if (Ne < 1) return;
+         this.budget -= Ne, this.at[0] = Me[0], this.at[1] = Me[1] + 10, this.at[2] = Me[2];
+         const Qe = null !== (Pe = this.system) && void 0 !== Pe ? Pe : this.create(ee);
+         Qe.moveTo(this.at, iM), Qe.emit(Ne)
```

#### 30. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L518-L520` → after: `L1561-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1561-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1561-L1563) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L518-L520)

```diff
-       constructor() {
-         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, xx && this.reset()
+       dispose() {
+         var ee;
+         null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
```

#### 31. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L522-L523` → after: `L1565-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1565-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1565-L1567) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L522-L523)

```diff
-       reset() {
-         this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
+       perS() {
+         const ee = this.store.round.wire;
+         return "round" !== ee[0] ? 0 : "blizzard" === ee[5] || "suddenDeath" === ee[5] ? this.tier.heavy : this.tier.light
```

#### 32. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L525-L528` → after: `L1569-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1569-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1569-L1600) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L525-L528)

```diff
-       apply(xx) {
-         if (!xx) return;
-         const Hx = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
-         this.enabled = Hx ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Hx ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Hx ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Hx ? this.stencilMaterial. … [truncated]
+       create(ee) {
+         return this.system = ee.createParticles({
+           texture: "square_particle",
+           TK: Math.ceil(this.tier.heavy * dM[1]),
+           minLifeTime: dM[0] / OM,
+           maxLifeTime: dM[1] / OM,
+           minEmitPower: 2 * OM,
+           maxEmitPower: 2 * OM * 1.3,
+           minSize: .07,
+           maxSize: .15,
+           emitRate: 0,
+           gravity: [0, 0, 0],
+           dir1: [-.35, -1, -.35],
+           dir2: [mM, -1, mM],
+           colorGradients: [{
+             timeFraction: 0,
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L532-L566` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1604-L1605) · [Before (L532-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L532-L566)

```diff
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = ox.ALWAYS, this.opStencilFail = ox.KEEP, this.opDepthFail = ox.KEEP, this.opStencilDepthPass = ox.REPLACE, this.backFunc = ox.ALWAYS, this.backOpStencilFail = ox.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(xx) {
-         this.func = xx
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
-       set stencilBackFunc(xx) {
- ... (19 more removed lines; see GitHub link above)
+       constructor(ee) {
+         this.api = ee, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
```

#### 34. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L568-L569` → after: `L1607-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1607-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1607-L1623) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L568-L569)

```diff
-       get stencilOpDepthFail() {
-         return this.opDepthFail
+       add(ee, Me, Pe) {
+         const Be = document.createElement("div");
+         Be.className = Pe ? "FortsSplat Froze" : "FortsSplat", Be.hidden = !0;
+         for (let fe = 0; fe < 8; fe++) {
+           const ee = document.createElement("i");
+           ee.style.rotate = 45 * fe + "deg", Be.append(ee)
+         }
+         if (Pe) {
+           const ee = document.createElement("b");
+           ee.textContent = "FROZEN!", Be.append(ee)
+         }
+         this.root.append(Be), this.splats.push({
+           element: Be,
+           victimId: ee,
+           feet: Me,
+           until: performance.now() + (Pe ? 800 : 450)
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L571-L572` → after: `L1625-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1625-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1625-L1635) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L571-L572)

```diff
-       set stencilOpDepthFail(xx) {
-         this.opDepthFail = xx
+       frame(ee) {
+         if (0 === this.splats.length) return;
+         const Me = performance.now();
+         this.splats = this.splats.filter((Pe => {
+           var Be;
+           if (Me >= Pe.until) return Pe.element.remove(), !1;
+           const fe = null !== (Be = this.api.getPositionView(Pe.victimId)) && void 0 !== Be ? Be : Pe.feet;
+           this.target[0] = fe[0], this.target[1] = fe[1] + 1.1, this.target[2] = fe[2];
+           const Ee = ee.projectWorldPosToViewport(this.target);
+           return (0, BM.g)(Pe.element, !Ee), Ee && (0, BM.c)(Pe.element, Ee.x, Ee.y), !0
+         }))
```

#### 36. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L574-L575` → after: `L1637-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1637-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/294.js#L1637-L1704) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/294.js#L574-L575)

```diff
-       get stencilOpStencilDepthPass() {
-         return this.opStencilDepthPass
+       dispose() {
+         this.root.remove(), this.splats = []
+       }
+     }
+     const rM = function(ee, Me, Pe, Be) {
+       let {
+         localPlayerId: fe
+       } = Be;
+       const Ee = new be;
+       let Fe = null,
+         ge = null,
+         Ue = null;
+       const Ke = new ZM(Ee);
+       let ke = null,
+         ie = null;
+       return {
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295, 677];
+ export const ids = [295];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   42569: (xx, Hx, Ox) => {
+   42531: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L32` → after: `L42-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L42-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/295.js#L42-L785) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/295.js#L9-L32)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersRepository : rx.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersStore : rx.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.IncludesShadersStore : rx.IncludesShadersStoreWGSL
-       }
-     }
-     rx.ShadersRepository = "src/Shaders/", rx.ShadersStore = {}, rx.IncludesShadersStore = {}, rx.ShadersRepositoryWGSL = "src/ShadersWGSL/", rx.ShadersStoreWGSL = {}, rx.IncludesShadersStoreWGSL = {}
-   },
-   65476: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       postprocessVertexShader: () => cx
-     });
- ... (8 more removed lines; see GitHub link above)
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+       }
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
+       }
+       putRecording(ee) {
+         this.write(["recordings"], (Me => {
+           Me.objectStore("recordings").put(ee)
+ ... (728 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   42811: (xx, Hx, Ox) => {
+   42556: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L6-L12)

```diff
-       d: () => ix,
-       h: () => ox,
-       l: () => tx,
-       m: () => Xx,
-       p: () => Sx,
-       t: () => Jx,
-       w: () => Dx
+       e: () => Rg,
+       g: () => Hi
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L14-L15` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L9-L131) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L14-L15)

```diff
-     var rx = Ox(41066),
-       Kx = Ox(42819);
+     const Be = "0.9.4",
+       fe = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Be
+       };
+     var Ee = fe;
+     const Ne = "$early_access_features",
+       Qe = "$active_feature_flags",
+       Fe = "$feature_flag_details",
+       ge = "$feature_flag_errors",
+       Ue = "$feature_flag_evaluated_at",
+       Ke = "$feature_flag_request_id",
+       ke = "$minimal_flag_called_events",
+       ie = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L17-L45` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L133-L134) · [Before (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L17-L45)

```diff
-     function hx(xx, Hx, Ox, rx) {
-       switch (Hx) {
-         case 5120: {
-           let Hx = xx.getInt8(Ox);
-           return rx && (Hx = Math.max(Hx / 127, -1)), Hx
-         }
-         case 5121: {
-           let Hx = xx.getUint8(Ox);
-           return rx && (Hx /= 255), Hx
-         }
-         case 5122: {
-           let Hx = xx.getInt16(Ox, !0);
-           return rx && (Hx = Math.max(Hx / 32767, -1)), Hx
-         }
-         case 5123: {
-           let Hx = xx.getUint16(Ox, !0);
- ... (13 more removed lines; see GitHub link above)
+     function kP(ee, Me) {
+       return -1 !== ee.indexOf(Me)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L48-L76` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L143-L161) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L48-L76)

```diff
-     function cx(xx, Hx, Ox, rx, hx) {
-       switch (Hx) {
-         case 5120:
-           rx && (hx = Math.round(127 * hx)), xx.setInt8(Ox, hx);
-           break;
-         case 5121:
-           rx && (hx = Math.round(255 * hx)), xx.setUint8(Ox, hx);
-           break;
-         case 5122:
-           rx && (hx = Math.round(32767 * hx)), xx.setInt16(Ox, hx, !0);
-           break;
-         case 5123:
-           rx && (hx = Math.round(65535 * hx)), xx.setUint16(Ox, hx, !0);
-           break;
-         case 5131:
-           xx.setUint16(Ox, (0, Kx.l)(hx), !0);
- ... (13 more removed lines; see GitHub link above)
+     function mP(ee) {
+       var Me;
+       const Pe = [];
+       return null !== (Me = JSON.stringify(ee, (function(ee, Me) {
+         if ("bigint" == typeof Me) return Me.toString();
+         if ("function" != typeof Me && "symbol" != typeof Me) {
+           if (Me instanceof Error) return {
+             name: Me.name,
+             message: Me.message,
+             stack: Me.stack
+           };
+           if (Me && "object" == typeof Me) {
+             for (; Pe.length > 0 && Pe[Pe.length - 1] !== this;) Pe.pop();
+             if (Pe.includes(Me)) return "[Circular]";
+             Pe.push(Me)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L80-L94` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L191) · [Before (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L80-L94)

```diff
-       switch (xx) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${xx}'`)
-       }
+       return null === ee || "object" != typeof ee
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L97-L118` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L194-L195) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L97-L118)

```diff
-     function tx(xx, Hx, Ox, rx, Kx, tx, Sx, Dx) {
-       const ox = new Array(rx),
-         ix = new Array(rx);
-       if (xx instanceof Array) {
-         let Kx = Hx / 4;
-         const hx = Ox / 4;
-         for (let Hx = 0; Hx < tx; Hx += rx) {
-           for (let Hx = 0; Hx < rx; Hx++) ox[Hx] = ix[Hx] = xx[Kx + Hx];
-           Dx(ix, Hx);
-           for (let Hx = 0; Hx < rx; Hx++) ox[Hx] !== ix[Hx] && (xx[Kx + Hx] = ix[Hx]);
-           Kx += hx
-         }
-       } else {
-         const Xx = ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
-           Ix = Jx(Kx);
-         for (let xx = 0; xx < tx; xx += rx) {
- ... (6 more removed lines; see GitHub link above)
+     function GP(ee, Me) {
+       return {}.toString.call(ee) === `[object ${Me}]`
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L121-L139` → after: `L198-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L198-L207) · [Before (L121-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L121-L139)

```diff
-     function Sx(xx, Hx, Ox, Kx, hx, cx, Sx, Dx) {
-       const ox = Hx * Jx(Ox),
-         ix = Sx * Hx;
-       if (5126 !== Ox || hx !== ox) {
-         const rx = new Float32Array(ix);
-         return tx(xx, Kx, hx, Hx, Ox, ix, cx, ((xx, Ox) => {
-           for (let Kx = 0; Kx < Hx; Kx++) rx[Ox + Kx] = xx[Kx]
-         })), rx
-       }
-       if (!(xx instanceof Array || xx instanceof Float32Array) || 0 !== Kx || xx.length !== ix) {
-         if (xx instanceof Array) {
-           const Hx = Kx / 4;
-           return xx.slice(Hx, Hx + ix)
-         }
-         if (ArrayBuffer.isView(xx)) {
-           const Hx = xx.byteOffset + Kx;
- ... (3 more removed lines; see GitHub link above)
+     function VP(ee) {
+       switch ({}.toString.call(ee)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return LP(ee, Error)
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L144-L216` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L211-L212) · [Before (L144-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L144-L216)

```diff
-     function Dx(xx, Hx, Ox, Kx, hx, cx, Sx) {
-       const Dx = Jx(Ox),
-         ox = function(xx) {
-           switch (xx) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (57 more removed lines; see GitHub link above)
+     function yP(ee) {
+       return "u" > typeof Event && LP(ee, Event)
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L220-L224` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L216-L218) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L220-L224)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(xx)) {
-         for (let Kx = 0; Kx < Hx; Kx++)
-           if (xx[Ox + Kx] - rx > 65535) return !0;
+       try {
+         return ee instanceof Me
+       } catch (ee) {
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L230-L274` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L226-L231) · [Before (L230-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L230-L274)

```diff
-     function Xx(xx) {
-       const Hx = xx.buffer;
-       if (Hx instanceof ArrayBuffer) return xx;
-       const Ox = new ArrayBuffer(xx.byteLength);
-       return new Uint8Array(Ox).set(new Uint8Array(Hx, xx.byteOffset, xx.byteLength)), Ox
-     }
-   },
-   42602: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Yx,
-       g: () => zx,
-       j: () => Wx,
-       i: () => Qx,
-       l: () => mx
-     });
-     class rx {
- ... (29 more removed lines; see GitHub link above)
+     function TP(ee, Me, Pe, Be, fe, Ee, Ne) {
+       try {
+         var Qe = ee[Ee](Ne),
+           Fe = Qe.value
+       } catch (ee) {
+         return void Pe(ee)
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L277-L299` → after: `L235-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L235-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L235-L244) · [Before (L277-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L277-L299)

```diff
-     class Kx {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(xx) {
-         this._lines.length = 0;
-         for (const Hx of xx) {
-           if (!Hx || "\r" === Hx) continue;
-           if ("#" === Hx[0]) {
-             this._lines.push(Hx);
- ... (7 more removed lines; see GitHub link above)
+ 
+     function xP(ee) {
+       return function() {
+         var Me = this,
+           Pe = arguments;
+         return new Promise((function(Be, fe) {
+           var Ee = ee.apply(Me, Pe);
+ 
+           function Ne(ee) {
+             TP(Ee, Be, fe, Ne, Qe, "next", ee)
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L301-L309` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L246-L248) · [Before (L301-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L301-L309)

```diff
-           const Ox = xx.indexOf(";");
-           if (-1 === Ox) this._lines.push(xx);
-           else if (Ox === xx.length - 1) xx.length > 1 && this._lines.push(xx);
-           else {
-             const xx = Hx.split(";");
-             for (let Hx = 0; Hx < xx.length; Hx++) {
-               let Ox = xx[Hx];
-               Ox && (Ox = Ox.trim(), Ox && this._lines.push(Ox + (Hx !== xx.length - 1 ? ";" : "")))
-             }
+ 
+           function Qe(ee) {
+             TP(Ee, Be, fe, Ne, Qe, "throw", ee)
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L311` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L250-L251) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L311)

```diff
-         }
+           Ne(void 0)
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L314-L321` → after: `L254-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L254-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L254-L275) · [Before (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L314-L321)

```diff
-     class hx extends rx {
-       process(xx, Hx, Ox) {
-         for (let rx = 0; rx < this.children.length; rx++) {
-           const Kx = this.children[rx];
-           if (Kx.isValid(xx)) return Kx.process(xx, Hx, Ox)
-         }
-         return ""
-       }
+     const HP = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       qP = new Map,
+       zP = function(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!ee) return !1;
+         const Pe = function(ee, Me) {
+             let Pe = "";
+             for (let Be = 0; Me.length > Be; Be++) {
+               const ee = Me[Be];
+               Pe += ee.length + ":" + ee
+             }
+             return ee.length + ":" + ee + "|" + Me.length + ":" + Pe
+           }(ee, Me),
+           Be = qP.get(Pe);
+         if (void 0 !== Be) return Be;
+         const fe = ee.toLowerCase(),
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L323-L325` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L277-L279) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L323-L325)

```diff
-     class cx extends rx {
-       isValid(xx) {
-         return this.testExpression.isTrue(xx)
+     var cP = class {
+       constructor(ee) {
+         this._buckets = {}, this._onBucketRateLimited = ee._onBucketRateLimited, this._bucketSize = pP(ee.bucketSize, 0, 100, ee._logger), this._refillRate = pP(ee.refillRate, 0, this._bucketSize, ee._logger), this._refillInterval = pP(ee.refillInterval, 0, 864e5, ee._logger)
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L327-L330` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L281-L283) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L327-L330)

```diff
-     }
-     class Jx {
-       isTrue(xx) {
-         return !0
+       _applyRefill(ee, Me) {
+         const Pe = Math.floor((Me - ee.lastAccess) / this._refillInterval);
+         Pe > 0 && (ee.tokens = Math.min(ee.tokens + Pe * this._refillRate, this._bucketSize), ee.lastAccess = ee.lastAccess + Pe * this._refillInterval)
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L332-L375` → after: `L285-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L285-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L285-L296) · [Before (L332-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L332-L375)

```diff
-       static postfixToInfix(xx) {
-         const Hx = [];
-         for (const Ox of xx)
-           if (void 0 === Jx._OperatorPriority[Ox]) Hx.push(Ox);
-           else {
-             const xx = Hx[Hx.length - 1],
-               rx = Hx[Hx.length - 2];
-             Hx.length -= 2, Hx.push(`(${rx}${Ox}${xx})`)
-           } return Hx[Hx.length - 1]
-       }
-       static infixToPostfix(xx) {
-         const Hx = Jx._InfixToPostfixCache.get(xx);
-         if (Hx) return Hx.accessTime = Date.now(), Hx.result;
-         if (!xx.includes("&&") && !xx.includes("||") && !xx.includes(")") && !xx.includes("(")) return [xx];
-         const Ox = [];
-         let rx = -1;
- ... (28 more removed lines; see GitHub link above)
+       consumeRateLimit(ee) {
+         var Me;
+         const Pe = Date.now(),
+           Be = String(ee);
+         let fe = this._buckets[Be];
+         return fe ? this._applyRefill(fe, Pe) : (fe = {
+           tokens: this._bucketSize,
+           lastAccess: Pe
+         }, this._buckets[Be] = fe), 0 === fe.tokens || (fe.tokens--, 0 === fe.tokens && (null === (Me = this._onBucketRateLimited) || void 0 === Me || Me.call(this, ee)), 0 === fe.tokens)
+       }
+       stop() {
+         this._buckets = {}
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L377-L379` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L298-L484) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L377-L379)

```diff
-       static ClearCache() {
-         const xx = Array.from(Jx._InfixToPostfixCache.entries()).sort(((xx, Hx) => xx[1].accessTime - Hx[1].accessTime));
-         for (let Hx = 0; Hx < Jx.InfixToPostfixCacheCleanupSize; Hx++) Jx._InfixToPostfixCache.delete(xx[Hx][0])
+     };
+     const jP = "Mobile",
+       sP = "Android",
+       hP = "Tablet",
+       tP = "Android Tablet",
+       eB = "iPad",
+       MB = "Apple Watch",
+       PB = "Safari",
+       BB = "BlackBerry",
+       fB = "Samsung Internet",
+       EB = "Chrome",
+       NB = "Chrome iOS",
+       QB = "Internet Explorer",
+       FB = "Internet Explorer Mobile",
+       gB = "Opera",
+       UB = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L382-L391` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L488-L495) · [Before (L382-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L382-L391)

```diff
-     Jx.InfixToPostfixCacheLimitSize = 5e4, Jx.InfixToPostfixCacheCleanupSize = 25e3, Jx._InfixToPostfixCache = new Map, Jx._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, Jx._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class tx extends Jx {
-       constructor(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = xx, this.not = Hx
+ 
+     function ff(ee, Me) {
+       if (!Me) return ee;
+       let Pe = [];
+       try {
+         Pe = Object.keys(Me)
+       } catch (ee) {
+         Pe = []
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L393-L395` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L497-L509) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L393-L395)

```diff
-       isTrue(xx) {
-         let Hx = void 0 !== xx[this.define];
-         return this.not && (Hx = !Hx), Hx
+       for (const Be of Pe) {
+         let Pe;
+         try {
+           Pe = Me[Be]
+         } catch (ee) {
+           Pe = Pf
+         }
+         Object.defineProperty(ee, Be, {
+           value: Pe,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L398-L400` → after: `L513-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L513-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L513-L524) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L398-L400)

```diff
-     class Sx extends Jx {
-       isTrue(xx) {
-         return this.leftOperand.isTrue(xx) || this.rightOperand.isTrue(xx)
+     Date, Date;
+     const Ef = 3e5;
+     var Nf = class {
+       record(ee) {
+         if ("too-large" === ee.kind) return;
+         if ("retry-later" !== ee.kind) return void this.reset();
+         if (!ee.retryAfterMs) return;
+         const Me = this.isOpen(),
+           Pe = Date.now(),
+           Be = Math.min(ee.retryAfterMs, Ef);
+         if (!Me) return this._installedAt = Pe, void(this._until = Pe + Be);
+         this._until = Math.max(this._until, Math.min(Pe + Be, this._installedAt + Ef))
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L402-L405` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L526-L530) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L402-L405)

```diff
-     }
-     class Dx extends Jx {
-       isTrue(xx) {
-         return this.leftOperand.isTrue(xx) && this.rightOperand.isTrue(xx)
+       remainingMs() {
+         const ee = Date.now();
+         if (this._installedAt - 5e3 > ee) return this.reset(), 0;
+         const Me = Math.min(Ef, Math.max(0, this._until - ee));
+         return 0 === Me && this.reset(), Me
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L407-L410` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L532-L533) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L407-L410)

```diff
-     }
-     class ox extends Jx {
-       constructor(xx, Hx, Ox) {
-         super(), this.define = xx, this.operand = Hx, this.testValue = Ox
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L412-L413` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L535-L536) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L412-L413)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L415-L439` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L538-L539) · [Before (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L415-L439)

```diff
-       isTrue(xx) {
-         let Hx = !1;
-         const Ox = parseInt(void 0 != xx[this.define] ? xx[this.define] : this.define),
-           rx = parseInt(void 0 != xx[this.testValue] ? xx[this.testValue] : this.testValue);
-         if (isNaN(Ox) || isNaN(rx)) return !1;
-         switch (this.operand) {
-           case ">":
-             Hx = Ox > rx;
-             break;
-           case "<":
-             Hx = Ox < rx;
-             break;
-           case "<=":
-             Hx = Ox <= rx;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L441-L451` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L541-L542) · [Before (L441-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L441-L451)

```diff
-     }
-     var ix = Ox(42595),
-       Xx = Ox(42590);
-     const Ix = /defined\s*?\((.+?)\)/g,
-       jx = /defined\s*?\[(.+?)\]/g,
-       Nx = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       Ax = /__decl__/,
-       fx = /light\{X\}.(\w*)/g,
-       Tx = /\{X\}/g,
-       ax = [],
-       Px = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+     };
+     const Qf = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L453-L454` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L544-L546) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L453-L454)

```diff
-     function zx(xx) {
-       xx.processor && xx.processor.initializeShaders && xx.processor.initializeShaders(xx.processingContext)
+     function Ff(ee, Me) {
+       return "string" == typeof(Pe = ee) && Qf.test(Pe) ? ee : Me();
+       var Pe
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L457-L479` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L549-L559) · [Before (L457-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L457-L479)

```diff
-     function Wx(xx, Hx, Ox, rx) {
-       Hx.processor?.preProcessShaderCode && (xx = Hx.processor.preProcessShaderCode(xx, Hx.isFragment)), Qx(xx, Hx, (xx => {
-         Hx.processCodeAfterIncludes && (xx = Hx.processCodeAfterIncludes(Hx.isFragment ? "fragment" : "vertex", xx, Hx.defines));
-         const Kx = function(xx, Hx, Ox) {
-           let rx = function(xx, Hx) {
-             if (Hx.processor?.noPrecision) return xx;
-             const Ox = Hx.shouldUseHighPrecisionShader; - 1 === xx.indexOf("precision highp float") ? xx = Ox ? "precision highp float;\n" + xx : "precision mediump float;\n" + xx : Ox || (xx = xx.replace("precision highp float", "precision mediump float"));
-             return xx
-           }(xx, Hx);
-           if (!Hx.processor) return rx;
-           if (0 === Hx.processor.shaderLanguage && -1 !== rx.indexOf("#version 3") && (rx = rx.replace("#version 300 es", ""), !Hx.processor.parseGLES3)) return rx;
-           const Kx = Hx.defines,
-             hx = Mx(Hx, Ox);
-           Hx.processor.preProcessor && (rx = Hx.processor.preProcessor(rx, Kx, hx, Hx.isFragment, Hx.processingContext));
-           const cx = {};
-           rx = bx(rx, hx, Hx, cx), Hx.processor.postProcessor && (rx = Hx.processor.postProcessor(rx, Kx, Hx.isFragment, Hx.processingContext, Ox ? {
- ... (7 more removed lines; see GitHub link above)
+     function gf(ee, Me) {
+       const Pe = new Error(Me);
+       try {
+         Object.defineProperty(Pe, "name", {
+           value: ee,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (ee) {}
+       return Pe
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L482-L486` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L562-L563) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L482-L486)

```diff
-     function Yx(xx, Hx, Ox) {
-       return Ox.processor && Ox.processor.finalizeShaders ? Ox.processor.finalizeShaders(xx, Hx, Ox.processingContext) : {
-         vertexCode: xx,
-         fragmentCode: Hx
-       }
+     function Uf(ee) {
+       return ee ? ee.split("#")[0] : ee
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L490-L500` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L567-L571) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L490-L500)

```diff
-       const Hx = /defined\((.+)\)/.exec(xx);
-       if (Hx && Hx.length) return new tx(Hx[1].trim(), "!" === xx[0]);
-       const Ox = ["==", "!=", ">=", "<=", "<", ">"];
-       let rx = "",
-         Kx = 0;
-       for (rx of Ox)
-         if (Kx = xx.indexOf(rx), Kx > -1) break;
-       if (-1 === Kx) return new tx(xx);
-       const hx = xx.substring(0, Kx).trim(),
-         cx = xx.substring(Kx + rx.length).trim();
-       return new ox(hx, rx, cx)
+       try {
+         return ee()
+       } catch (ee) {
+         return
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L504-L522` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L575-L576) · [Before (L504-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L504-L522)

```diff
-       const Ox = new cx,
-         rx = xx.substring(0, Hx);
-       let Kx = xx.substring(Hx);
-       return Kx = Kx.substring(0, (Kx.indexOf("//") + 1 || Kx.length + 1) - 1).trim(), Ox.testExpression = "#ifdef" === rx ? new tx(Kx) : "#ifndef" === rx ? new tx(Kx, !0) : function(xx) {
-         xx = xx.replace(Ix, "defined[$1]");
-         const Hx = Jx.infixToPostfix(xx),
-           Ox = [];
-         for (const Kx of Hx)
-           if ("||" !== Kx && "&&" !== Kx) Ox.push(Kx);
-           else if (Ox.length >= 2) {
-           let xx = Ox[Ox.length - 1],
-             Hx = Ox[Ox.length - 2];
-           Ox.length -= 2;
-           const rx = "&&" == Kx ? new Dx : new Sx;
-           "string" === typeof xx && (xx = xx.replace(jx, "defined($1)")), "string" === typeof Hx && (Hx = Hx.replace(jx, "defined($1)")), rx.leftOperand = "string" === typeof Hx ? Fx(Hx) : Hx, rx.rightOperand = "string" === typeof xx ? Fx(xx) : xx, Ox.push(rx)
-         }
- ... (3 more removed lines; see GitHub link above)
+       const Pe = setTimeout(ee, Me);
+       return null != Pe && Pe.unref && (null == Pe || Pe.unref()), Pe
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L525-L538` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L579-L580) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L525-L538)

```diff
-     function dx(xx, Hx, Ox, Kx) {
-       let hx;
-       for (; Gx(xx, Ox, Kx);) {
-         hx = xx.currentLine;
-         const cx = hx.substring(0, 5).toLowerCase();
-         if ("#else" === cx) {
-           const Ox = new rx;
-           return Hx.children.push(Ox), void Gx(xx, Ox, Kx)
-         }
-         if ("#elif" === cx) {
-           const xx = ux(hx, 5);
-           Hx.children.push(xx), Ox = xx
-         }
-       }
+     function df(ee, Me, Pe) {
+       return mf.apply(this, arguments)
```

#### 34. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L541-L572` → after: `L583-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L583-L592) · [Before (L541-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L541-L572)

```diff
-     function Gx(xx, Hx, Ox) {
-       for (; xx.canRead;) {
-         xx.lineIndex++;
-         const Kx = xx.currentLine;
-         if (Kx.indexOf("#") >= 0) {
-           const rx = Px.exec(Kx);
-           if (rx && rx.length) {
-             switch (rx[0]) {
-               case "#ifdef": {
-                 const rx = new hx;
-                 Hx.children.push(rx);
-                 const cx = ux(Kx, 6);
-                 rx.children.push(cx), dx(xx, rx, cx, Ox);
-                 break
-               }
-               case "#else":
- ... (16 more removed lines; see GitHub link above)
+     function mf() {
+       return (mf = xP((function*(ee, Me, Pe) {
+         let Be;
+         try {
+           return yield Promise.race([ee, new Promise(((ee, fe) => {
+             Be = kf((() => {
+               try {
+                 null == Pe || Pe(), ee()
+               } catch (ee) {
+                 fe(ee)
```

#### 35. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L574-L581` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L594-L597) · [Before (L574-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L574-L581)

```diff
-             }
-             continue
-           }
-         }
-         const cx = new rx;
-         if (cx.line = Kx, Hx.children.push(cx), "#" === Kx[0] && "d" === Kx[1]) {
-           const xx = Kx.replace(";", "").split(" ");
-           cx.additionalDefineKey = xx[1], 3 === xx.length && (cx.additionalDefineValue = xx[2])
+             }), Me)
+           }))])
+         } finally {
+           clearTimeout(Be)
```

#### 36. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L583-L590` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L599) · [Before (L583-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L583-L590)

```diff
-       }
-       return !1
-     }
- 
-     function bx(xx, Hx, Ox, hx) {
-       const cx = new rx,
-         Jx = new Kx;
-       return Jx.lineIndex = -1, Jx.lines = xx.split("\n"), Gx(Jx, cx, hx), cx.process(Hx, Ox, hx)
+       }))).apply(this, arguments)
```

#### 37. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L593-L600` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L602-L607) · [Before (L593-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L593-L600)

```diff
-     function Mx(xx, Hx) {
-       const Ox = xx.defines,
-         rx = {};
-       for (const Kx of Ox) {
-         const xx = Kx.replace("#define", "").replace(";", "").trim().split(" ");
-         rx[xx[0]] = xx.length > 1 ? xx[1] : ""
-       }
-       return 0 === xx.processor?.shaderLanguage && (rx.GL_ES = "true"), rx.__VERSION__ = xx.version, rx[xx.platformName] = "true", (0, Xx.k)(rx, Hx?.isNDCHalfZRange, Hx?.hhx, Hx?.useExactSrgbConversions), rx
+     function Of(ee) {
+       return Of = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
+         return typeof ee
+       } : function(ee) {
+         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
+       }, Of(ee)
```

#### 38. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L604-L640` → after: `L611-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L611-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L611-L618) · [Before (L604-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L604-L640)

```diff
-       let rx;
-       for (ax.length = 0; null !== (rx = Nx.exec(xx));) ax.push(rx);
-       let Kx = [xx],
-         hx = !1;
-       for (const Jx of ax) {
-         let xx = Jx[1];
-         if (-1 !== xx.indexOf("__decl__") && (xx = xx.replace(Ax, ""), Hx.supportsUniformBuffers && (xx = xx.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), xx += "Declaration"), !Hx.includesShadersStore[xx]) {
-           const rx = Hx.shadersRepository + "ShadersInclude/" + xx + ".fx";
-           return void mx.loadFile(rx, (rx => {
-             Hx.includesShadersStore[xx] = rx, Qx(Kx.join(""), Hx, Ox)
-           }))
-         } {
-           let Ox = Hx.includesShadersStore[xx];
-           if (Jx[2]) {
-             const xx = Jx[3].split(",");
-             for (let Hx = 0; Hx < xx.length; Hx += 2) {
- ... (21 more removed lines; see GitHub link above)
+       return (Me = function(ee) {
+         var Me = function(ee) {
+           if ("object" != Of(ee) || !ee) return ee;
+           var Me = ee[Symbol.toPrimitive];
+           if (void 0 !== Me) {
+             var Pe = Me.call(ee, "string");
+             if ("object" != Of(Pe)) return Pe;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 39. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L642-L652` → after: `L620-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L620-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L620-L628) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L642-L652)

```diff
-           Kx = rx, hx = hx || Ox.indexOf("#include<") >= 0 || Ox.indexOf("#include <") >= 0
-         }
-       }
-       ax.length = 0;
-       const cx = Kx.join("");
-       hx ? Qx(cx.toString(), Hx, Ox) : Ox(cx)
-     }
-     const mx = {
-       loadFile: (xx, Hx, Ox, rx, Kx, hx) => {
-         throw (0, ix.k)("FileTools")
-       }
+           return String(ee)
+         }(ee);
+         return "symbol" == Of(Me) ? Me : Me + ""
+       }(Me)) in ee ? Object.defineProperty(ee, Me, {
+         value: Pe,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : ee[Me] = Pe, ee
```

#### 40. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L667-L680` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L632-L637) · [Before (L667-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L667-L680)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Hx ? Hx + "\n" : "") + xx
-     }
- 
-     function cx(xx, Hx, Ox, hx, cx, Jx, tx) {
-       const Sx = tx || Kx.loadFile;
-       if (!Sx) throw (0, rx.k)("FileTools");
-       return Sx(xx, Hx, Ox, hx, cx, Jx)
-     }
- 
-     function Jx(xx, Hx, Ox, rx) {
-       if (xx) return Hx ? xx.IS_NDC_HALF_ZRANGE = "" : delete xx.IS_NDC_HALF_ZRANGE, Ox ? xx.USE_REVERSE_DEPTHBUFFER = "" : delete xx.USE_REVERSE_DEPTHBUFFER, void(rx ? xx.USE_EXACT_SRGB_CONVERSIONS = "" : delete xx.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let xx = "";
-         return Hx && (xx += "#define IS_NDC_HALF_ZRANGE"), Ox && (xx && (xx += "\n"), xx += "#define USE_REVERSE_DEPTHBUFFER"), rx && (xx && (xx += "\n"), xx += "#define USE_EXACT_SRGB_CONVERSIONS"), xx
+       var Pe = Object.keys(ee);
+       if (Object.getOwnPropertySymbols) {
+         var Be = Object.getOwnPropertySymbols(ee);
+         Me && (Be = Be.filter((function(Me) {
+           return Object.getOwnPropertyDescriptor(ee, Me).enumerable
+         }))), Pe.push.apply(Pe, Be)
```

#### 41. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L740` → after: `L643-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L643-L651) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !rx[xx]) return rx[xx] = !0, `${xx} needs to be imported before as it contains a side-effect required by your code.`
+       for (var Me = 1; arguments.length > Me; Me++) {
+         var Pe = null != arguments[Me] ? arguments[Me] : {};
+         Me % 2 ? uf(Object(Pe), !0).forEach((function(Me) {
+           Rf(ee, Me, Pe[Me])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : uf(Object(Pe)).forEach((function(Me) {
+           Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
+         }))
+       }
+       return ee
```

#### 42. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L742-L744` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L653) · [Before (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L742-L744)

```diff
-     const hx = {};
-     let cx = !1,
-       Jx = 0;
+     let Sf, rf, If, Df;
```

#### 43. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L746-L751` → after: `L655-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L655-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L655-L681) · [Before (L746-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L746-L751)

```diff
-     function tx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const rx = function() {
-         if ((Ox || cx) && 0 === Jx) {
-           const Ox = `${xx}.${Hx}`;
-           hx[Ox] || (hx[Ox] = !0, console.warn(`[Babylon.js] ${Ox}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+     function bf(ee) {
+       var Me;
+       const Pe = globalThis._posthogChunkIds,
+         Be = globalThis._debugIds;
+       if (!Pe && !Be) return;
+       const fe = Pe ? Object.keys(Pe) : [],
+         Ee = Be ? Object.keys(Be) : [];
+       if (Df && vf(Pe, fe, rf) && vf(Be, Ee, If)) return Df;
+       rf = Pe ? Zf({}, Pe) : void 0, If = Be ? Zf({}, Be) : void 0, Df = {}, null !== (Me = Sf) && void 0 !== Me || (Sf = {});
+       const Ne = (Me, Pe) => {
+         for (const fe of Me) {
+           const Me = Pe[fe];
+           if (!Me) continue;
+           const Ee = null == Sf ? void 0 : Sf[fe];
+           if (Ee) {
+             Df[Ee] = Me;
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L754` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L684) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L754)

```diff
-       return rx.__isSideEffectStub = !0, rx
+       return Be && Ne(Ee, Be), Pe && Ne(fe, Pe), Df
```

#### 45. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L757-L758` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L687-L688) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L757-L758)

```diff
-     function Sx(xx) {
-       return !!xx && !xx.__isSideEffectStub
+     function vf(ee, Me, Pe) {
+       return ee && Pe ? Me.length === Object.keys(Pe).length && Me.every((Me => ee[Me] === Pe[Me])) : ee === Pe
```

#### 46. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L760-L853` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L690) · [Before (L760-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L760-L853)

```diff
- 
-     function Dx(xx, Hx) {
-       return {
-         get() {},
-         set(xx) {
-           Object.defineProperty(this, Hx, {
-             value: xx,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
-           })
-         },
-         configurable: !0,
-         enumerable: !0
-       }
-     }
- ... (78 more removed lines; see GitHub link above)
+     var nf = class {
```

#### 47. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L855` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L692-L693) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L855)

```diff
-         super(xx, Jx.h.LoadFileError), this.name = "LoadFileError", Jx.e._setPrototypeOf(this, Nx.prototype), Hx instanceof rx.c ? this.request = Hx : this.file = Hx
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = ee, this.stackParser = Me, this.modifiers = Pe
```

#### 48. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L857-L860` → after: `L695-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L695-L707) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L857-L860)

```diff
-     }
-     class Ax extends Jx.j {
-       constructor(xx, Hx) {
-         super(xx, Jx.h.RequestFileError), this.request = Hx, this.name = "RequestFileError", Jx.e._setPrototypeOf(this, Ax.prototype)
+       buildFromUnknown(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Pe = Me && Me.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           Be = this.buildCoercingContext(Pe, Me, 0).apply(ee),
+           fe = this.buildParsingContext(Me),
+           Ee = this.parseStacktrace(Be, fe);
+         return {
+           $exception_list: this.convertToExceptionList(Ee, Pe),
+           $exception_level: "error"
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L862-L865` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L709-L714) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L862-L865)

```diff
-     }
-     class fx extends Jx.j {
-       constructor(xx, Hx) {
-         super(xx, Jx.h.ReadFileError), this.file = Hx, this.name = "ReadFileError", Jx.e._setPrototypeOf(this, fx.prototype)
+       modifyFrames(ee) {
+         var Me = this;
+         return xP((function*() {
+           for (const Pe of ee) Pe.stacktrace && Pe.stacktrace.frames && ZP(Pe.stacktrace.frames) && (Pe.stacktrace.frames = yield Me.applyModifiers(Pe.stacktrace.frames));
+           return ee
+         }))()
```

#### 50. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L867-L949` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L716-L722) · [Before (L867-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L867-L949)

```diff
-     }
-     const Tx = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (Ox, rx, Kx) => 0 !== rx.status || Kx >= xx || -1 !== Ox.indexOf("file:") ? -1 : Math.pow(2, Kx) * Hx
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: xx => xx,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: xx => xx,
-         CleanUrl: xx => xx = xx.replace(/#/gm, "%23")
-       },
- ... (67 more removed lines; see GitHub link above)
+       coerceFallback(ee) {
+         var Me;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (Me = ee.syntheticException) || void 0 === Me ? void 0 : Me.stack,
+           synthetic: !0
```

#### 51. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L951` → after: `L724-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L724-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L724-L753) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L951)

```diff
-         ax(hx, jx);
+       }
+       parseStacktrace(ee, Me) {
+         var Pe;
+         let Be, fe;
+         if (null != ee.cause && (Be = this.parseStacktrace(ee.cause, Me)), "" != ee.stack && null != ee.stack) try {
+           fe = this.applyChunkIds(this.stackParser(ee.stack, ee.synthetic ? Me.skipFirstLines : 0), Me.chunkIdMap)
+         } catch (ee) {}
+         return Zf(Zf({}, ee), {}, {
+           cause: Be,
+           stack: fe,
+           errors: null === (Pe = ee.errors) || void 0 === Pe ? void 0 : Pe.map((ee => this.parseStacktrace(ee, Me)))
+         })
+       }
+       applyChunkIds(ee, Me) {
+         return ee.map((ee => (ee.filename && Me && (ee.chunk_id = Me[ee.filename]), ee)))
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L953-L995` → after: `L755-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L755-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L755-L783) · [Before (L953-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L953-L995)

```diff
-           Ax = () => {
-             for (const xx of Nx) xx.target.removeEventListener(xx.name, xx.handler);
-             Nx.length = 0
-           };
-         Nx.push({
-           target: jx,
-           name: "load",
-           handler: () => {
-             Ax(), Hx(jx), ix && jx.src && URL.revokeObjectURL(jx.src)
-           }
-         }), Nx.push({
-           target: jx,
-           name: "error",
-           handler: xx => {
-             Ax(), Xx(xx), ix && jx.src && URL.revokeObjectURL(jx.src)
-           }
- ... (27 more removed lines; see GitHub link above)
+           Be = (ee, fe, Ee) => {
+             var Ne;
+             const Qe = Pe.length,
+               Fe = void 0 === fe ? Zf(Zf({
+                 type: "string" == typeof Me.type && Me.type.length > 0 ? Me.type : "generic"
+               }, "boolean" == typeof Me.handled ? {
+                 handled: Me.handled
+               } : void 0 === Me.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof Me.synthetic ? Me.synthetic : ee.synthetic,
+                 exception_id: Qe
+               }) : {
+                 type: "chained",
+                 source: Ee,
+                 synthetic: ee.synthetic,
+ ... (13 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L997-L1003` → after: `L785-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L785-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L785-L824) · [Before (L997-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L997-L1003)

```diff
-         if (!fx && !zx && Kx && Kx.enableTexturesOffline) Kx.open(Fx, Wx);
-         else {
-           if (-1 !== hx.indexOf("file:")) {
-             const xx = decodeURIComponent(hx.substring(5).toLowerCase());
-             if (cx.FilesToLoad[xx] && "undefined" !== typeof URL) {
-               try {
-                 let Hx;
+         return Be(ee), Pe
+       }
+       buildParsingContext(ee) {
+         var Me;
+         return {
+           chunkIdMap: bf(this.stackParser),
+           skipFirstLines: null !== (Me = ee.skipFirstLines) && void 0 !== Me ? Me : 1
+         }
+       }
+       getAggregateErrors(ee) {
+         try {
+           if (VP(ee)) {
+             let Pe = Object.getPrototypeOf(ee);
+             for (let Be = 0; Pe && 100 > Be; Be++) {
+               var Me;
+               const Be = null === (Me = Object.getOwnPropertyDescriptor(Pe, "constructor")) || void 0 === Me ? void 0 : Me.value;
+ ... (24 more added lines; see GitHub link above)
```
