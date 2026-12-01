# Changed — Bundle Modifications Report (Part 056 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `56 / 134` (**305** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 055](part-055.md) · [Part 057 →](part-057.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 50. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L714-L781` → after: `L1672-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1672-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/295.js#L1672-L1704) · [Before (L714-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/295.js#L714-L781)

```diff
-         me = (ee, Me, Pe) => Pe + (ee.length > 0 ? 1 : "domSegments" === Me.list ? Ne : 0);
-       for (const fe of Me) {
-         const ee = (0, Be.g)(JSON.stringify(fe.value));
-         let Me = de(ke.request, fe.list);
-         ke.items.length > 0 && (ie + me(Me, fe, ee) > Pe || Me.length >= Ee) && (Ke.push(ke), ke = {
-           request: ge(),
-           items: []
-         }, ie = Ue, Me = de(ke.request, fe.list)), ie += me(Me, fe, ee), "domSegments" === fe.list && (ke.request.manifest.domSegments = Me), Me.push(fe.value), ke.items.push(fe)
-       }
-       return Ke.push(ke), Ke
-     }
- 
-     function Fe(ee) {
-       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
-       return Qe(ee, function(ee) {
-         var Me;
- ... (52 more removed lines; see GitHub link above)
+         onReceivedMessageFromServer: (rr, Lr) => {
+           switch (rr) {
+             case "fortsRound":
+               Kr.receiveRound(Lr);
+               break;
+             case "fortsSelf":
+               Kr.receiveSelf(Lr);
+               break;
+             case "fortsToast":
+               Kr.receiveToast(Lr);
+               break;
+             case "fortsHit": {
+               var tr, pr;
+               const rr = Lr;
+               null === (tr = kr) || void 0 === tr || tr.hit(rr), null === (pr = Rr) || void 0 === pr || pr.add(rr[4], [rr[5], rr[6], rr[7]], rr[1]);
+               break
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   42556: (ee, Me, Pe) => {
+   42307: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L6-L7)

```diff
-       e: () => Rg,
-       g: () => Hi
+       b: () => Sr
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L8-L9) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L9-L131)

```diff
-     const Be = "0.9.4",
-       fe = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Be
-       };
-     var Ee = fe;
-     const Ne = "$early_access_features",
-       Qe = "$active_feature_flags",
-       Fe = "$feature_flag_details",
-       ge = "$feature_flag_errors",
-       Ue = "$feature_flag_evaluated_at",
-       Ke = "$feature_flag_request_id",
-       ke = "$minimal_flag_called_events",
-       ie = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var pr = tr(5893);
+     const sr = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L11-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L133-L134)

```diff
-     function kP(ee, Me) {
-       return -1 !== ee.indexOf(Me)
+     function Kr(rr) {
+       return new Promise(((Lr, tr) => {
+         rr.onsuccess = () => {
+           Lr(rr.result)
+         }, rr.onerror = () => {
+           tr(rr.error)
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L22-L29) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L144-L159)

```diff
-       var Me;
-       const Pe = [];
-       return null !== (Me = JSON.stringify(ee, (function(ee, Me) {
-         if ("bigint" == typeof Me) return Me.toString();
-         if ("function" != typeof Me && "symbol" != typeof Me) {
-           if (Me instanceof Error) return {
-             name: Me.name,
-             message: Me.message,
-             stack: Me.stack
-           };
-           if (Me && "object" == typeof Me) {
-             for (; Pe.length > 0 && Pe[Pe.length - 1] !== this;) Pe.pop();
-             if (Pe.includes(Me)) return "[Circular]";
-             Pe.push(Me)
-           }
-           return Me
+       return new Promise(((Lr, tr) => {
+         rr.oncomplete = () => {
+           Lr()
+         }, rr.onerror = () => {
+           tr(rr.error)
+         }, rr.onabort = () => {
+           var Lr;
+           tr(null !== (Lr = rr.error) && void 0 !== Lr ? Lr : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L31) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L161)

```diff
-       }))) && void 0 !== Me ? Me : "null"
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L35) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L191)

```diff
-       return null === ee || "object" != typeof ee
+       return IDBKeyRange.bound([rr], [rr, []])
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L39) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L195)

```diff
-       return {}.toString.call(ee) === `[object ${Me}]`
+       return IDBKeyRange.bound([rr, Lr], [rr, Lr, []])
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L41-L43) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L197-L207)

```diff
- 
-     function VP(ee) {
-       switch ({}.toString.call(ee)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return LP(ee, Error)
+     class Sr {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L45-L46) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L209-L219)

```diff
-     }
- 
-     function yP(ee) {
-       return "u" > typeof Event && LP(ee, Event)
-     }
- 
-     function LP(ee, Me) {
-       try {
-         return ee instanceof Me
-       } catch (ee) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L48-L53) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L221-L231)

```diff
-     }
-     const CP = [!0, "true", 1, "1", "yes"],
-       WP = ee => kP(CP, ee),
-       YP = [!1, "false", 0, "0", "no"];
- 
-     function TP(ee, Me, Pe, Be, fe, Ee, Ne) {
-       try {
-         var Qe = ee[Ee](Ne),
-           Fe = Qe.value
-       } catch (ee) {
-         return void Pe(ee)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L55-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L55-L83) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L233-L248)

```diff
-       Qe.done ? Me(Fe) : Promise.resolve(Fe).then(Be, fe)
-     }
- 
-     function xP(ee) {
-       return function() {
-         var Me = this,
-           Pe = arguments;
-         return new Promise((function(Be, fe) {
-           var Ee = ee.apply(Me, Pe);
- 
-           function Ne(ee) {
-             TP(Ee, Be, fe, Ne, Qe, "next", ee)
-           }
- 
-           function Qe(ee) {
-             TP(Ee, Be, fe, Ne, Qe, "throw", ee)
+       putRecording(rr) {
+         this.write(["recordings"], (Lr => {
+           Lr.objectStore("recordings").put(rr)
+         }))
+       }
+       putVideoSequence(rr, Lr, tr) {
+         this.write(["recordings", "videoSequences"], (pr => {
+           pr.objectStore("recordings").put(rr), pr.objectStore("videoSequences").put({
+             recordingId: rr.recordingId,
+             segmentId: Lr,
+             sequence: tr
+           })
+         }))
+       }
+       appendVideo(rr, Lr) {
+         this.write(["videoHeaders", "videoChunks"], (tr => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L253-L279` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L87-L90) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L253-L279)

```diff
-     }
-     const HP = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       qP = new Map,
-       zP = function(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!ee) return !1;
-         const Pe = function(ee, Me) {
-             let Pe = "";
-             for (let Be = 0; Me.length > Be; Be++) {
-               const ee = Me[Be];
-               Pe += ee.length + ":" + ee
-             }
-             return ee.length + ":" + ee + "|" + Me.length + ":" + Pe
-           }(ee, Me),
-           Be = qP.get(Pe);
-         if (void 0 !== Be) return Be;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(rr, Lr) {
+         this.write(["videoChunks"], (tr => {
+           tr.objectStore("videoChunks").delete(kr(rr, Lr))
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L281-L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L92-L95) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L281-L283)

```diff
-       _applyRefill(ee, Me) {
-         const Pe = Math.floor((Me - ee.lastAccess) / this._refillInterval);
-         Pe > 0 && (ee.tokens = Math.min(ee.tokens + Pe * this._refillRate, this._bucketSize), ee.lastAccess = ee.lastAccess + Pe * this._refillInterval)
+       removeVideo(rr, Lr) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (tr => {
+           tr.objectStore("videoHeaders").delete([rr, Lr]), tr.objectStore("videoChunks").delete(kr(rr, Lr)), tr.objectStore("videoSequences").delete([rr, Lr]), tr.objectStore("videoProgress").delete([rr, Lr])
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L285-L293` → after: `L97-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L97-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L97-L134) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L285-L293)

```diff
-       consumeRateLimit(ee) {
-         var Me;
-         const Pe = Date.now(),
-           Be = String(ee);
-         let fe = this._buckets[Be];
-         return fe ? this._applyRefill(fe, Pe) : (fe = {
-           tokens: this._bucketSize,
-           lastAccess: Pe
-         }, this._buckets[Be] = fe), 0 === fe.tokens || (fe.tokens--, 0 === fe.tokens && (null === (Me = this._onBucketRateLimited) || void 0 === Me || Me.call(this, ee)), 0 === fe.tokens)
+       putTelemetry(rr) {
+         this.write(["telemetry"], (Lr => {
+           Lr.objectStore("telemetry").put(rr)
+         }))
+       }
+       removeTelemetry(rr, Lr) {
+         this.write(["telemetry"], (tr => {
+           tr.objectStore("telemetry").delete([rr, Lr])
+         }))
+       }
+       putDom(rr) {
+         this.write(["dom"], (Lr => {
+           Lr.objectStore("dom").put(rr)
+         }))
+       }
+       queueDom(rr, Lr, tr) {
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L295-L296` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L136-L138) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       async listRecordings() {
+         const rr = await this.open();
+         return await Kr(rr.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L298-L404` → after: `L140-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L140-L158) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L298-L404)

```diff
-     };
-     const jP = "Mobile",
-       sP = "Android",
-       hP = "Tablet",
-       tP = "Android Tablet",
-       eB = "iPad",
-       MB = "Apple Watch",
-       PB = "Safari",
-       BB = "BlackBerry",
-       fB = "Samsung Internet",
-       EB = "Chrome",
-       NB = "Chrome iOS",
-       QB = "Internet Explorer",
-       FB = "Internet Explorer Mobile",
-       gB = "Opera",
-       UB = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(rr) {
+         const Lr = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
+           tr = br(rr.recordingId),
+           pr = rr => Kr(Lr.objectStore(rr).getAll(tr)),
+           [sr, Cr, kr, Sr, Rr, Nr, yr] = await Promise.all([pr("videoHeaders"), pr("videoChunks"), pr("videoSequences"), pr("videoProgress"), pr("telemetry"), pr("dom"), pr("domTail")]);
+         return {
+           recording: rr,
+           telemetry: Rr,
+           dom: Nr,
+           domTails: yr,
+           video: sr.map((rr => {
+             var Lr, tr, pr;
+             return {
+               header: rr,
+               sequence: null !== (Lr = null === (tr = kr.find((Lr => Lr.segmentId === rr.segmentId))) || void 0 === tr ? void 0 : tr.sequence) && void 0 !== Lr ? Lr : null,
+               progress: null !== (pr = Sr.find((Lr => Lr.segmentId === rr.segmentId))) && void 0 !== pr ? pr : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L406-L419` → after: `L160-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L160-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L160-L190) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L406-L419)

```diff
-         return null
-       },
-       cB = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ee => [mB, ee && ee[1] || ""]],
-         [new RegExp(iB, "i"), [iB, ""]],
-         [new RegExp(dB, "i"), [dB, ""]],
-         [xB, [BB, ""]],
-         [new RegExp(uB, "i"), (ee, Me) => {
-           if (/Phone/.test(Me) || /WPDesktop/.test(Me)) return [ZB, ""];
-           if (new RegExp(jP).test(Me) && !/IEMobile\b/.test(Me)) return ["Windows Mobile", ""];
-           const Pe = /Windows NT ([0-9.]+)/i.exec(Me);
-           if (Pe && Pe[1]) {
-             let ee = HB[Pe[1]] || "";
-             return /arm/i.test(Me) && (ee = "RT"), [uB, ee]
+       }
+       async deleteRecording(rr) {
+         const Lr = (await this.open()).transaction([...sr], "readwrite");
+         Lr.objectStore("recordings").delete(rr);
+         for (const tr of sr.slice(1)) Lr.objectStore(tr).delete(br(rr));
+         await Cr(Lr)
+       }
+       async forgetSent(rr, Lr) {
+         const tr = (await this.open()).transaction([...sr], "readwrite"),
+           {
+             recordingId: pr
+           } = rr;
+         tr.objectStore("recordings").put(rr);
+         for (const sr of Lr.videoSegmentIds) tr.objectStore("videoHeaders").delete([pr, sr]), tr.objectStore("videoChunks").delete(kr(pr, sr)), tr.objectStore("videoSequences").delete([pr, sr]), tr.objectStore("videoProgress").delete([pr, sr]);
+         for (const sr of Lr.telemetrySequences) tr.objectStore("telemetry").delete([pr, sr]);
+         for (const sr of Lr.domSequences) tr.objectStore("dom").delete([pr, sr]);
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L421-L483` → after: `L192-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L192-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L192-L210) · [Before (L421-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L421-L483)

```diff
-           return [uB, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ee => ee && ee[3] ? ["iOS", [ee[3], ee[4], ee[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ee => {
-           let Me = "";
-           return ee && ee.length >= 3 && (Me = DP(ee[2]) ? ee[3] : ee[2]), ["watchOS", Me]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ee => ee && ee[2] ? [sP, [ee[2], ee[3], ee[4] || "0"].join(".")] : [sP, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ee => {
-           const Me = ["Mac OS X", ""];
-           return ee && ee[1] && (Me[1] = [ee[1], ee[2], ee[3] || "0"].join(".")), Me
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(pr, (rr => {
+           this.fail(rr)
+         })) : pr(this.db)
+       }
+       fail(rr) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", rr), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const rr = rr => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", rr)
+         };
+         try {
+           const Lr = this.db.transaction(["domTail"], "readwrite");
+           for (const rr of this.tailRecordings) Lr.objectStore("domTail").delete(br(rr));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L486` → after: `L213-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L213-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L213-L248) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L486)

```diff
-       return Me
+       open() {
+         return this.opening ??= new Promise(((rr, Lr) => {
+           const tr = indexedDB.open(pr.l, 4);
+           tr.onupgradeneeded = rr => {
+             const Lr = tr.result;
+             rr.oldVersion < 1 && (Lr.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), Lr.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), Lr.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), Lr.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), Lr.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), rr.oldVersion < 2 && Lr.createObjectStore("videoProgress", {
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L490-L495` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L261-L268) · [Before (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L490-L495)

```diff
-       if (!Me) return ee;
-       let Pe = [];
-       try {
-         Pe = Object.keys(Me)
-       } catch (ee) {
-         Pe = []
+       return new Blob([sr.encode(`${JSON.stringify(rr)}\n`), Lr], {
+         type: "text/plain"
+       })
+     }
+     class Cr {
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = rr, this.relay = Lr, this.nowMs = tr, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L497` → after: `L270-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L270-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L270-L284) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L497)

```diff
-       for (const Be of Pe) {
+       async send(rr, Lr, tr, sr, Cr) {
+         if (this.goesDirect(Lr, tr)) return null;
+         const br = Kr({
+             token: this.token,
+             contentType: tr,
+             target: rr
+           }, Lr),
+           kr = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: br,
+             signal: sr
+           };
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L500` → after: `L287-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L287-L289) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L500)

```diff
-           Pe = Me[Be]
+           const rr = Lr.byteLength <= pr.e ? await pr.h.fetch(this.relay.url, kr, br.size, tr) : await fetch(this.relay.url, kr);
+           if (!rr.ok) throw new Error(`HTTP ${rr.status}`);
+           if (Sr = await rr.json(), "refused" !== Sr.outcome && ("forwarded" !== Sr.outcome || !Number.isInteger(Sr.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Sr)}`)
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L502` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L291-L292) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L502)

```diff
-           Pe = Pf
+           if (!0 === (null === Cr || void 0 === Cr ? void 0 : Cr.aborted)) throw Rr;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Rr), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L504-L533` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L294) · [Before (L504-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L504-L533)

```diff
-         Object.defineProperty(ee, Be, {
-           value: Pe,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return ee
-     }
-     Date, Date;
-     const Ef = 3e5;
-     var Nf = class {
-       record(ee) {
-         if ("too-large" === ee.kind) return;
-         if ("retry-later" !== ee.kind) return void this.reset();
-         if (!ee.retryAfterMs) return;
- ... (14 more removed lines; see GitHub link above)
+         return "refused" === Sr.outcome ? (console.info(`Session replay's part joiner refused to relay (${Sr.reason}); uploading straight to storage.`), this.refused = !0, null) : Sr.status
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L535-L536` → after: `L296-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L296-L303) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(rr, Lr, tr, pr) {
+         if (this.goesDirect(Lr, tr)) return null;
+         const sr = Kr({
+           token: this.token,
+           contentType: tr,
+           target: rr
+         }, Lr);
+         return pr.sendUploadBeacon(this.relay.url, sr, sr.size)
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L538-L539` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L305-L306) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(rr, Lr) {
+         return this.refused || this.nowMs() < this.skipUntilMs || rr.byteLength > this.relay.maxBytes || "video/mp4" === Lr
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L563` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L311) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L563)

```diff
-       return ee ? ee.split("#")[0] : ee
+       return void 0 === (null === rr || void 0 === rr ? void 0 : rr.relay) ? null : new Cr(rr.token, rr.relay)
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L565-L570` → after: `L313-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L313-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L313-L319) · [Before (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L565-L570)

```diff
- 
-     function Kf(ee) {
-       try {
-         return ee()
-       } catch (ee) {
-         return
+     class kr {
+       constructor() {
+         this.relays = new Map
+       }
+       for (rr) {
+         let Lr = this.relays.get(rr.recordingId);
+         return void 0 === Lr && (Lr = br(rr.partJoiner), this.relays.set(rr.recordingId, Lr)), Lr
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L573-L600` → after: `L322-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L322-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L322-L332) · [Before (L573-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L573-L600)

```diff
- 
-     function kf(ee, Me) {
-       const Pe = setTimeout(ee, Me);
-       return null != Pe && Pe.unref && (null == Pe || Pe.unref()), Pe
-     }
- 
-     function df(ee, Me, Pe) {
-       return mf.apply(this, arguments)
-     }
- 
-     function mf() {
-       return (mf = xP((function*(ee, Me, Pe) {
-         let Be;
-         try {
-           return yield Promise.race([ee, new Promise(((ee, fe) => {
-             Be = kf((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   42297: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => Br,
+       d: () => qr,
+       f: () => kr
+     });
+     var pr = tr(42271),
+       sr = tr(1344),
+       Kr = tr(42290);
+     const Cr = 1024;
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L603-L607` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L335) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L603-L607)

```diff
-       return Of = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
-         return typeof ee
-       } : function(ee) {
-         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
-       }, Of(ee)
+       return 6e4 + Math.ceil(rr / 16384 * 1e3)
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L611-L637` → after: `L339-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L339-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L339-L346) · [Before (L611-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L611-L637)

```diff
-       return (Me = function(ee) {
-         var Me = function(ee) {
-           if ("object" != Of(ee) || !ee) return ee;
-           var Me = ee[Symbol.toPrimitive];
-           if (void 0 !== Me) {
-             var Pe = Me.call(ee, "string");
-             if ("object" != Of(Pe)) return Pe;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(ee)
-         }(ee);
-         return "symbol" == Of(Me) ? Me : Me + ""
-       }(Me)) in ee ? Object.defineProperty(ee, Me, {
-         value: Pe,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const sr = new FormData;
+       let Kr = Lr.byteLength + Cr;
+       for (const [Cr, br] of Object.entries(rr.fields)) sr.append(Cr, br), Kr += (0, pr.k)(Cr) + (0, pr.k)(br);
+       return sr.append("file", new Blob([Lr], {
+         type: tr
+       })), {
+         form: sr,
+         byteLength: Kr
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L642-L651` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L350-L351) · [Before (L642-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L642-L651)

```diff
-     function Zf(ee) {
-       for (var Me = 1; arguments.length > Me; Me++) {
-         var Pe = null != arguments[Me] ? arguments[Me] : {};
-         Me % 2 ? uf(Object(Pe), !0).forEach((function(Me) {
-           Rf(ee, Me, Pe[Me])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : uf(Object(Pe)).forEach((function(Me) {
-           Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
-         }))
-       }
-       return ee
+     function Sr(rr, Lr, tr) {
+       return new Kr.b(`Segment ${rr} failed with ${Lr}${null===tr?"":` (${tr})`}`, Lr, tr)
```

#### 34. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L656-L684` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L355) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L656-L684)

```diff
-       var Me;
-       const Pe = globalThis._posthogChunkIds,
-         Be = globalThis._debugIds;
-       if (!Pe && !Be) return;
-       const fe = Pe ? Object.keys(Pe) : [],
-         Ee = Be ? Object.keys(Be) : [];
-       if (Df && vf(Pe, fe, rf) && vf(Be, Ee, If)) return Df;
-       rf = Pe ? Zf({}, Pe) : void 0, If = Be ? Zf({}, Be) : void 0, Df = {}, null !== (Me = Sf) && void 0 !== Me || (Sf = {});
-       const Ne = (Me, Pe) => {
-         for (const fe of Me) {
-           const Me = Pe[fe];
-           if (!Me) continue;
-           const Ee = null == Sf ? void 0 : Sf[fe];
-           if (Ee) {
-             Df[Ee] = Me;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (rr < 200 || rr > 299) throw Sr("POST", rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L687-L688` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L358-L359) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L687-L688)

```diff
-     function vf(ee, Me, Pe) {
-       return ee && Pe ? Me.length === Object.keys(Pe).length && Me.every((Me => ee[Me] === Pe[Me])) : ee === Pe
+     function Nr(rr, Lr) {
+       if ((rr < 200 || rr > 299) && (!Lr || 412 !== rr)) throw Sr("PUT", rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L690-L693` → after: `L361-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L361-L368) · [Before (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L690-L693)

```diff
-     var nf = class {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = ee, this.stackParser = Me, this.modifiers = Pe
+     async function yr(rr) {
+       var Lr, tr;
+       if (rr.ok) return null;
+       let pr;
+       try {
+         pr = await rr.text()
+       } catch (sr) {
+         return console.warn("Session replay couldn't read storage's error answer", sr), null
```

#### 37. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L695` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L370-L374) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L695)

```diff
-       buildFromUnknown(ee) {
+       return null !== (Lr = null === (tr = /<Code>([^<]+)<\/Code>/.exec(pr)) || void 0 === tr ? void 0 : tr[1]) && void 0 !== Lr ? Lr : null
+     }
+     class qr {
+       constructor(rr) {
+         var Lr;
```

#### 38. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L697-L707` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L376) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L697-L707)

```diff
-         const Pe = Me && Me.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Be = this.buildCoercingContext(Pe, Me, 0).apply(ee),
-           fe = this.buildParsingContext(Me),
-           Ee = this.parseStacktrace(Be, fe);
-         return {
-           $exception_list: this.convertToExceptionList(Ee, Pe),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = rr, this.deadline = void 0, this.relay = void 0, this.deadline = tr.deadline, this.relay = null !== (Lr = tr.relay) && void 0 !== Lr ? Lr : null
```

#### 39. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L709-L714` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L378-L379) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L709-L714)

```diff
-       modifyFrames(ee) {
-         var Me = this;
-         return xP((function*() {
-           for (const Pe of ee) Pe.stacktrace && Pe.stacktrace.frames && ZP(Pe.stacktrace.frames) && (Pe.stacktrace.frames = yield Me.applyModifiers(Pe.stacktrace.frames));
-           return ee
-         }))()
+       requestPutUrl(rr) {
+         return this.presign(rr)
```

#### 40. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L716-L723` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L381-L382) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L716-L723)

```diff
-       coerceFallback(ee) {
-         var Me;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (Me = ee.syntheticException) || void 0 === Me ? void 0 : Me.stack,
-           synthetic: !0
-         }
+       requestPostTargets(rr) {
+         return this.presign(rr)
```

#### 41. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L725-L735` → after: `L384-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L384-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L384-L415) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L725-L735)

```diff
-       parseStacktrace(ee, Me) {
-         var Pe;
-         let Be, fe;
-         if (null != ee.cause && (Be = this.parseStacktrace(ee.cause, Me)), "" != ee.stack && null != ee.stack) try {
-           fe = this.applyChunkIds(this.stackParser(ee.stack, ee.synthetic ? Me.skipFirstLines : 0), Me.chunkIdMap)
-         } catch (ee) {}
-         return Zf(Zf({}, ee), {}, {
-           cause: Be,
-           stack: fe,
-           errors: null === (Pe = ee.errors) || void 0 === Pe ? void 0 : Pe.map((ee => this.parseStacktrace(ee, Me)))
-         })
+       async presign(rr) {
+         const Lr = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(rr),
+           signal: this.signal(6e4)
+         });
+         if (!Lr.ok) throw new Kr.b(`Segment presign failed with ${Lr.status}`, Lr.status);
+         return await Lr.json()
+       }
+       async put(rr, Lr, tr, sr) {
+         const Kr = await this.sendThroughRelay({
+           method: "PUT",
+           url: rr,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L737-L738` → after: `L417-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L417-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L417-L432) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L737-L738)

```diff
-       applyChunkIds(ee, Me) {
-         return ee.map((ee => (ee.filename && Me && (ee.chunk_id = Me[ee.filename]), ee)))
+       async post(rr, Lr, tr) {
+         const sr = await this.sendThroughRelay({
+           method: "POST",
+           url: rr.url,
+           fields: rr.fields
+         }, Lr, tr);
+         if (null !== sr) return void Rr(sr);
+         const {
+           form: Kr,
+           byteLength: Cr
+         } = kr(rr, Lr, tr), Sr = {
+           method: "POST",
+           body: Kr,
+           signal: this.signal(br(Cr))
+         }, Nr = Cr <= pr.e ? await pr.h.fetch(rr.url, Sr, Cr, tr) : await fetch(rr.url, Sr);
+         Rr(Nr.status, await yr(Nr))
```

#### 43. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L740-L743` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L434-L435) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L740-L743)

```diff
-       applyCoercers(ee, Me) {
-         for (const Pe of this.coercers)
-           if (Pe.match(ee)) return Pe.coerce(ee, Me);
-         return this.coerceFallback(Me)
+       async sendThroughRelay(rr, Lr, tr) {
+         return null === this.relay ? null : await this.relay.send(rr, Lr, tr, this.signal(br(Lr.byteLength)), this.deadline)
```

#### 44. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L745-L751` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L437-L439) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L745-L751)

```diff
-       applyModifiers(ee) {
-         var Me = this;
-         return xP((function*() {
-           let Pe = ee;
-           for (const ee of Me.modifiers) Pe = yield ee(Pe);
-           return Pe
-         }))()
+       signal(rr) {
+         const Lr = (0, sr.u)(rr);
+         return void 0 === this.deadline ? Lr : (0, sr.o)([this.deadline, Lr])
```

#### 45. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L753-L785` → after: `L441-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L441-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L441-L447) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L753-L785)

```diff
-       convertToExceptionList(ee, Me) {
-         const Pe = [],
-           Be = (ee, fe, Ee) => {
-             var Ne;
-             const Qe = Pe.length,
-               Fe = void 0 === fe ? Zf(Zf({
-                 type: "string" == typeof Me.type && Me.type.length > 0 ? Me.type : "generic"
-               }, "boolean" == typeof Me.handled ? {
-                 handled: Me.handled
-               } : void 0 === Me.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof Me.synthetic ? Me.synthetic : ee.synthetic,
-                 exception_id: Qe
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class Br {
+       async requestPutUrl(rr) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L787-L788` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L449) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L787-L788)

```diff
-       buildParsingContext(ee) {
-         var Me;
+       async requestPostTargets(rr) {
```

#### 47. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L790-L791` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L451-L457) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L790-L791)

```diff
-           chunkIdMap: bf(this.stackParser),
-           skipFirstLines: null !== (Me = ee.skipFirstLines) && void 0 !== Me ? Me : 1
+           targets: Array.from({
+             length: rr.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L794-L808` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L460-L461) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L794-L808)

```diff
-       getAggregateErrors(ee) {
-         try {
-           if (VP(ee)) {
-             let Pe = Object.getPrototypeOf(ee);
-             for (let Be = 0; Pe && 100 > Be; Be++) {
-               var Me;
-               const Be = null === (Me = Object.getOwnPropertyDescriptor(Pe, "constructor")) || void 0 === Me ? void 0 : Me.value;
-               if ("function" == typeof Be && "AggregateError" === Be.name) {
-                 const Me = ee.errors;
-                 return ZP(Me) ? Me : void 0
-               }
-               Pe = Object.getPrototypeOf(Pe)
-             }
-           }
-         } catch (ee) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L810-L885` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L463-L464) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L810-L885)

```diff
-       buildCoercingContext(ee, Me) {
-         var Pe = this;
-         let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           fe = 0,
-           Ee = 0,
-           Ne = !1;
-         const Qe = new Set,
-           Fe = [],
-           ge = {},
-           Ue = function(ee, Me) {
-             let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Ue = Ke(Me, Be),
-               ke = Ue.apply;
-             if (Ue.apply = Me => {
-                 Fe.push(ee);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L897-L904` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L475-L476) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L897-L904)

```diff
-     function wf(ee, Me, Pe, Be, fe) {
-       const Ee = {
-         platform: ee,
-         filename: Me,
-         function: "<anonymous>" === Pe ? "?" : Pe,
-         in_app: of(Me)
-       };
-       return DP(Be) || (Ee.lineno = Be), DP(fe) || (Ee.colno = fe), Ee
+     function Kr() {
+       return sr()('(()=>{var rr={7:(rr,Lr,tr)=>{function pr(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sr(rr){return rr instanceof Uint8Array&&(!pr()||!Buffer.isBuffer(rr))}function Kr(rr){return rr i … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L906-L927` → after: `L478-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L478-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L478-L511) · [Before (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L906-L927)

```diff
-     const Jf = (ee, Me) => {
-         const Pe = -1 !== ee.indexOf("safari-extension"),
-           Be = -1 !== ee.indexOf("safari-web-extension");
-         return Pe || Be ? [-1 !== ee.indexOf("@") ? ee.split("@")[0] : "?", Pe ? `safari-extension:${Me}` : `safari-web-extension:${Me}`] : [ee, Me]
-       },
-       Xf = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       lf = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       Gf = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       Vf = (ee, Me) => {
-         const Pe = Xf.exec(ee);
-         if (Pe) {
-           const [, ee, Be, fe] = Pe;
-           return wf(Me, ee, "?", +Be, +fe)
-         }
-         const Be = lf.exec(ee);
-         if (Be) {
- ... (6 more removed lines; see GitHub link above)
+     class Cr {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = rr, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(rr) {
+         return new Promise(((Lr, tr) => {
+           var pr;
+           const sr = null !== (pr = this.worker) && void 0 !== pr ? pr : this.start();
+           if (null === sr) return void tr(this.failure);
+           const Kr = this.nextId++;
+           this.waiting.set(Kr, {
+             resolve: Lr,
+             reject: tr
+           });
+           const Cr = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L929-L937` → after: `L513-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L513-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L513-L546) · [Before (L929-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L929-L937)

```diff
-       },
-       yf = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       Lf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       Cf = (ee, Me) => {
-         const Pe = yf.exec(ee);
-         if (Pe) {
-           if (Pe[3] && Pe[3].indexOf(" > eval") > -1) {
-             const ee = Lf.exec(Pe[3]);
-             ee && (Pe[1] = Pe[1] || "eval", Pe[3] = ee[1], Pe[4] = ee[2], Pe[5] = "")
+         return this.worker.onmessage = rr => {
+           const {
+             id: Lr,
+             bytes: tr,
+             inflatedBytes: pr
+           } = rr.data, sr = this.waiting.get(Lr);
+           this.waiting.delete(Lr), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sr || void 0 === sr || sr.resolve({
+             bytes: tr,
+             inflatedBytes: pr
+           })
+         }, this.worker.onerror = rr => {
+           this.broke(rr.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L939-L947` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L548-L550) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L939-L947)

```diff
-           let ee = Pe[3],
-             Be = Pe[1] || "?";
-           return [Be, ee] = Jf(Be, ee), wf(Me, ee, Be, Pe[4] ? +Pe[4] : void 0, Pe[5] ? +Pe[5] : void 0)
-         }
-       },
-       Wf = /\(error: (.*)\)/;
- 
-     function Yf(ee, Me) {
-       return ee.filename === Me.filename && ee.function === Me.function && ee.module === Me.module && ee.lineno === Me.lineno && ee.colno === Me.colno
+           of this.waiting.values()) tr(rr);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L951-L965` → after: `L560-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L560-L563) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L951-L965)

```diff
-       for (let Me = 1; 10 >= Me; Me++) {
-         const Pe = ee.length - 2 * Me;
-         if (0 > Pe) break;
-         let Be = !0;
-         for (let fe = 0; Me > fe; fe++)
-           if (!Yf(ee[Pe + fe], ee[Pe + Me + fe])) {
-             Be = !1;
-             break
-           } if (Be) {
-           for (let Be = 0; Me > Be; Be++) ee[Pe + Be] = ee[Pe + Me + Be];
-           return ee.length = Pe + Me, {
-             start: Pe,
-             length: Me
-           }
-         }
+       const Lr = (new TextEncoder).encode(rr);
+       return {
+         bytes: (0, pr.d)(Lr),
+         inflatedBytes: Lr.byteLength
```

#### 55. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L969-L972` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L574-L577) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L969-L972)

```diff
-     function xf(ee, Me) {
-       const Pe = Me.start + Me.length,
-         Be = qf(ee, Me);
-       Be && ee.splice(Pe + Be === ee.length ? Pe : Me.start, Be)
+     function Kr() {
+       const rr = performance.now(),
+         Lr = Date.now();
+       return Math.abs(Lr - (rr + sr)) > pr && (sr = Lr - rr), rr + sr
```

#### 56. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L975-L985` → after: `L587-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L587-L591) · [Before (L975-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L975-L985)

```diff
-     function Hf(ee, Me) {
-       let Pe = Me.start;
-       for (; Pe > 0 && Yf(ee[Pe - 1], ee[Pe - 1 + Me.length]);) Pe--;
-       return Me.start - Pe
-     }
- 
-     function qf(ee, Me) {
-       const Pe = Me.start + Me.length;
-       let Be = Pe;
-       for (; ee.length > Be && Yf(ee[Be], ee[Be - Me.length]);) Be++;
-       return Be - Pe
+     function Kr() {
+       return {
+         segmentUploadUrl: `${sr.clientSideServerUrls.indexUrl}${pr.l}`,
+         manifestUrl: `${sr.clientSideServerUrls.indexUrl}${pr.j}`
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L988-L992` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L602-L603) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L988-L992)

```diff
-     function zf(ee, Me) {
-       const Pe = Me[0];
-       let Be = ee.length - (Pe ? Hf(ee, Pe) : 0);
-       for (const fe of Me) Be -= qf(ee, fe);
-       return Be
+     function sr(rr) {
+       return (new TextEncoder).encode(rr).byteLength
```

#### 58. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L994-L999` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L605-L607) · [Before (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L994-L999)

```diff
- 
-     function pf(ee, Me, Pe) {
-       for (let Be = 0; ee.length > Be; Be++) {
-         const fe = ee[(Me + Be) % ee.length],
-           Ee = ee[(Pe + Be) % ee.length];
-         if (fe !== Ee) return Ee > fe
+     const Kr = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 59. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1001-L1076` → after: `L609-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L609-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L609-L619) · [Before (L1001-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1001-L1076)

```diff
-       return !1
-     }
-     var jf = class {
-         match(ee) {
-           return this.isDOMException(ee) || this.isDOMError(ee)
-         }
-         coerce(ee, Me) {
-           const Pe = bP(ee.stack);
-           return {
-             type: this.getType(ee),
-             value: this.getValue(ee),
-             stack: Pe ? ee.stack : void 0,
-             cause: ee.cause ? Me.next(ee.cause) : void 0,
-             synthetic: !1
-           }
-         }
- ... (60 more removed lines; see GitHub link above)
+       async fetch(rr, Lr, tr, pr) {
+         if (this.inFlightBytes + tr > 49152) return await fetch(rr, Lr);
+         this.inFlightBytes += tr, this.countLabel(pr, 1);
+         const sr = () => {
+           this.inFlightBytes -= tr, this.countLabel(pr, -1)
+         };
+         let Kr;
+         try {
+           Kr = await fetch(rr, {
+             ...Lr,
+             keepalive: !0
```

#### 60. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1078-L1221` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L621) · [Before (L1078-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1078-L1221)

```diff
-         }
-         _hasUsableMessage(ee) {
-           return bP(ee.message) && ee.message.length > 0
-         }
-         _buildLocationStack(ee) {
-           var Me, Pe;
-           const Be = ee,
-             fe = null !== (Me = Be.lineno) && void 0 !== Me ? Me : 0,
-             Ee = null !== (Pe = Be.colno) && void 0 !== Pe ? Pe : 0;
-           if (bP(Be.filename) && 0 !== Be.filename.length && 0 !== fe) return `Error\n    at ${Be.filename}:${fe}:${Ee}`
-         }
-       };
-     const tf = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
-     var eE = class {
-       match(ee) {
-         return "string" == typeof ee
- ... (128 more removed lines; see GitHub link above)
+         } catch (br) {
```

#### 61. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1223-L1236` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L623-L624) · [Before (L1223-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1223-L1236)

```diff
-           const Be = this.getUnhandledRejectionReason(ee);
-           return lP(Be) ? {
-             type: "UnhandledRejection",
-             value: `Non-Error promise rejection captured with value: ${String(Be)}`,
-             stack: null === (Pe = Me.syntheticException) || void 0 === Pe ? void 0 : Pe.stack,
-             synthetic: !0
-           } : Me.apply(Be)
-         }
-         getUnhandledRejectionReason(ee) {
-           try {
-             if ("reason" in ee) return ee.reason;
-             if ("detail" in ee && null != ee.detail && "object" == typeof ee.detail && "reason" in ee.detail) return ee.detail.reason
-           } catch (ee) {}
-           return ee
+           if (sr(), null !== (Cr = Lr.signal) && void 0 !== Cr && Cr.aborted) throw br;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", br), await fetch(rr, Lr)
```

#### 62. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1238-L1256` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L626) · [Before (L1238-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1238-L1256)

```diff
-       };
-     const QE = "$message",
-       FE = "$timestamp",
-       gE = new Set([QE, FE]),
-       UE = {
-         enabled: !0,
-         max_bytes: 32768
-       };
- 
-     function KE(ee) {
-       var Me;
-       return ee ? {
-         enabled: null !== (Me = ee.enabled) && void 0 !== Me ? Me : UE.enabled,
-         max_bytes: iE(ee.max_bytes, UE.max_bytes)
-       } : Zf({}, UE)
-     }
- ... (3 more removed lines; see GitHub link above)
+         return sr(), Kr
```

#### 63. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1258-L1296` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L628-L630) · [Before (L1258-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1258-L1296)

```diff
-       setConfig(ee) {
-         this._config = KE(ee), this._trimToMaxBytes()
-       }
-       add(ee) {
-         const Me = function(ee) {
-           let Me;
-           try {
-             Me = mP(ee)
-           } catch (ee) {
-             return
-           }
-           try {
-             const ee = JSON.parse(Me);
-             if (!rP(ee)) return;
-             const Pe = ee,
-               Be = Pe[QE],
- ... (23 more removed lines; see GitHub link above)
+       isInFlight(rr) {
+         var Lr;
+         return (null !== (Lr = this.inFlightLabels.get(rr)) && void 0 !== Lr ? Lr : 0) > 0
```

#### 64. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1298-L1299` → after: `L632-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L632-L636) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((ee => ee.step))
+       sendBeacon(rr, Lr) {
+         const tr = sr(Lr);
+         return !(this.inFlightBytes + tr > 57344) && this.beaconSent(navigator.sendBeacon(rr, new Blob([Lr], {
+           type: "text/plain"
+         })), tr)
```

#### 65. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1301-L1302` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L638-L639) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+       sendUploadBeacon(rr, Lr, tr) {
+         return !(this.inFlightBytes + tr > 40960) && this.beaconSent(navigator.sendBeacon(rr, Lr), tr)
```

#### 66. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1304-L1305` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L641-L643) · [Before (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1304-L1305)

```diff
-       size() {
-         return this._entries.length
+       countLabel(rr, Lr) {
+         var tr;
+         void 0 !== rr && this.inFlightLabels.set(rr, (null !== (tr = this.inFlightLabels.get(rr)) && void 0 !== tr ? tr : 0) + Lr)
```

#### 67. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1307-L1311` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L645-L648) · [Before (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1307-L1311)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const ee = this._entries.shift();
-           ee && (this._totalBytes -= ee.bytes)
-         }
+       beaconSent(rr, Lr) {
+         return rr && (this.inFlightBytes += Lr, setTimeout((() => {
+           this.inFlightBytes -= Lr
+         }), 1e4)), rr
```

#### 68. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1320-L1321` → after: `L651-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L651-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L651-L660) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1320-L1321)

```diff
-     const dE = ee => {
-       if ("string" != typeof ee) return ee;
+   },
+   42275: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => Cr
+     });
+     var pr = tr(42271),
+       sr = tr(1344);
+     const Kr = 6e4;
+     async function Cr(rr, Lr) {
+       const tr = JSON.stringify(Lr);
```

#### 69. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1323` → after: `L662-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L662-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L662-L674) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1323)

```diff
-         return JSON.parse(ee)
+         const Lr = await pr.h.fetch(rr, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: tr,
+           signal: (0, sr.u)(Kr)
+         }, (0, pr.k)(tr));
+         return await async function(rr) {
+           if (!rr.ok) return 413 === rr.status ? "refused" : "retryLater";
+           const Lr = await rr.json();
+           return "rejected" in Lr ? (console.warn(`Session replay manifest refused: ${Lr.reason}`), Lr.retryable ? "retryLater" : "refused") : "uploaded"
+         }(Lr)
```

#### 70. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1325-L1475` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L676) · [Before (L1325-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1325-L1475)

```diff
-         return ee
-       }
-     };
- 
-     function mE(ee) {
-       return "string" == typeof ee || ee
-     }
- 
-     function OE(ee) {
-       return "string" == typeof ee ? ee : void 0
-     }
-     const RE = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       uE = "NativeGzipValidationError",
-       ZE = ee => ee.length >= 2 && 31 === ee[0] && 139 === ee[1],
-       SE = (ee, Me) => ee === gP.GZipJS || Me === gP.GZipJS || "gzip" === Me,
-       rE = ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : "");
- ... (135 more removed lines; see GitHub link above)
+         return console.warn("Session replay manifest upload failed.", Cr), "retryLater"
```

#### 71. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1480-L1504` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L691) · [Before (L1480-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1480-L1504)

```diff
-       if (!ee.includes("=")) return {
-         value: NN(ee, Me),
-         lastFieldSensitive: !1
-       };
-       const Pe = fN(ee, Me);
-       return {
-         value: Pe.changed ? Pe.serialized : ee,
-         lastFieldSensitive: Pe.lastFieldSensitive
-       }
-     }
- 
-     function NN(ee, Me) {
-       return Me ? gN(ee, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : CE.test(ee) ? aE : ee
- ... (9 more removed lines; see GitHub link above)
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr;
```

#### 72. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1506-L1589` → after: `L693-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L693-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L693-L751) · [Before (L1506-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1506-L1589)

```diff
-         address: Be,
-         suffix: fe
-       } = Me.stripPunctuation ? function(ee) {
-         let Me = ee.length;
-         for (; Me > 0 && ".,;:!?)]}'".includes(ee[Me - 1]);) Me--;
-         return {
-           address: ee.slice(0, Me),
-           suffix: ee.slice(Me)
-         }
-       }(ee) : {
-         address: ee,
-         suffix: ""
-       };
-       let Ee;
-       try {
-         Ee = new URL(Be)
- ... (68 more removed lines; see GitHub link above)
+         domSegments: br,
+         ...kr
+       } = rr.manifest, Sr = () => ({
+         ...rr,
+         manifest: {
+           ...kr,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Rr = (0, pr.k)(JSON.stringify(Sr())), Nr = [];
+       let yr = {
+           request: Sr(),
+           items: []
+         },
+ ... (43 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1591-L1598` → after: `L753-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L753-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L753-L761) · [Before (L1591-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1591-L1598)

```diff
- 
-     function KN(ee) {
-       let Me = 0,
-         Pe = !1;
-       for (let Be = ee.length - 1; Be >= 0; Be--) {
-         let fe = ee.charCodeAt(Be) - 48;
-         if (0 > fe || fe > 9) return !1;
-         Pe && (fe *= 2, fe > 9 && (fe -= 9)), Me += fe, Pe = !Pe
+   },
+   42290: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => pr
+     });
+     class pr extends Error {
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(rr), this.status = Lr, this.storageCode = tr
```

#### 74. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1715-L1871` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L780-L781) · [Before (L1715-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1715-L1871)

```diff
-         stringValue: Bf(String(ee))
-       }
-     }
- 
-     function ON(ee, Me, Pe, Be) {
-       const fe = [],
-         Ee = Math.min(ee.length, 1e3);
-       let Ne = 0;
-       for (; Ee > Ne && Pe.remainingNodes > 0; Ne++) try {
-         const Ee = Ne in ee ? ee[Ne] : void 0;
-         if (AP(Ee)) continue;
-         fe.push(mN(Ee, Me, Pe, Be))
-       } catch (ee) {
-         fe.push({
-           stringValue: Pf
-         })
- ... (141 more removed lines; see GitHub link above)
+         count: Math.ceil(rr.segmentDurationMs / rr.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * rr.bitrate / 8 * (rr.partDurationMs / 1e3)) + 32768
```

#### 75. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1889-L12783` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/296.js#L784-L785) · [Before (L1889-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/296.js#L1889-L12783)

```diff
- 
-     function AN(ee, Me, Pe, Be) {
-       return {
-         resourceLogs: [{
-           resource: {
-             attributes: SN(Me)
-           },
-           scopeLogs: [{
-             scope: {
-               name: Pe,
-               version: Be
-             },
-             logRecords: ee
-           }]
-         }]
-       }
- ... (10879 more removed lines; see GitHub link above)
+     const br = 24576,
+       kr = (Math.ceil(br / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L4-L6)

```diff
-   42832: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       playDocsSound: () => Fe
+   42332: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => xS,
+       e: () => hq
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L12` → after: `L9-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L9-L895) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L8-L12)

```diff
-     var Be = Pe(6016),
-       fe = Pe(38855),
-       Ee = Pe(1363),
-       Ne = Pe(38859);
-     const Qe = new Map;
+     const pr = "0.9.4",
+       sr = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: pr
+       };
+     var Kr = sr;
+     const Cr = "$early_access_features",
+       br = "$active_feature_flags",
+       kr = "$feature_flag_details",
+       Sr = "$feature_flag_errors",
+       Rr = "$feature_flag_evaluated_at",
+       Nr = "$feature_flag_request_id",
+       yr = "$minimal_flag_called_events",
+       qr = "$enabled_feature_flags",
+ ... (871 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L15-L19` → after: `L898-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L898-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L898-L1368) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L15-L19)

```diff
-       let Ue, Ke = 0;
-       if (Me) Ue = new Be.Howl({
-         src: [`${Ee.clientSideServerUrls.staticUrl}/sounds/music/${ee}.mp3`],
-         html5: !0,
-         volume: Pe
+       const Kr = {
+         platform: rr,
+         filename: Lr,
+         function: "<anonymous>" === tr ? "?" : tr,
+         in_app: is(Lr)
+       };
+       return lt(pr) || (Kr.lineno = pr), lt(sr) || (Kr.colno = sr), Kr
+     }
+     const Ds = (rr, Lr) => {
+         const tr = -1 !== rr.indexOf("safari-extension"),
+           pr = -1 !== rr.indexOf("safari-web-extension");
+         return tr || pr ? [-1 !== rr.indexOf("@") ? rr.split("@")[0] : "?", tr ? `safari-extension:${Lr}` : `safari-web-extension:${Lr}`] : [rr, Lr]
+       },
+       Ts = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       Ws = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       Ps = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+ ... (455 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L21-L32` → after: `L1370-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1370-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1370-L1517) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L21-L32)

```diff
-       else {
-         const Me = (0, fe.y)(ee);
-         Ke = Me.ms / 1e3, Ue = Qe.get(ee), Ue || (Ue = new Be.Howl({
-           src: [...Me.src],
-           volume: 1
-         }), Qe.set(ee, Ue))
-       }
-       const ke = Me ? Ue.play() : Ue.play(Ne.b);
-       Ue.volume(Pe, ke), Fe > 0 && Ue.seek(Fe, ke);
-       const ie = () => {
-         const ee = Ue.duration();
-         return Me || ee > 0 ? ee : Ke
+     var HK;
+ 
+     function EK() {
+       return EK = Xt((function*(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tr = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const Lr = (new TextEncoder).encode(rr),
+             tr = new globalThis.CompressionStream("gzip"),
+             sr = tr.writable.getWriter(),
+             Kr = sr.write(Lr).then((() => sr.close())).catch((pr = Xt((function*(rr) {
+               try {
+                 yield sr.abort(rr)
+               } catch (rr) {}
+               throw rr
+             })), function(rr) {
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L35-L48` → after: `L1540-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1540-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1540-L1686) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L35-L48)

```diff
-       const me = ee => {
-           de || (de = !0, Ue.off("play", Oe, ke), Ue.off("end", Re, ke), Ue.off("loaderror", Ze), Ue.off("playerror", ue, ke), Me && Ue.unload(), ge.onEnd(ee))
-         },
-         Oe = () => {
-           ge.onPlay(ie())
-         },
-         Re = () => {
-           me(!1)
-         },
-         ue = (Me, Pe) => {
-           console.error(`Could not play docs sound ${ee}`, Pe), me(!0)
-         },
-         Ze = (Pe, Be) => {
-           Me || Qe.get(ee) !== Ue || (Qe.delete(ee), Ue.unload()), ue(Pe, Be)
+       (Kr.username || Kr.password) && (Kr.username = FK, Kr.password = "", Sr = !0);
+       const Rr = CC(Cr, Lr.allowNestedUrls);
+       Rr.changed && (Kr.search = Rr.serialized, Sr = !0);
+       const Nr = bC(kr.head, Lr.allowNestedUrls),
+         yr = null === kr.tail ? null : (qr = kr.tail, Nr.lastFieldSensitive ? {
+           value: "" === qr ? "" : FK,
+           lastFieldSensitive: !0
+         } : bC(qr, Lr.allowNestedUrls));
+       var qr;
+       const Br = null === yr ? Nr.value : `${Nr.value}?${yr.value}`;
+       Br !== Kr.hash.slice(1) && (Kr.hash = Br, Sr = !0);
+       const ar = br ? null != yr ? yr : Nr : Rr;
+       return (Sr ? yC(Kr.toString()) : pr) + (ar.lastFieldSensitive ? "" : sr)
+     }
+ 
+     function NC(rr, Lr) {
+ ... (131 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L50-L52` → after: `L1688-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1688-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1688-L1804) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L50-L52)

```diff
-       return Ue.on("play", Oe, ke), Ue.once("end", Re, ke), Ue.once("loaderror", Ze), Ue.once("playerror", ue, ke), {
-         pause: () => {
-           Ue.pause(ke)
+         if (rr instanceof Date) {
+           const Lr = rr.getTime(),
+             tr = Number.isFinite(Lr) ? rr.toISOString() : String(rr);
+           return {
+             stringValue: "string" == typeof tr ? Ks(tr) : String(tr)
+           }
+         }
+         tr.ancestors.add(rr);
+         try {
+           try {
+             const sr = rr.toJSON;
+             if ("function" == typeof sr) return ZC(sr.call(rr), Lr, tr, pr + 1)
+           } catch (rr) {}
+           return xt(rr) ? {
+             arrayValue: {
+               values: vC(rr, Lr, tr, pr + 1)
+ ... (101 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L54-L55` → after: `L1806-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1806-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1806-L1808) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L54-L55)

```diff
-         resume: () => {
-           Ue.play(ke)
+         debug: {
+           text: "DEBUG",
+           number: 5
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L57-L60` → after: `L1810-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1810-L1812) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L57-L60)

```diff
-         seek: ee => {
-           const Me = ie(),
-             Pe = Math.max(ee, 0);
-           Ue.seek(Me > 0 ? Math.min(Pe, Me) : Pe, ke)
+         info: {
+           text: "INFO",
+           number: 9
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L62-L64` → after: `L1814-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1814-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1814-L1816) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L62-L64)

```diff
-         pI: () => {
-           const ee = Ue.seek(ke);
-           return "number" === typeof ee ? Math.max(0, ee) : 0
+         warn: {
+           text: "WARN",
+           number: 13
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L66-L68` → after: `L1818-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1818-L1820) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L66-L68)

```diff
-         getDuration: ie,
-         setVolume: ee => {
-           Ue.volume(ee, ke)
+         error: {
+           text: "ERROR",
+           number: 17
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L70-L71` → after: `L1822-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1822-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/297.js#L1822-L1824) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/297.js#L70-L71)

```diff
-         stop: () => {
-           de || (Ue.stop(ke), me(!1))
+         fatal: {
+           text: "FATAL",
+           number: 21
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   42839: (ee, Me, Pe) => {
+   42578: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/298.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/298.js#L6)

```diff
-       default: () => pe
+       playDocsSound: () => kr
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L66` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/298.js#L8-L12) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/298.js#L8-L66)

```diff
-     Pe(7614);
-     var Be = Pe(59),
-       fe = Pe(42842),
-       Ee = Pe(43098),
-       Ne = Pe(43203),
-       Qe = Pe(43255),
-       Fe = Pe(43273),
-       ge = Pe(39666),
-       Ue = Pe(39545),
-       Ke = Pe(43402),
-       ke = Pe(43461),
-       ie = (Pe(43497), Pe(1394)),
-       de = Pe(219),
-       me = Pe(1355),
-       Oe = Pe(24),
-       Re = Pe(4009),
- ... (43 more removed lines; see GitHub link above)
+     var pr = tr(6136),
+       sr = tr(38565),
+       Kr = tr(1330),
+       Cr = tr(38573);
+     const br = new Map;
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L68-L130` → after: `L14-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/298.js#L14-L32) · [Before (L68-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/298.js#L68-L130)

```diff
-     function pe(ee) {
-       let {
-         heatmap: Me,
-         scale: Pe,
-         fullyOpaqueFrom: Xe,
-         bounds: Le,
-         fitBounds: Ce,
-         schematic: We,
-         controls: Ye,
-         onStepTime: Te,
-         onShowAllTime: xe,
-         onTogglePlaying: He,
-         getReadout: ze = null
-       } = ee;
-       const {
-         t: pe
- ... (47 more removed lines; see GitHub link above)
+     function kr(rr, Lr, tr, kr, Sr) {
+       let Rr, Nr = 0;
+       if (Lr) Rr = new pr.Howl({
+         src: [`${Kr.clientSideServerUrls.staticUrl}/sounds/music/${rr}.mp3`],
+         html5: !0,
+         volume: tr
+       });
+       else {
+         const Lr = (0, sr.x)(rr);
+         Nr = Lr.ms / 1e3, Rr = br.get(rr), Rr || (Rr = new pr.Howl({
+           src: [...Lr.src],
+           volume: 1
+         }), br.set(rr, Rr))
+       }
+       const yr = Lr ? Rr.play() : Rr.play(Cr.c);
+       Rr.volume(tr, yr), kr > 0 && Rr.seek(kr, yr);
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L132-L249` → after: `L34-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L34-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/298.js#L34-L71) · [Before (L132-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/298.js#L132-L249)

```diff
-       const WM = (0, Be.useMemo)((() => {
-           if (!rM) return null;
-           const ee = (ee, Pe, Be) => {
-               var fe, Ee, Ne;
-               return null !== (fe = null === (Ee = Me.frequencies[ee + aM[0]]) || void 0 === Ee || null === (Ne = Ee[Pe + aM[1]]) || void 0 === Ne ? void 0 : Ne[Be + aM[2]]) && void 0 !== fe ? fe : 0
-             },
-             Be = function(ee, Me, Pe, Be) {
-               let fe = 0,
-                 Ee = 1 / 0;
-               for (const Ke of [0, 1, 2]) {
-                 if (0 === Me[Ke]) {
-                   if (ee[Ke] < 0 || ee[Ke] > Pe[Ke]) return null;
-                   continue
-                 }
-                 const Be = (0 - ee[Ke]) / Me[Ke],
-                   Ne = (Pe[Ke] - ee[Ke]) / Me[Ke];
- ... (102 more removed lines; see GitHub link above)
+       let Br = !1;
+       const ar = rr => {
+           Br || (Br = !0, Rr.off("play", er, yr), Rr.off("end", Zr, yr), Rr.off("loaderror", wr), Rr.off("playerror", vr, yr), Lr && Rr.unload(), Sr.onEnd(rr))
+         },
+         er = () => {
+           Sr.onPlay(qr())
+         },
+         Zr = () => {
+           ar(!1)
+         },
+         vr = (Lr, tr) => {
+           console.error(`Could not play docs sound ${rr}`, tr), ar(!0)
+         },
+         wr = (tr, pr) => {
+           Lr || br.get(rr) !== Rr || (br.delete(rr), Rr.unload()), vr(tr, pr)
+         };
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L4-L7)

```diff
-   43218: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Oe,
-       g: () => Ze
+   42593: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       default: () => mr
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9-L19` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L8-L11) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L9-L19)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(43112),
-       Ne = Pe(39579),
-       Qe = Pe(39549),
-       Fe = Pe(43225),
-       ge = Pe(41287),
-       Ue = Pe(39593),
-       Ke = Pe(42895),
-       ke = Pe(40608),
-       ie = Pe(40247),
+     tr(7717);
+     var pr = tr(72),
+       sr = tr(42601),
+       Kr = tr(42860),
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21-L6585` → after: `L13-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L13-L136) · [Before (L21-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L21-L6585)

```diff
-       me = Pe(43032);
-     let Oe = (() => {
-       var ee;
-       let Me, Pe, Ue, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je = Fe.c,
-         Xe = [],
-         le = [],
-         Ge = [],
-         Ve = [],
-         ye = [],
-         Le = [],
-         Ce = [],
-         We = [],
-         Ye = [],
-         Te = [],
-         xe = [],
-         He = [],
- ... (6549 more removed lines; see GitHub link above)
+       br = tr(43027),
+       kr = tr(43050),
+       Sr = tr(39402),
+       Rr = tr(39277),
+       Nr = tr(43183),
+       yr = tr(43233),
+       qr = (tr(43258), tr(1362)),
+       Br = tr(192),
+       ar = tr(1317),
+       er = tr(26),
+       Zr = tr(4122),
+       vr = tr(1678),
+       wr = tr(1554),
+       xr = tr(7709),
+       jr = tr(7721),
+       gr = tr(5573),
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6587-L6608` → after: `L138-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L138-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L138-L407) · [Before (L6587-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6587-L6608)

```diff
-             Me = ee(Ee.k.PositionKind, this.positions),
-             Pe = (Pe, Be) => {
-               const fe = ee(Pe, Be);
-               if (fe !== Me) throw new Error("The " + Pe + "s element count (" + fe + ") does not match the positions count (" + Me + ")")
-             };
-           this.normals && Pe(Ee.k.NormalKind, this.normals), this.tangents && Pe(Ee.k.TangentKind, this.tangents), this.uvs && Pe(Ee.k.UVKind, this.uvs), this.uvs2 && Pe(Ee.k.UV2Kind, this.uvs2), this.uvs3 && Pe(Ee.k.UV3Kind, this.uvs3), this.uvs4 && Pe(Ee.k.UV4Kind, this.uvs4),  … [truncated]
-         }
-         clone() {
-           const Me = this.serialize();
-           return ee.Parse(Me)
-         }
-         serialize() {
-           const ee = {};
-           if (this.positions && (ee.positions = Array.from(this.positions)), this.normals && (ee.normals = Array.from(this.normals)), this.tangents && (ee.tangents = Array.from(this.tangents)), this.uvs && (ee.uvs = Array.from(this.uvs)), this.uvs2 && (ee.uvs2 = Array.from(this.u … [truncated]
-             ee.materialInfos = [];
-             for (const Me of this.materialInfos) {
- ... (6 more removed lines; see GitHub link above)
+             pr = function(rr, Lr, tr, pr) {
+               let sr = 0,
+                 Kr = 1 / 0;
+               for (const Nr of [0, 1, 2]) {
+                 if (0 === Lr[Nr]) {
+                   if (rr[Nr] < 0 || rr[Nr] > tr[Nr]) return null;
+                   continue
+                 }
+                 const pr = (0 - rr[Nr]) / Lr[Nr],
+                   Cr = (tr[Nr] - rr[Nr]) / Lr[Nr];
+                 sr = Math.max(sr, Math.min(pr, Cr)), Kr = Math.min(Kr, Math.max(pr, Cr))
+               }
+               if (sr > Kr) return null;
+               const Cr = [0, 1, 2].map((pr => Math.min(tr[pr] - 1, Math.max(0, Math.floor(rr[pr] + Lr[pr] * sr))))),
+                 br = [0, 1, 2].map((rr => Math.sign(Lr[rr]))),
+                 kr = [0, 1, 2].map((tr => {
+ ... (254 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6610-L6801` → after: `L409-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L409-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L409-L490) · [Before (L6610-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6610-L6801)

```diff
-               ee.materialInfos.push(Pe)
-             }
-           }
-           return ee
-         }
-         static ExtractFromMesh(Me, Pe, Be) {
-           return ee._ExtractFrom(Me, Pe, Be)
-         }
-         static ExtractFromGeometry(Me, Pe, Be) {
-           return ee._ExtractFrom(Me, Pe, Be)
-         }
-         static _ExtractFrom(Me, Pe, Be) {
-           const fe = new ee;
-           if (Me.isVerticesDataPresent(Ee.k.PositionKind) && (fe.positions = Me.getVerticesData(Ee.k.PositionKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.NormalKind) && (fe.normals = Me.getVerticesData(Ee.k.NormalKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.TangentKind) && (fe. … [truncated]
-             const ee = Me.geometry || Me,
-               Ne = ee.getVertexBuffer(Ee.k.ColorKind),
- ... (176 more removed lines; see GitHub link above)
+             HL(tL(JL, TL, DL, tr))
+           },
+           onTurn: (rr, Lr) => {
+             HL((tr => function(rr, Lr, tr, pr) {
+               return pL(rr, Lr, {
+                 heading: rr.heading + tr * Mr,
+                 pitch: Math.max(-Wr, Math.min(Wr, rr.pitch + pr * Mr))
+               })
+             }(null !== tr && void 0 !== tr ? tr : oL.current.fittedView, sL(JL), rr, Lr)))
+           },
+           onFlip: () => {
+             HL((rr => function(rr, Lr) {
+               return pL(rr, Lr, {
+                 heading: rr.heading + Math.PI,
+                 pitch: -rr.pitch
+               })
+ ... (66 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6803-L6874` → after: `L492-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L492-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L492-L557) · [Before (L6803-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6803-L6874)

```diff
-           return Pe
-         }
-         static ImportVertexData(Me, Pe) {
-           const Be = ee.Parse(Me);
-           Pe.setAllVerticesData(Be, Me.updatable)
-         }
-       }, (() => {
-         const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Me = [ge.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], Pe = [ge.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], de = [ge.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], me = [ge.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
- ... (56 more removed lines; see GitHub link above)
+         },
+         onPointerMove: rr => {
+           const Lr = kr.current;
+           if (null === Lr || Lr.pointerId !== rr.pointerId) return;
+           const tr = rr.clientX - Lr.x,
+             pr = rr.clientY - Lr.y;
+           Lr.x = rr.clientX, Lr.y = rr.clientY, Lr.travel += Math.abs(tr) + Math.abs(pr), Lr.travel >= hr && Kr(tr, pr)
+         },
+         onPointerUp: rr => {
+           const Lr = kr.current;
+           kr.current = null, null === Lr || Lr.pointerId !== rr.pointerId || Lr.travel >= hr || (null !== Lr.side ? sr(Lr.side) : Lr.isOnMiddle && Cr())
+         },
+         onPointerCancel: () => {
+           kr.current = null
+         },
+         children: [qr.map(((rr, Lr) => {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6877-L6878` → after: `L560-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L560-L582) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6877-L6878)

```diff
-       const Me = ee.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return Me instanceof Float32Array || Me instanceof Uint16Array
+       var Lr, tr, pr;
+       const {
+         chunkGridOrigin: sr,
+         camera: Kr
+       } = rr;
+       if (null === sr) return;
+       const Cr = [Kr.position.x, Kr.position.y, Kr.position.z],
+         br = [0, 2].map((rr => Math.floor((Cr[rr] + sr[rr]) / Br.i.EN))),
+         kr = rr.chunkGridCentre;
+       if (null !== kr && kr.every(((rr, Lr) => rr === br[Lr]))) return;
+       const Nr = null === (Lr = null === (tr = rr.chunkGrid) || void 0 === tr ? void 0 : tr.isVisible) || void 0 === Lr || Lr;
+       null === (pr = rr.chunkGrid) || void 0 === pr || pr.dispose();
+       const [qr, ar] = [0, 2].map(((rr, Lr) => {
+         const tr = [];
+         for (let pr = br[Lr] - Dr; pr <= br[Lr] + Dr + 1; pr++) tr.push(pr * Br.i.EN - sr[rr]);
+         return tr
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6882-L6888` → after: `L586-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L586-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L586-L593) · [Before (L6882-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6882-L6888)

```diff
-       Pe.XMe(Number.POSITIVE_INFINITY), Be.XMe(Number.NEGATIVE_INFINITY);
-       for (let fe = 0; fe < 3 * Me; fe += 3) {
-         const Me = ee[fe],
-           Ee = ee[fe + 1],
-           Ne = ee[fe + 2];
-         Me < Pe.x && (Pe.x = Me), Ee < Pe.y && (Pe.y = Ee), Ne < Pe.z && (Pe.z = Ne), Me > Be.x && (Be.x = Me), Ee > Be.y && (Be.y = Ee), Ne > Be.z && (Be.z = Ne)
-       }
+       rr.atr("matrix", function(rr, Lr) {
+         const tr = new Float32Array(16 * Lr);
+         for (let pr = 0; pr < Lr; pr++) {
+           const Lr = 16 * pr;
+           tr[Lr] = 1, tr[Lr + 5] = 1, tr[Lr + 10] = 1, tr[Lr + 12] = rr[3 * pr], tr[Lr + 13] = rr[3 * pr + 1], tr[Lr + 14] = rr[3 * pr + 2], tr[Lr + 15] = 1
+         }
+         return tr
+       }(Lr, pr), 16, !0), rr.atr("color", tr, 4, !0), rr.isVisible = pr > 0
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6891-L6892` → after: `L596-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L596-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L596-L616) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6891-L6892)

```diff
-     function Ke(ee, Me, Pe) {
-       Pe && (ee.x -= ee.x * Pe.x + Pe.y, ee.y -= ee.y * Pe.x + Pe.y, ee.z -= ee.z * Pe.x + Pe.y, Me.x += Me.x * Pe.x + Pe.y, Me.y += Me.y * Pe.x + Pe.y, Me.z += Me.z * Pe.x + Pe.y)
+     function zr(rr) {
+       const {
+         camera: Lr,
+         translucent: tr
+       } = rr, pr = [Lr.position.x, Lr.position.y, Lr.position.z], sr = rr.translucentSortedFrom;
+       if (null !== sr && Math.hypot(pr[0] - sr[0], pr[1] - sr[1], pr[2] - sr[2]) < nr) return;
+       rr.translucentSortedFrom = pr;
+       const Kr = new Float64Array(tr.count),
+         Cr = new Uint32Array(tr.count);
+       for (let Sr = 0; Sr < tr.count; Sr++) {
+         const rr = tr.ge[3 * Sr] - pr[0],
+           Lr = tr.ge[3 * Sr + 1] - pr[1],
+           sr = tr.ge[3 * Sr + 2] - pr[2];
+         Kr[Sr] = rr * rr + Lr * Lr + sr * sr, Cr[Sr] = Sr
+       }
+       Cr.sort(((rr, Lr) => Kr[Lr] - Kr[rr]));
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6895-L6900` → after: `L619-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L619-L624) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6895-L6900)

```diff
-     function ke(ee, Me, Pe, fe, Ee) {
-       const Ne = Be.o.qd[7],
-         Qe = Be.o.qd[8];
-       for (let Fe = 0; Fe < 2; ++Fe)
-         for (let ge = 0; ge < 2; ++ge)
-           for (let Ue = 0; Ue < 2; ++Ue) Ne.set(Fe ? Me.x : ee.x, ge ? Me.y : ee.y, Ue ? Me.z : ee.z), Be.v.TransformCoordinatesToRef(Ne, Pe, Qe), fe.minimizeInPlace(Qe), Ee.maximizeInPlace(Qe)
+     function Ur(rr, Lr) {
+       const tr = (tr, pr, sr) => new Rr.ra(0 === tr ? rr[0] : Lr[0], 0 === pr ? rr[1] : Lr[1], 0 === sr ? rr[2] : Lr[2]),
+         pr = [];
+       for (const sr of [0, 1])
+         for (const rr of [0, 1]) pr.push([tr(0, sr, rr), tr(1, sr, rr)], [tr(sr, 0, rr), tr(sr, 1, rr)], [tr(sr, rr, 0), tr(sr, rr, 1)]);
+       return pr
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6903-L6905` → after: `L627-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L627-L632) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L6903-L6905)

```diff
-     function ie(ee, Me, Pe, fe, Ee) {
-       const Ne = Be.o.qd[7];
-       for (let Qe = 0; Qe < 3 * Me; Qe += 3) Be.v.TransformCoordinatesFromFloatsToRef(ee[Qe], ee[Qe + 1], ee[Qe + 2], Pe, Ne), fe.minimizeInPlace(Ne), Ee.maximizeInPlace(Ne)
+     function rL(rr) {
+       return [Math.sin(rr.heading) * Math.cos(rr.pitch), -Math.sin(rr.pitch), Math.cos(rr.heading) * Math.cos(rr.pitch)]
+     }
+ 
+     function LL(rr) {
+       return [Math.cos(rr), 0, -Math.sin(rr)]
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7675-L7682` → after: `L636-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L636-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L636-L657) · [Before (L7675-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L7675-L7682)

```diff
-       const Be = ge.e.Parse((() => new me(ee.name, Me)), ee, Me, Pe);
-       if (ee.localMatrix ? Be.setPreTransformMatrix(Ke.e.FromArray(ee.localMatrix)) : ee.pivotMatrix && Be.setPivotMatrix(Ke.e.FromArray(ee.pivotMatrix)), Be.qD(ee.isEnabled), Be._waitingParsedUniqueId = ee.uniqueId, void 0 !== ee.parentId && (Be._waitingParentId = ee.parentId),  … [truncated]
-         for (let Me = 0; Me < ee.animations.length; Me++) {
-           const Pe = ee.animations[Me],
-             fe = (0, ie.e)("BABYLON.Animation");
-           fe && Be.animations.push(fe.Parse(Pe))
-         }
-         ke.c.ParseAnimationRanges(Be, ee, Me)
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: Pr,
+         pitch: or
+       };
+       const sr = [rr.max[0] - rr.min[0], rr.max[1] - rr.min[1], rr.max[2] - rr.min[2]],
+         Kr = rL(pr),
+         Cr = LL(pr.heading),
+         br = SL(Kr, Cr),
+         kr = Math.tan(tr / 2),
+         Sr = kr * Lr;
+       let Rr = 1;
+       for (const Nr of [-sr[0] / 2, sr[0] / 2])
+         for (const rr of [-sr[1] / 2, sr[1] / 2])
+           for (const Lr of [-sr[2] / 2, sr[2] / 2]) {
+             const tr = [Nr, rr, Lr],
+               pr = kL(tr, Kr);
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7694-L7700` → after: `L662-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L662-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L662-L669) · [Before (L7694-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L7694-L7700)

```diff
-       try {
-         const Be = ee.next();
-         Be.done ? Me(Be) : Be.value ? Be.value.then((() => {
-           Be.value = void 0, Me(Be)
-         }), Pe) : Me(Be)
-       } catch (Be) {
-         Pe(Be)
+       const pr = KL(rr),
+         sr = KL(tr),
+         Kr = CL(rr.position, bL(Lr, -1)),
+         Cr = [0, 1, 2].reduce(((rr, Lr) => CL(rr, bL(sr[Lr], kL(Kr, pr[Lr])))), [0, 0, 0]);
+       return {
+         position: CL(Lr, Cr),
+         heading: tr.heading,
+         pitch: tr.pitch
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7704-L7711` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L673-L674) · [Before (L7704-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L7704-L7711)

```diff
-     function fe() {
-       let ee, Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (Pe, fe, Ee) => {
-         const Ne = performance.now();
-         void 0 === ee || Ne - ee > Me ? (ee = Ne, setTimeout((() => {
-           Be(Pe, fe, Ee)
-         }), 0)) : Be(Pe, fe, Ee)
-       }
+     function sL(rr) {
+       return bL(CL(rr.min, rr.max), .5)
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7714-L7724` → after: `L677-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L677-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L677-L684) · [Before (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L7714-L7724)

```diff
-     function Ee(ee, Me, Pe, Be, fe) {
-       const Ee = () => {
-         let Ne;
-         const Qe = ee => {
-           ee.done ? Pe(ee.value) : void 0 === Ne ? Ne = !0 : Ee()
-         };
-         do {
-           Ne = void 0, fe && fe.aborted ? Be(new Error("Aborted")) : Me(ee, Qe, Be), void 0 === Ne && (Ne = !1)
-         } while (Ne)
-       };
-       Ee()
+     function KL(rr) {
+       const Lr = rL(rr),
+         tr = LL(rr.heading);
+       return [Lr, tr, SL(Lr, tr)]
+     }
+ 
+     function CL(rr, Lr) {
+       return [rr[0] + Lr[0], rr[1] + Lr[1], rr[2] + Lr[2]]
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7728-L7731` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L688) · [Before (L7728-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L7728-L7731)

```diff
-       let Pe;
-       return Ee(ee, Be, (ee => Pe = ee), (ee => {
-         throw ee
-       }), Me), Pe
+       return [rr[0] * Lr, rr[1] * Lr, rr[2] * Lr]
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7733-L7736` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L690-L692) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L7733-L7736)

```diff
-     async function Qe(ee, Me, Pe) {
-       return await new Promise(((Be, fe) => {
-         Ee(ee, Me, Be, fe, Pe)
-       }))
+ 
+     function kL(rr, Lr) {
+       return rr[0] * Lr[0] + rr[1] * Lr[1] + rr[2] * Lr[2]
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7740-L7742` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/299.js#L696) · [Before (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/299.js#L7740-L7742)

```diff
-       return function() {
-         return Ne(ee(...arguments), Me)
-       }
+       return [rr[1] * Lr[2] - rr[2] * Lr[1], rr[2] * Lr[0] - rr[0] * Lr[2], rr[0] * Lr[1] - rr[1] * Lr[0]]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (522 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   43146: (ee, Me, Pe) => {
+   42982: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6-L9)

```diff
-       c: () => Qe,
-       g: () => me,
-       i: () => ge,
-       k: () => Fe
+       d: () => er,
+       h: () => wr
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L11-L56` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L9-L52) · [Before (L11-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L11-L56)

```diff
-     var Be = Pe(42941),
-       fe = Pe(41287),
-       Ee = Pe(43080),
-       Ne = Pe(42988);
-     class Qe {
-       get mG() {
-         return this._isDisposed
-       }
-       constructor(ee, Me, Pe) {
-         let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Fe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           ge = arguments.length > 7 ? arguments[7] : void 0,
-           Ue = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Ne.b)(), ee && ee.oW ? this._engine = ee.oW().xd() : this._engine = ee, this._updatable = Pe, this._instanced = Qe, this._divisor = ge || 1, this._label = Ue, Me instanceof Be.e ? (this._data = null, this._buffer = Me) … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(42879),
+       Cr = tr(39312),
+       br = tr(39282),
+       kr = tr(42988),
+       Sr = tr(41029),
+       Rr = tr(39332),
+       Nr = tr(42666),
+       yr = tr(40320),
+       qr = tr(39991),
+       Br = tr(42737),
+       ar = tr(42797);
+     let er = (() => {
+       var rr;
+       let Lr, tr, Rr, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir = kr.d,
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L58-L119` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L54-L55) · [Before (L58-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L58-L119)

```diff
-       }
-       update(ee) {
-         this.create(ee)
-       }
-       updateDirectly(ee, Me, Pe) {
-         let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ee, Be ? Me : Me * Float32Array.BYTES_PER_ELEMENT, Pe ? Pe * this.byteStride : void 0), this._data = 0 === Me && void 0 === Pe ? ee : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
-     }
-     class Fe {
- ... (46 more removed lines; see GitHub link above)
+         set position(rr) {
+           this._position = rr
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L121-L278` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L57-L58) · [Before (L121-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L121-L278)

```diff
-       }
-       _computeHashCode() {
-         this.hashCode = (Fe._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
- ... (142 more removed lines; see GitHub link above)
+         set upVector(rr) {
+           this._upVector = rr
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L280-L286` → after: `L60-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L60-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L60-L297) · [Before (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L280-L286)

```diff
-         const ge = (ee, Me) => {
-           if (-1 !== this.thinInstanceIndex) {
-             const Pe = ee._thinInstanceDataStorage.matrixData,
-               fe = this.thinInstanceIndex << 4;
-             if (Pe && Pe.length > fe) {
-               const ee = Be.o.Matrix[0];
-               Be.e.FromArrayToRef(Pe, fe, ee), Be.v.TransformNormalToRef(Me, ee, Me)
+         get upVector() {
+           return this._upVector
+         }
+         get screenArea() {
+           let Lr, tr;
+           if (this.mode === rr.PERSPECTIVE_CAMERA) this.fovMode === rr.FOVMODE_VERTICAL_FIXED ? (tr = 2 * this.minZ * Math.tan(this.fov / 2), Lr = this.zB().getAspectRatio(this) * tr) : (Lr = 2 * this.minZ * Math.tan(this.fov / 2), tr = Lr / this.zB().getAspectRatio(this));
+           else {
+             const rr = this.zB().getRenderWidth() / 2,
+               pr = this.zB().getRenderHeight() / 2;
+             Lr = (this.orthoRight ?? rr) - (this.orthoLeft ?? -rr), tr = (this.orthoTop ?? pr) - (this.orthoBottom ?? -pr)
+           }
+           return Lr * tr
+         }
+         set orthoLeft(rr) {
+           this._orthoLeft = rr;
+           for (const Lr of this._rigCameras) Lr.orthoLeft = rr
+ ... (222 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L289-L357` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L300-L302) · [Before (L289-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L289-L357)

```diff
-           let Pe = ee.getWorldMatrix();
-           ee.nonUniformScaling && (Be.o.Matrix[0].tV(Pe), Pe = Be.o.Matrix[0], Pe.setTranslationFromFloats(0, 0, 0), Pe.invert(), Pe.transposeToRef(Be.o.Matrix[1]), Pe = Be.o.Matrix[1]), Be.v.TransformNormalToRef(Me, Pe, Me)
-         };
-         if (ee && ge(this.pickedMesh, Pe), this.ray) {
-           const Me = Be.o.qd[0].tV(Pe);
-           ee || ge(this.pickedMesh, Me), Be.v.Dot(Me, this.ray.direction) > 0 && Pe.negateInPlace()
-         }
-         return Pe.normalize(), Pe
-       }
-       getTextureCoordinates() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe.k.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ee)) return null;
-         const Me = this.pickedMesh.VEe();
-         if (!Me) return null;
-         const Pe = this.pickedMesh.getVerticesData(ee);
-         if (!Pe) return null;
- ... (53 more removed lines; see GitHub link above)
+           let pr = this.customRenderTargets.length;
+           for (; --pr >= 0;) this.customRenderTargets[pr].dispose();
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.rM().zB().releaseRenderPassId(this.renderPassId), super.dispose(Lr, tr)
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L359-L680` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L304-L305) · [Before (L359-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L359-L680)

```diff
-       }
-       getMSAARenderBuffer() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[ee] ?? null
-       }
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
-       }
-     }
-   },
-   42912: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => ue
-     });
-     var Be = Pe(39579),
-       fe = Pe(42867),
- ... (306 more removed lines; see GitHub link above)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L682-L694` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L307-L308) · [Before (L682-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L682-L694)

```diff
-       }
-       _rebuildInternalTextures() {
-         const ee = this._internalTexturesCache.slice();
-         for (const Me of ee) Me._rebuild()
-       }
-       _rebuildRenderTargetWrappers() {
-         const ee = this._renderTargetWrapperCache.slice();
-         for (const Me of ee) Me.textures?.some((ee => 15 === ee.source)) || Me._rebuild()
-       }
-       _rebuildEffects() {
-         for (const ee in this._compiledEffects) {
-           const Me = this._compiledEffects[ee];
-           Me._pipelineContext = null, Me._prepareEffect()
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L696-L741` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L310-L311) · [Before (L696-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L696-L741)

```diff
-         fe.e.ResetCache()
-       }
-       _rebuildGraphicsResources() {
-         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
-       }
-       _flagContextRestored() {
-         Ne.d.Warn(this.name + " context successfully restored."), this.Td.notifyObservers(this), this._contextWasLost = !1
-       }
-       _restoreEngineAfterContextLost(ee) {
-         setTimeout((() => {
-           this._clearEmptyResources();
-           const Me = this._depthCullingState.depthTest,
-             Pe = this._depthCullingState.depthFunc,
-             Be = this._depthCullingState.depthMask,
-             fe = this._stencilState.stencilTest;
-           ee(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Me, this._depthCullingState.depthFunc = Pe, this._depthCullingState.depthMask = Be, this._stencilState.stencilTest = fe, this._flagContextRestored()
- ... (30 more removed lines; see GitHub link above)
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L743-L773` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L313-L314) · [Before (L743-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L743-L773)

```diff
-         return this._emptyCubeTexture
-       }
-       set framebufferDimensionsObject(ee) {
-         this._framebufferDimensionsObject = ee
-       }
-       get activeRenderLoops() {
-         return this._activeRenderLoops
-       }
-       stopRenderLoop(ee) {
-         if (!ee) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const Me = this._activeRenderLoops.indexOf(ee);
-         Me >= 0 && (this._activeRenderLoops.splice(Me, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
-       }
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
- ... (15 more removed lines; see GitHub link above)
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L775-L796` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L316-L317) · [Before (L775-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L775-L796)

```diff
-       }
-       mJ() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       RK() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(ee) {
-         this._maxFPS = ee, void 0 !== ee && (this._minFrameTime = ee <= 0 ? Number.MAX_VALUE : 1e3 / ee)
-       }
-       _isOverFrameTime(ee) {
-         if (!ee || void 0 === this._maxFPS) return !1;
-         const Me = ee - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L798-L804` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L319-L320) · [Before (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L798-L804)

```diff
-       }
-       _renderLoop(ee) {
-         this._processFrame(ee), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let ee = 0; ee < this._activeRenderLoops.length; ee++) {
-           (0, this._activeRenderLoops[ee])()
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L806-L930` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L322-L326) · [Before (L806-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L806-L930)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(ee, Me) {
-         return Re(ee, Me)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.zd = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.z … [truncated]
-       }
-       runRenderLoop(ee) {
-         -1 === this._activeRenderLoops.indexOf(ee) && (this._activeRenderLoops.push(ee), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (109 more removed lines; see GitHub link above)
+         setCameraRigMode(Lr, tr) {
+           if (this.cameraRigMode !== Lr) {
+             for (; this._rigCameras.length > 0;) {
+               const rr = this._rigCameras.pop();
+               rr && rr.dispose()
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L932-L1044` → after: `L328-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L328-L332) · [Before (L932-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L932-L1044)

```diff
-           }), void 0, Be ? Be.offlineProvider : void 0, !0, ((ee, Me) => {
-             oe("Unable to load " + (ee && ee.responseURL, Me))
-           }))
-         } else {
-           const Pe = ee => {
-             re && !this._doNotHandleContextLost && (De._buffer = ee), ge(De, ne, Be, ee, De.invertY, Me, !1, Ue, fe)
-           };
-           !Se || Ie ? Ke && ("string" === typeof Ke.decoding || Ke.close) ? Pe(Ke) : ue._FileToolsLoadImage(ee || "", Pe, oe, Be ? Be.offlineProvider : null, Oe, De.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof Ke || Ke instanceof ArrayBuffer || ArrayBuffer.isView(Ke) || Ke instanceof Blob ? ue._FileToolsLoadImage(Ke, Pe, oe, Be ? Be.offlineProvider : null, Oe, De.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : Ke && Pe(Ke)
-         }
-         return De
-       }
-       _rebuildBuffers() {
- ... (97 more removed lines; see GitHub link above)
+             if (this.cameraRigMode = Lr, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = tr.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== rr.RI … [truncated]
+               const rr = this.createRigCamera(this.name + "_L", 0);
+               rr && (rr._isLeftCamera = !0);
+               const Lr = this.createRigCamera(this.name + "_R", 1);
+               Lr && (Lr._isRightCamera = !0), rr && Lr && (this._rigCameras.push(rr), this._rigCameras.push(Lr))
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1049-L1144` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L337-L339) · [Before (L1049-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L1049-L1144)

```diff
-         return !0
-       }
-       createRawTexture(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
-         throw (0, ie.j)("engine.rawTexture")
-       }
-       createRawCubeTexture(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
-         throw (0, ie.j)("engine.rawTexture")
-       }
-       createRawTexture3D(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
-         throw (0, ie.j)("engine.rawTexture")
-       }
-       createRawTexture2DArray(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
-         throw (0, ie.j)("engine.rawTexture")
-       }
-       _sharedInit(ee) {
-         this._renderingCanvas = ee
- ... (80 more removed lines; see GitHub link above)
+         _setRigMode(rr) {}
+         _getVRProjectionMatrix() {
+           return br.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.zB().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1146-L1208` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L341-L342) · [Before (L1146-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L1146-L1208)

```diff
-       }
-       static GetCompatibleTextureLoader(ee, Me) {
-         return null
-       }
-     }
-     ue._RenderPassIdCounter = 0, ue._RescalePostProcessFactory = null, ue.CollisionsEpsilon = .001, ue.QueueNewFrame = Re
-   },
-   42872: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Be
-     });
-     class Be {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersRepository : Be.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
- ... (47 more removed lines; see GitHub link above)
+         setCameraRigParameter(rr, Lr) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[rr] = Lr, "interaxialDistance" === rr && (this._cameraRigParams.stereoHalfAngle = Lr / .0637 * (Math.PI / 180))
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1210-L1230` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L344-L345) · [Before (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L1210-L1230)

```diff
-         fe.forEach(((ee, Me) => {
-           Ee[ee] = Me
-         }));
-         for (const Ue of Fe.getAttributes(this, Ne)) Qe.push(Ue)
-       }
-       dispose() {
-         this._uniforms = {}, this._isDisposed = !0
-       }
-       _cacheMatrix(ee, Me) {
-         const Pe = this._valueCache[ee],
-           Be = Me.updateFlag;
-         if (void 0 !== Pe && Pe === Be) return !1;
-         const fe = Me.GEe();
-         let Ee = this._matrixValueCache[ee];
-         if (void 0 !== Pe && null !== Pe && void 0 !== Ee) {
-           let Me = !0;
- ... (5 more removed lines; see GitHub link above)
+         createRigCamera(rr, Lr) {
+           return null
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1232-L2050` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L347-L349) · [Before (L1232-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L1232-L2050)

```diff
-         return void 0 === Ee && (Ee = this._matrixValueCache[ee] = new Float32Array(16)), Ee.set(fe), this._valueCache[ee] = Be, !0
-       }
-       _cacheFloat2(ee, Me, Pe) {
-         let Be = this._valueCache[ee];
-         if (!Be || 2 !== Be.length) return Be = [Me, Pe], this._valueCache[ee] = Be, !0;
-         let fe = !1;
-         return Be[0] !== Me && (Be[0] = Me, fe = !0), Be[1] !== Pe && (Be[1] = Pe, fe = !0), fe
-       }
-       _cacheFloat3(ee, Me, Pe, Be) {
-         let fe = this._valueCache[ee];
-         if (!fe || 3 !== fe.length) return fe = [Me, Pe, Be], this._valueCache[ee] = fe, !0;
-         let Ee = !1;
-         return fe[0] !== Me && (fe[0] = Me, Ee = !0), fe[1] !== Pe && (fe[1] = Pe, Ee = !0), fe[2] !== Be && (fe[2] = Be, Ee = !0), Ee
-       }
-       _cacheFloat4(ee, Me, Pe, Be, fe) {
-         let Ee = this._valueCache[ee];
- ... (803 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let rr = 0; rr < this._rigCameras.length; rr++) this._rigCameras[rr].minZ = this.minZ, this._rigCameras[rr].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[rr].fov = this.fov, this._rigCameras[rr].upVector.gJ(this.upVector);
+           this.cameraRigMode === rr.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2052-L2066` → after: `L351-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L351-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L351-L378) · [Before (L2052-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L2052-L2066)

```diff
-         this._bindIndexBufferWithCache(Me)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
-       }
-       bindBuffers(ee, Me, Pe, Be) {
-         this._cachedVertexBuffers === ee && this._cachedEffectForVertexBuffers === Pe || (this._cachedVertexBuffers = ee, this._cachedEffectForVertexBuffers = Pe, this._bindVertexBuffersAttributes(ee, Pe, Be)), this._bindIndexBufferWithCache(Me)
-       }
-       unbindInstanceAttributes() {
-         let ee;
-         for (let Me = 0, Pe = this._currentInstanceLocations.length; Me < Pe; Me++) {
-           const Pe = this._currentInstanceBuffers[Me];
-           ee != Pe && Pe.references && (ee = Pe, this.bindArrayBuffer(Pe));
-           const Be = this._currentInstanceLocations[Me];
-           this._gl.vertexAttribDivisor(Be, 0)
+         _setupInputs() {}
+         serialize() {
+           const rr = ar.e.Serialize(this);
+           return rr.uniqueId = this.uniqueId, rr.type = this.getClassName(), this.parent && this.parent._serializeAsParent(rr), this.inputs && this.inputs.serialize(rr), ar.e.AppendSerializedAnimations(this, rr), rr.Ye = this.serializeAnimationRanges(), rr.isEnabled = this.isEnab … [truncated]
+         }
+         clone(Lr) {
+           let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const pr = ar.e.Clone(rr.GetConstructorFromName(this.getClassName(), Lr, this.rM(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return pr.name = Lr, pr.parent = tr, this.onClonedObservable.notifyObservers(pr), pr
+         }
+         xrr(rr) {
+           const Lr = br.r.Zero();
+           return this.getDirectionToRef(rr, Lr), Lr
+         }
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2068-L2097` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L380-L381) · [Before (L2068-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L2068-L2097)

```diff
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
-       }
-       releaseVertexArrayObject(ee) {
-         this._gl.deleteVertexArray(ee)
-       }
-       _releaseBuffer(ee) {
-         return ee.references--, 0 === ee.references && (this._deleteBuffer(ee), !0)
-       }
-       _deleteBuffer(ee) {
-         this._gl.deleteBuffer(ee.underlyingResource)
-       }
-       updateAndBindInstancesBuffer(ee, Me, Pe) {
-         if (this.bindArrayBuffer(ee), Me && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Me), void 0 !== Pe[0].index) this.bindInstancesBuffer(ee, Pe, !0);
-         else
-           for (let Be = 0; Be < 4; Be++) {
-             const Me = Pe[Be];
- ... (14 more removed lines; see GitHub link above)
+         computeWorldMatrix() {
+           return this.getWorldMatrix()
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2099-L2203` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L383-L385) · [Before (L2099-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L2099-L2203)

```diff
-       }
-       disableInstanceAttributeByName(ee) {
-         if (!this._currentEffect) return;
-         const Me = this._currentEffect.getAttributeLocationByName(ee);
-         this.disableInstanceAttribute(Me)
-       }
-       disableInstanceAttribute(ee) {
-         let Me, Pe = !1;
-         for (; - 1 !== (Me = this._currentInstanceLocations.indexOf(ee));) this._currentInstanceLocations.splice(Me, 1), this._currentInstanceBuffers.splice(Me, 1), Pe = !0;
-         Pe && (this._gl.vertexAttribDivisor(ee, 0), this.disableAttributeByIndex(ee))
-       }
-       disableAttributeByIndex(ee) {
-         this._gl.disableVertexAttribArray(ee), this._vertexAttribArraysEnabled[ee] = !1, this._currentBufferPointers[ee].active = !1
-       }
-       draw(ee, Me, Pe, Be) {
-         this.drawElementsType(ee ? 0 : 1, Me, Pe, Be)
- ... (89 more removed lines; see GitHub link above)
+         _calculateHandednessMultiplier() {
+           let rr = this.rM().useRightHandedSystem ? -1 : 1;
+           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (rr *= -1), rr
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2205-L5220` → after: `L387-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L387-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L387-L614) · [Before (L2205-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L2205-L5220)

```diff
-         const Me = (0, fe.t)(this._gl, ee);
-         return Me.engine = this, Me
-       }
-       createMaterialContext() {}
-       createDrawContext() {}
-       _finalizePipelineContext(ee) {
-         return (0, fe.i)(ee, this._gl, this.validateShaderPrograms)
-       }
-       _preparePipelineContextAsync(ee, Me, Pe, Be, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
-         const ke = (0, fe.C)(this._gl);
-         return ke._contextWasLost = this._contextWasLost, ke.validateShaderPrograms = this.validateShaderPrograms, ke._createShaderProgramInjection = this._createShaderProgram.bind(this), ke.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), ke.createShader … [truncated]
-       }
-       _createShaderProgram(ee, Me, Pe, Be) {
-         let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, fe.d)(ee, Me, Pe, Be, Ee)
-       }
- ... (3000 more removed lines; see GitHub link above)
+       }, (() => {
+         const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(ir[Symbol.metadata] ?? null) : void 0;
+         Lr = [(0, sr.P)("position")], tr = [(0, sr.P)("upVector")], Rr = [(0, sr.T)()], er = [(0, sr.T)()], Zr = [(0, sr.T)()], vr = [(0, sr.T)()], wr = [(0, sr.T)()], xr = [(0, sr.T)()], jr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.T)()], lr = [(0, sr.T)()], fr = [(0, sr … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: rr => "orthoLeft" in rr,
+             get: rr => rr.orthoLeft
+           },
+           metadata: Kr
+         }, null, nr), (0, pr.h)(rr, null, er, {
+           kind: "getter",
+           name: "orthoRight",
+           static: !1,
+ ... (212 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5222-L5224` → after: `L616-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L616-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L616-L634) · [Before (L5222-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5222-L5224)

```diff
-     function we(ee) {
-       const Me = re.e.Parse((() => new ae), ee, null, null);
-       return void 0 !== ee.vignetteCentreX && (Me.vignetteCenterX = ee.vignetteCentreX), void 0 !== ee.vignetteCentreY && (Me.vignetteCenterY = ee.vignetteCentreY), Me
+     function Zr(rr, Lr) {
+       const tr = rr.type,
+         pr = er.GetConstructorFromName(tr, rr.name, Lr, rr.interaxial_distance, rr.isStereoscopicSideBySide),
+         sr = ar.e.Parse(pr, rr, Lr);
+       if (void 0 !== rr.parentId && (sr._waitingParentId = rr.parentId), void 0 !== rr.parentInstanceIndex && (sr._waitingParentInstanceIndex = rr.parentInstanceIndex), sr.inputs && (sr.inputs.parse(rr), sr._setupInputs()), rr.upVector && (sr.upVector = br.r.FromArray(rr.upVector … [truncated]
+         const Lr = rr.interaxial_distance ? {
+           interaxialDistance: rr.interaxial_distance
+         } : {};
+         sr.setCameraRigMode(rr.cameraRigMode, Lr)
+       }
+       if (rr.animations) {
+         for (let Lr = 0; Lr < rr.animations.length; Lr++) {
+           const tr = rr.animations[Lr],
+             pr = (0, Rr.d)("BABYLON.Animation");
+           pr && sr.animations.push(pr.Parse(tr))
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5228` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L639) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5228)

```diff
-       oe || (oe = !0, ae.Parse = we, re.e._ImageProcessingConfigurationParser = we, (0, Ae.h)("BABYLON.ImageProcessingConfiguration", ae))
+       vr || (vr = !0, er.Parse = Zr)
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5231` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L642) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5231)

```diff
-   43134: (ee, Me, Pe) => {
+   43002: (rr, Lr, tr) => {
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5233` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L644) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5233)

```diff
-       c: () => Ee
+       e: () => sr
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5235-L5236` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L646) · [Before (L5235-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5235-L5236)

```diff
-     var Be = Pe(41287),
-       fe = Pe(43104);
+     var pr = tr(39282);
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5238-L5359` → after: `L648-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L648-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L648-L694) · [Before (L5238-L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5238-L5359)

```diff
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Be = arguments.length > 3 ? arguments[3] : void 0,
-           fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Ee = arguments.length > 5 ? arguments[5] : void 0;
-         this._uniformNames = [], this._valueCache = {}, this._engine = ee, this._noUBO = !ee.supportsUniformBuffers || fe, this._dynamic = Pe, this._name = Be ?? "no-name", this._data = Me || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {},  … [truncated]
-       }
-       get useUbo() {
-         return !this._noUBO
-       }
-       get isSync() {
-         return !this._needSync
-       }
-       isDynamic() {
-         return this._dynamic
-       }
- ... (106 more removed lines; see GitHub link above)
+       constructor(rr, Lr, tr) {
+         this._cameraPosition = Lr, this._behavior = tr, this.activeInput = !1, this.speed = 1, this.W4 = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const rr = this._scene.zB().getDeltaTime(),
+           Lr = this._getEffectiveDeltaMs(rr);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.ILr(0), this.rotationDeltaCurrentFrame.ILr(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.jtr(this._calculateCurrentVelocity(this._p … [truncated]
+       }
+       resetRotationVelocity() {
+         this._rotationVelocity.ILr(0), this.rotationAccumulatedPixels.ILr(0)
+       }
+       resetPanVelocity() {
+         this._panVelocity.ILr(0), this.panAccumulatedPixels.ILr(0)
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5361-L5362` → after: `L696-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L696-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L696-L704) · [Before (L5361-L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5361-L5362)

```diff
-       get currentEffect() {
-         return this._currentEffect
+     }
+   },
+   43010: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => pr
+     });
+     class pr {
+       constructor(rr, Lr) {
+         this.inputMap = [], this.handlers = rr, this._createDefaultEntries = Lr, this.resetInputMap()
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5364-L5367` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L706-L709) · [Before (L5364-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5364-L5367)

```diff
-       _buffersEqual(ee, Me) {
-         for (let Pe = 0; Pe < ee.length; ++Pe)
-           if (ee[Pe] !== Me[Pe]) return !1;
-         return !0
+       resolveInteraction(rr, Lr) {
+         for (const tr of this.inputMap)
+           if (tr.source === rr && this._entryMatches(tr, Lr)) return tr;
+         return null
```

#### 32. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5369-L5370` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L711-L712) · [Before (L5369-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5369-L5370)

```diff
-       _copyBuffer(ee, Me) {
-         for (let Pe = 0; Pe < ee.length; ++Pe) Me[Pe] = ee[Pe]
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
```

#### 33. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5372-L5452` → after: `L714-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L714-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L714-L718) · [Before (L5372-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5372-L5452)

```diff
-       update() {
-         if (!this._noUBO)
-           if (this.bindUniformBuffer(), this._buffer)
-             if (this._dynamic || this._needSync) {
-               if (this._buffers && this._buffers.length > 1 && this._buffers[this._bufferIndex][1]) {
-                 if (this._buffersEqual(this._bufferData, this._buffers[this._bufferIndex][1])) return this._needSync = !1, void(this._createBufferOnWrite = this._trackUBOsInFrame);
-                 this._copyBuffer(this._bufferData, this._buffers[this._bufferIndex][1])
-               }
-               this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData), this._needSync = !1, this._createBufferOnWrite = this._trackUBOsInFrame
-             } else this._createBufferOnWrite = this._trackUBOsInFrame;
-         else this.create()
-       }
-       _updateOwnerKeyed(ee) {
-         if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
-         this._buffer || this.create(), this._checkNewFrame();
-         let Me = this._slotByOwner.get(ee);
- ... (65 more removed lines; see GitHub link above)
+       getEntry(rr, Lr, tr) {
+         const pr = this.inputMap;
+         for (let sr = 0; sr < pr.length; sr++) {
+           const Kr = pr[sr];
+           if (Kr.source === rr && Kr.interaction === Lr && this._entryConditionsMatch(Kr, tr)) return Kr
```

#### 34. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5455-L5516` → after: `L721-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L721-L726) · [Before (L5455-L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5455-L5516)

```diff
-       _cacheMatrix(ee, Me) {
-         this._checkNewFrame();
-         const Pe = this._valueCache[ee],
-           Be = Me.updateFlag;
-         return (void 0 === Pe || Pe !== Be) && (this._valueCache[ee] = Be, !0)
-       }
-       _updateMatrix3x3ForUniform(ee, Me) {
-         for (let Pe = 0; Pe < 3; Pe++) Ee._TempBuffer[4 * Pe] = Me[3 * Pe], Ee._TempBuffer[4 * Pe + 1] = Me[3 * Pe + 1], Ee._TempBuffer[4 * Pe + 2] = Me[3 * Pe + 2], Ee._TempBuffer[4 * Pe + 3] = 0;
-         this.updateUniform(ee, Ee._TempBuffer, 12)
-       }
-       _updateMatrix3x3ForEffect(ee, Me) {
-         this._currentEffect.setMatrix3x3(ee, Me)
-       }
-       _updateMatrix2x2ForEffect(ee, Me) {
-         this._currentEffect.setMatrix2x2(ee, Me)
-       }
- ... (46 more removed lines; see GitHub link above)
+       getEntries(rr, Lr, tr) {
+         const pr = [],
+           sr = this.inputMap;
+         for (let Kr = 0; Kr < sr.length; Kr++) {
+           const Cr = sr[Kr];
+           Cr.source === rr && Cr.interaction === Lr && this._entryConditionsMatch(Cr, tr) && pr.push(Cr)
```

#### 35. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5519-L5657` → after: `L730-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L730-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L730-L759) · [Before (L5519-L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5519-L5657)

```diff
-       _updateFloatArrayForUniform(ee, Me) {
-         this.updateUniformArray(ee, Me, Me.length)
-       }
-       _updateArrayForEffect(ee, Me) {
-         this._currentEffect.setArray(ee, Me)
-       }
-       _updateArrayForUniform(ee, Me) {
-         this.updateUniformArray(ee, Me, Me.length)
-       }
-       _updateIntArrayForEffect(ee, Me) {
-         this._currentEffect.setIntArray(ee, Me)
-       }
-       _updateIntArrayForUniform(ee, Me) {
-         Ee._TempBufferInt32View.set(Me), this.updateUniformArray(ee, Ee._TempBuffer, Me.length)
-       }
-       _updateUIntArrayForEffect(ee, Me) {
- ... (123 more removed lines; see GitHub link above)
+       addEntry(rr) {
+         const Lr = this._entrySpecificity(rr);
+         let tr = this.inputMap.length;
+         for (let pr = 0; pr < this.inputMap.length; pr++)
+           if (this._entrySpecificity(this.inputMap[pr]) < Lr) {
+             tr = pr;
+             break
+           } this.inputMap.splice(tr, 0, rr)
+       }
+       setInteraction(rr, Lr, tr) {
+         const pr = this.resolveInteraction(rr, Lr);
+         return pr && this._entryCoversAllConditionsOf(pr, Lr) ? (pr.interaction = tr, !0) : (this.addEntry({
+           source: rr,
+           ...Lr ?? {},
+           interaction: tr
+         }), !0)
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5659-L5660` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L761-L768) · [Before (L5659-L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5659-L5660)

```diff
-       unbindEffect() {
-         this._currentEffect = void 0, this._currentEffectName = void 0
+       setInteractions(rr, Lr, tr) {
+         let pr = 0;
+         const sr = this.inputMap;
+         for (let Kr = 0; Kr < sr.length; Kr++) {
+           const Cr = sr[Kr];
+           Cr.source === rr && this._entryMatches(Cr, Lr) && (Cr.interaction = tr, pr++)
+         }
+         return pr
```

#### 37. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5662-L5665` → after: `L770-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L770-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L770-L796) · [Before (L5662-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5662-L5665)

```diff
-       setDataBuffer(ee) {
-         if (!this._buffers) return this._buffer === ee;
-         for (let Me = 0; Me < this._buffers.length; ++Me) {
-           if (this._buffers[Me][0] === ee) return this._bufferIndex = Me, this._buffer = ee, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Me][1] && (this._bufferData.set(this._buffers[Me][1]), this._dataGeneration++), thi … [truncated]
+       _entryMatches(rr, Lr) {
+         switch (rr.source) {
+           case "pointer":
+             return (void 0 === rr.button || rr.button === Lr?.button) && this._matchModifiers(rr.modifiers, Lr?.modifiers);
+           case "wheel":
+             return this._matchModifiers(rr.modifiers, Lr?.modifiers);
+           case "touch":
+             return void 0 === rr.touchCount || rr.touchCount === Lr?.touchCount;
+           case "keyboard":
+             return (void 0 === rr.key || (Array.isArray(rr.key) ? -1 !== rr.key.indexOf(Lr?.key ?? -1) : rr.key === Lr?.key)) && this._matchModifiers(rr.modifiers, Lr?.modifiers)
+         }
+       }
+       _entryConditionsMatch(rr, Lr) {
+         if (!Lr) return !0;
+         switch (rr.source) {
+           case "pointer":
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5669-L5670` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L799-L801) · [Before (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5669-L5670)

```diff
-       has(ee) {
-         return void 0 !== this._uniformLocations[ee]
+       _entrySpecificity(rr) {
+         let Lr = 0;
+         return "button" in rr && void 0 !== rr.button && Lr++, "key" in rr && void 0 !== rr.key && Lr++, "touchCount" in rr && void 0 !== rr.touchCount && Lr++, "modifiers" in rr && rr.modifiers && Lr++, Lr
```

#### 39. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5672-L5683` → after: `L803-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L803-L808) · [Before (L5672-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5672-L5683)

```diff
-       dispose() {
-         if (this._noUBO) return;
-         const ee = this._engine._uniformBuffers,
-           Me = ee.indexOf(this);
-         if (-1 !== Me && (ee[Me] = ee[ee.length - 1], ee.pop()), this._trackUBOsInFrame && this._buffers) {
-           this._resetOwnerSlots();
-           for (let ee = 0; ee < this._buffers.length; ++ee) {
-             const Me = this._buffers[ee][0];
-             this._engine._releaseBuffer(Me)
-           }
-           this._buffers = [], this._buffer = null, this._bufferIndex = -1
-         } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
+       _matchModifiers(rr, Lr) {
+         return !rr || (void 0 === rr.ctrl || rr.ctrl === (Lr?.ctrl ?? !1)) && ((void 0 === rr.shift || rr.shift === (Lr?.shift ?? !1)) && (void 0 === rr.alt || rr.alt === (Lr?.alt ?? !1)))
+       }
+       _entryModifiersMatch(rr, Lr) {
+         if (!Lr) return !rr;
+         return void 0 !== Lr.ctrl || void 0 !== Lr.shift || void 0 !== Lr.alt ? (void 0 === Lr.ctrl || rr?.ctrl === Lr.ctrl) && ((void 0 === Lr.shift || rr?.shift === Lr.shift) && (void 0 === Lr.alt || rr?.alt === Lr.alt)) : !rr || void 0 === rr.ctrl && void 0 === rr.shift && voi … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5688` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L812) · [Before (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5688)

```diff
-   42937: (ee, Me, Pe) => {
+   42973: (rr, Lr, tr) => {
```

#### 41. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5690` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L814-L815) · [Before (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5690)

```diff
-       c: () => fe
+       d: () => Zr,
+       e: () => ar
```

#### 42. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5692` → after: `L817-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L817-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L817-L825) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5692)

```diff
-     var Be = Pe(42941);
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(42982),
+       Cr = tr(39282),
+       br = tr(39287),
+       kr = tr(42997),
+       Sr = tr(42988),
+       Rr = tr(43002),
+       Nr = tr(43010);
```

#### 43. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5694-L5699` → after: `L827-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L827-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L827-L1071) · [Before (L5694-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5694-L5699)

```diff
-       constructor(ee) {
-         super(), this._buffer = ee
-       }
-       get underlyingResource() {
-         return this._buffer
-       }
+       constructor(rr, Lr, tr) {
+         super(rr, Lr, tr), this.input = new Nr.e({
+           translate: (rr, Lr, tr) => {
+             this.panAccumulatedPixels.x += rr, this.panAccumulatedPixels.y += Lr, this.panAccumulatedPixels.z += tr
+           },
+           rotate: (rr, Lr) => {
+             this.rotationAccumulatedPixels.x += rr, this.rotationAccumulatedPixels.y += Lr
+           }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+ ... (229 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5702` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1074) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5702)

```diff
-   43023: (ee, Me, Pe) => {
+   42733: (rr, Lr, tr) => {
```

#### 45. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5704-L5705` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1076) · [Before (L5704-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5704-L5705)

```diff
-       b: () => Fe,
-       c: () => ge
+       d: () => Kr
```

#### 46. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5707-L5729` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1078-L1079) · [Before (L5707-L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5707-L5729)

```diff
-     const Be = "__bjs_serializable__",
-       fe = new WeakMap;
- 
-     function Ee(ee, Me) {
-       return Object.prototype.hasOwnProperty.call(ee, Me)
-     }
-     const Ne = function() {
-       let ee = Symbol.metadata;
-       return ee || (ee = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
-         configurable: !0,
-         writable: !0,
-         value: ee
-       })), ee
-     }();
- 
-     function Qe(ee) {
- ... (7 more removed lines; see GitHub link above)
+     var pr = tr(42680);
+     let sr = !1;
```

#### 47. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5731-L5745` → after: `L1081-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1081-L1096) · [Before (L5731-L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5731-L5745)

```diff
-     function ge(ee) {
-       const Me = Qe(ee),
-         Pe = Me ? Me[Ne] : void 0;
-       if (!Pe) return {};
-       const Fe = fe.get(Pe);
-       if (Fe) return Fe;
-       const ge = {},
-         Ue = [];
-       let Ke = Pe;
-       for (; Ke;) Ue.push(Ke), Ke = Object.getPrototypeOf(Ke);
-       for (const fe of Ue)
-         if (Ee(fe, Be)) {
-           const ee = fe[Be];
-           for (const Me in ee) ge[Me] = ee[Me]
-         } return fe.set(Pe, ge), ge
+     function Kr() {
+       sr || (sr = !0, pr.e.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, pr.e.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, pr.e.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, pr.e.prototype.getAspectRatio = function(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const tr = rr.viewport;
+         return this.getRenderWidth(Lr) * tr.width / (this.getRenderHeight(Lr) * tr.height)
+       }, pr.e.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, pr.e.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 48. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5748` → after: `L1099-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1099-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1099-L1116) · [Before (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5748)

```diff
-   43017: (ee, Me, Pe) => {
+   42809: (rr, Lr, tr) => {
+     var pr = tr(42680),
+       sr = tr(42811);
+     let Kr = !1;
+     Kr || (Kr = !0, (0, sr.B)(), pr.e.prototype._loadFileAsync = async function(rr, Lr, tr) {
+       return await new Promise(((pr, sr) => {
+         this._loadFile(rr, (rr => {
+           pr(rr)
+         }), void 0, Lr, tr, ((rr, Lr) => {
+           sr(Lr)
+         }))
+       }))
+     })
+   },
+   42805: (rr, Lr, tr) => {
+     (0, tr(42737).d)()
+ ... (2 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5750-L5763` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1118) · [Before (L5750-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5750-L5763)

```diff
-       A: () => Qe,
-       D: () => Ue,
-       H: () => Ke,
-       L: () => Ne,
-       e: () => Ze,
-       g: () => Ee,
-       j: () => ue,
-       k: () => ie,
-       l: () => Fe,
-       m: () => de,
-       o: () => ge,
-       q: () => Oe,
-       s: () => ke,
-       w: () => me
+       d: () => Kr
```

#### 50. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5765-L5777` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1120-L1121) · [Before (L5765-L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5765-L5777)

```diff
-     var Be = Pe(43023);
- 
-     function fe(ee, Me) {
-       return (Pe, fe) => {
-         if (!fe.metadata) return;
-         const Ee = String(fe.name),
-           Ne = (0, Be.b)(fe.metadata);
-         Ne[Ee] || (Ne[Ee] = {
-           type: ee,
-           sourceName: Me
-         })
-       }
-     }
+     var pr = tr(42680);
+     let sr = !1;
```

#### 51. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5779-L5793` → after: `L1123-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1123-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1123-L1140) · [Before (L5779-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5779-L5793)

```diff
-     function Ee(ee) {
-       return function(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return (Pe, Be) => {
-           const fe = Me || "_" + String(Be.name);
-           return {
-             init(ee) {
-               return void 0 === ee && fe in this || (this[fe] = ee), ee
-             },
-             get() {
-               return this[fe]
-             },
-             set(Me) {
-               "function" === typeof this[fe]?.equals && this[fe].equals(Me) || this[fe] !== Me && (this[fe] = Me, this[ee]())
-             }
+     function Kr() {
+       sr || (sr = !0, pr.e.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, pr.e.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, pr.e.prototype.createRenderPassId = function(rr) {
+         const Lr = ++pr.e._RenderPassIdCounter;
+         return this._renderPassNames[Lr] = rr ?? "NONAME", Lr
+       }, pr.e.prototype.releaseRenderPassId = function(rr) {
+         this._renderPassNames[rr] = void 0;
+         for (let Lr = 0; Lr < this.scenes.length; ++Lr) {
+           const tr = this.scenes[Lr];
+           for (let Lr = 0; Lr < tr.meshes.length; ++Lr) {
+             const pr = tr.meshes[Lr];
+             if (pr._releaseRenderPassId(rr), pr.hY)
+               for (let Lr = 0; Lr < pr.hY.length; ++Lr) {
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5796-L5859` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1143-L1144) · [Before (L5796-L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5796-L5859)

```diff
-       }(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
- 
-     function Ne(ee) {
-       return fe(0, ee)
-     }
- 
-     function Qe(ee) {
-       return fe(1, ee)
-     }
- 
-     function Fe(ee) {
-       return fe(2, ee)
-     }
- 
-     function ge(ee) {
- ... (48 more removed lines; see GitHub link above)
+         this._onReleaseRenderPassObservable?.notifyObservers(rr)
+       })
```

#### 53. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5862-L5871` → after: `L1160-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1160-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1160-L1167) · [Before (L5862-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5862-L5871)

```diff
-     function Ze(ee) {
-       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return (Pe, Be) => {
-         const fe = Me || "_" + String(Be.name);
-         return {
-           get() {
-             return this[fe]?.value
-           },
-           set(Me) {
-             "function" === typeof this[fe]?.value?.equals && this[fe].value.equals(Me) || this[fe].value !== Me && (this[fe].value = Me, this[ee]())
+     function Kr() {
+       sr || (sr = !0, pr.ThinEngine.prototype.setAlphaMode = function(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[tr] === rr) {
+           if (!Lr) {
+             const Lr = 0 === rr;
+             this.depthCullingState.depthMask !== Lr && (this.depthCullingState.depthMask = Lr)
```

#### 54. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5874-L5880` → after: `L1171-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1171-L1173) · [Before (L5874-L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5874-L5880)

```diff
-       }
-     }
-     ue.filter = function(ee) {
-       return (Me, Pe) => Re(Me, Pe, ((Me, Pe) => function() {
-         for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
-         return ee(...fe) ? Me(...fe) : Pe.apply(this, fe)
-       }))
+         const pr = 0 === rr;
+         this._alphaState.setAlphaBlend(!pr, tr), this._alphaState.setAlphaMode(rr, tr), Lr || (this.depthCullingState.depthMask = pr), this._alphaMode[tr] = rr
+       })
```

#### 55. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5883-L5921` → after: `L1176-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1176-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1176-L1191) · [Before (L5883-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5883-L5921)

```diff
-   43032: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => ge
-     });
-     var Be = Pe(42895),
-       fe = Pe(43034),
-       Ee = Pe(39674),
-       Ne = Pe(39549),
-       Qe = Pe(43023);
-     const Fe = function(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const Ee = ee();
-       fe.c && fe.c.HasTags(Me) && fe.c.AddTagsTo(Ee, fe.c.GetTags(Me, !0));
-       const Ne = (0, Qe.c)(Ee),
-         Fe = {};
-       for (const fe in Ne) {
- ... (23 more removed lines; see GitHub link above)
+   42752: (rr, Lr, tr) => {
+     var pr = tr(42611),
+       sr = tr(41029),
+       Kr = tr(42622),
+       Cr = tr(42754),
+       br = tr(42717);
+     class kr extends Cr.b {
+       setDepthStencilTexture(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(rr, Lr), !rr) return;
+         const tr = this._engine,
+           pr = this._context,
+           sr = rr._hardwareTexture;
+         if (sr && rr._autoMSAAManagement && this._MSAAFramebuffer) {
+           const Lr = tr._currentFramebuffer;
+           tr._bindUnboundFramebuffer(this._MSAAFramebuffer), pr.framebufferRenderbuffer(pr.FRAMEBUFFER, (0, br.c)(rr.format) ? pr.DEPTH_STENCIL_ATTACHMENT : pr.DEPTH_ATTACHMENT, pr.RENDERBUFFER, sr.getMSAARenderBuffer()), tr._bindUnboundFramebuffer(Lr)
```

#### 56. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5924-L5933` → after: `L1194-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1194-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1194-L1250) · [Before (L5924-L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5924-L5933)

```diff
-       return Ee
-     };
-     class ge {
-       static AppendSerializedAnimations(ee, Me) {
-         if (ee.animations) {
-           Me.animations = [];
-           for (let Pe = 0; Pe < ee.animations.length; Pe++) {
-             const Be = ee.animations[Pe];
-             Me.animations.push(Be.serialize())
-           }
+       constructor(rr, Lr, tr, pr, sr) {
+         super(rr, Lr, tr, pr), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = sr
+       }
+       _cloneRenderTargetWrapper() {
+         let rr;
+         return this._colorTextureArray && this._depthStencilTextureArray ? (rr = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), rr.texture.isReady = !0) : rr = super._cloneRenderTargetWrapper(), rr
+       }
+       _swapRenderTargetWrapper(rr) {
+         super._swapRenderTargetWrapper(rr), rr._framebuffer = this._framebuffer, rr._depthStencilBuffer = this._depthStencilBuffer, rr._MSAAFramebuffer = this._MSAAFramebuffer, rr._colorTextureArray = this._colorTextureArray, rr._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       }
+       createDepthStencilTexture() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+ ... (41 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5936-L5965` → after: `L1254-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1254-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1254-L1402) · [Before (L5936-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5936-L5965)

```diff
-       static Serialize(ee, Me) {
-         Me || (Me = {}), fe.c && (Me.tags = fe.c.GetTags(ee));
-         const Pe = (0, Qe.c)(ee);
-         for (const Be in Pe) {
-           const fe = Pe[Be],
-             Ee = fe.sourceName || Be,
-             Ne = fe.type,
-             Qe = ee[Be];
-           if (void 0 !== Qe && null !== Qe && ("uniqueId" !== Be || ge.AllowLoadingUniqueId)) switch (Ne) {
-             case 0:
-               Array.isArray(Qe) ? Me[Ee] = Qe.slice() : Me[Ee] = Qe;
-               break;
-             case 1:
-             case 3:
-             case 7:
-             case 9:
- ... (14 more removed lines; see GitHub link above)
+       setTexture(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super.setTexture(rr, Lr, tr), this._bindTextureRenderTarget(rr, Lr)
+       }
+       setLayerAndFaceIndices(rr, Lr) {
+         if (super.setLayerAndFaceIndices(rr, Lr), !this.textures || !this.layerIndices || !this.faceIndices) return;
+         const tr = this._attachments?.length ?? this.textures.length;
+         for (let pr = 0; pr < tr; pr++) {
+           const rr = this.textures[pr];
+           rr && (rr.is2DArray || rr.is3D ? this._bindTextureRenderTarget(rr, pr, this.layerIndices[pr]) : rr.isCube ? this._bindTextureRenderTarget(rr, pr, this.faceIndices[pr]) : this._bindTextureRenderTarget(rr, pr))
+         }
+       }
+       setLayerAndFaceIndex() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lr = arguments.length > 1 ? arguments[1] : void 0,
+ ... (133 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5970-L6022` → after: `L1406-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1406-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1406-L1416) · [Before (L5970-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L5970-L6022)

```diff
-       static ParseProperties(ee, Me, Pe, Be) {
-         Be || (Be = "");
-         const fe = (0, Qe.c)(Me);
-         for (const Qe in fe) {
-           const Fe = fe[Qe],
-             Ue = ee[Fe.sourceName || Qe],
-             Ke = Fe.type;
-           if (void 0 !== Ue && null !== Ue && ("uniqueId" !== Qe || ge.AllowLoadingUniqueId)) {
-             const ee = Me;
-             switch (Ke) {
-               case 0:
-                 ee[Qe] = Ue;
-                 break;
-               case 1:
-                 Pe && (ee[Qe] = ge._TextureParser(Ue, Pe, Be));
-                 break;
- ... (37 more removed lines; see GitHub link above)
+ 
+       function Lr(rr) {
+         return function(Lr, tr, pr, sr, Kr, br, kr, Sr) {
+           let Rr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             Nr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
+           const yr = rr ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             qr = rr ? 10 : 11,
+             Br = new Cr.b(this, qr);
+           Br.baseWidth = tr, Br.baseHeight = pr, Br.baseDepth = sr, Br.width = tr, Br.height = pr, Br.depth = sr, Br.format = Kr, Br.type = Nr, Br.generateMipMaps = br, Br.samplingMode = Sr, rr ? Br.is3D = !0 : Br.is2DArray = !0, this._doNotHandleContextLost || (Br._bufferView =  … [truncated]
+           const ar = this._getSamplingParameters(Sr, br);
+           return this._gl.texParameteri(yr, this._gl.TEXTURE_MAG_FILTER, ar.mag), this._gl.texParameteri(yr, this._gl.TEXTURE_MIN_FILTER, ar.min), br && this._gl.generateMipmap(yr), this._bindTextureDirectly(yr, null), this._internalTexturesCache.push(Br), Br
```

#### 59. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6025-L6031` → after: `L1419-L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1419-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1419-L1604) · [Before (L6025-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6025-L6031)

```diff
-       static Parse(ee, Me, Pe) {
-         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const Ee = ee();
-         return fe.c && fe.c.AddTagsTo(Ee, Me.tags), ge.ParseProperties(Me, Ee, Pe, Be), Ee
-       }
-       static Clone(ee, Me) {
-         return Fe(ee, Me, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
+ 
+       function tr(rr) {
+         return function(Lr, tr, pr, sr) {
+           let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+             Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+           const br = rr ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             kr = this._getWebGLTextureType(Cr),
+             Sr = this._getInternalFormat(pr),
+             Rr = this._getRGBABufferInternalSizedFormat(Cr, pr);
+           this._bindTextureDirectly(br, Lr, !0), this._unpackFlipY(void 0 === sr || !!sr), this._doNotHandleContextLost || (Lr._bufferView = tr, Lr.format = pr, Lr.invertY = sr, Lr._compression = Kr), Lr.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Kr && … [truncated]
+         }
+       }
+       Sr || (Sr = !0, sr.ThinEngine.prototype.updateRawTexture = function(rr, Lr, tr, pr) {
+         let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+ ... (170 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6033-L6034` → after: `L1606-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1606-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1606-L1816) · [Before (L6033-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6033-L6034)

```diff
-       static Instanciate(ee, Me) {
-         return Fe(ee, Me, !0)
+     });
+     tr(42752);
+     let qr = !1;
+     qr || (qr = !0, sr.ThinEngine.prototype.setDepthStencilTexture = function(rr, Lr, tr, pr) {
+       void 0 !== rr && (Lr && (this._boundUniforms[rr] = Lr), tr && tr.depthStencilTexture ? this._setTexture(rr, tr, !1, !0, pr) : this._setTexture(rr, null, void 0, void 0, pr))
+     });
+     let Br = !1;
+     Br || (Br = !0, sr.ThinEngine.prototype.createRenderTargetCubeTexture = function(rr, Lr) {
+       const tr = this._createHardwareRenderTargetWrapper(!1, !0, rr),
+         pr = {
+           generateMipMaps: !0,
+           generateDepthBuffer: !0,
+           generateStencilBuffer: !1,
+           type: 0,
+           samplingMode: 3,
+           format: 5,
+ ... (195 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6036-L6045` → after: `L1818-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1818-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1818-L1828) · [Before (L6036-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6036-L6045)

```diff
-     }
-     ge.AllowLoadingUniqueId = !1, ge._ImageProcessingConfigurationParser = ee => {
-       throw (0, Be.j)("ImageProcessingConfiguration")
-     }, ge._FresnelParametersParser = ee => {
-       throw (0, Be.j)("FresnelParameters")
-     }, ge._ColorCurvesParser = ee => {
-       throw (0, Be.j)("ColorCurves")
-     }, ge._TextureParser = (ee, Me, Pe) => {
-       throw (0, Be.j)("Texture")
-     }
+       return this._createDepthStencilTexture(rr, Lr, tr)
+     });
+     tr(42809), tr(42845);
+     let ur = !1;
+     ur || (ur = !0, sr.ThinEngine.prototype.enableScissor = function(rr, Lr, tr, pr) {
+       const sr = this._gl;
+       sr.enable(sr.SCISSOR_TEST), sr.scissor(rr, Lr, tr, pr)
+     }, sr.ThinEngine.prototype.disableScissor = function() {
+       const rr = this._gl;
+       rr.disable(rr.SCISSOR_TEST)
+     })
```

#### 62. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6047` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1830) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6047)

```diff
-   42955: (ee, Me, Pe) => {
+   42604: (rr, Lr, tr) => {
```

#### 63. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6049` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1832) · [Before (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6049)

```diff
-       b: () => fe
+       d: () => jr
```

#### 64. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6051` → after: `L1834-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1834-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1834-L1837) · [Before (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6051)

```diff
-     var Be = Pe(42920);
+     var pr = tr(42611),
+       sr = tr(39303),
+       Kr = tr(42622),
+       Cr = tr(42683);
```

#### 65. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6053-L6060` → after: `L1839-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1839-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1839-L1841) · [Before (L6053-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6053-L6060)

```diff
-       get min() {
-         return this._min
-       }
-       get max() {
-         return this._max
-       }
-       get average() {
-         return this._average
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
+         this._enabled = !0, this._rollingFrameTime = new kr(rr)
```

#### 66. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6062-L6063` → after: `L1843-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1843-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1843-L1851) · [Before (L6062-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6062-L6063)

```diff
-       get lastSecAverage() {
-         return this._lastSecAverage
+       sampleFrame() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.b.Now;
+         if (this._enabled) {
+           if (null != this._lastFrameTimeMs) {
+             const Lr = rr - this._lastFrameTimeMs;
+             this._rollingFrameTime.add(Lr)
+           }
+           this._lastFrameTimeMs = rr
+         }
```

#### 67. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6065-L6066` → after: `L1853-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1853-L1854) · [Before (L6065-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6065-L6066)

```diff
-       get current() {
-         return this._current
+       get averageFrameTime() {
+         return this._rollingFrameTime.average
```

#### 68. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6068-L6069` → after: `L1856-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1856-L1857) · [Before (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6068-L6069)

```diff
-       get total() {
-         return this._totalAccumulated
+       get averageFrameTimeVariance() {
+         return this._rollingFrameTime.variance
```

#### 69. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6071-L6072` → after: `L1859-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1859-L1860) · [Before (L6071-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6071-L6072)

```diff
-       get count() {
-         return this._totalValueCount
+       get instantaneousFrameTime() {
+         return this._rollingFrameTime.history(0)
```

#### 70. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6074-L6075` → after: `L1862-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1862-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1862-L1863) · [Before (L6074-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6074-L6075)

```diff
-       constructor() {
-         this._startMonitoringTime = 0, this._min = 0, this._max = 0, this._hasResult = !1, this._hasCurrentValue = !1, this._average = 0, this._lastSecAverage = 0, this._current = 0, this._totalValueCount = 0, this._totalAccumulated = 0, this._lastSecAccumulated = 0, this._lastSe … [truncated]
+       get averageFPS() {
+         return 1e3 / this._rollingFrameTime.average
```

#### 71. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6077-L6078` → after: `L1865-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1865-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1865-L1867) · [Before (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6077-L6078)

```diff
-       fetchNewFrame() {
-         this._totalValueCount++, this._current = 0, this._hasCurrentValue = fe.Enabled, this._lastSecValueCount++
+       get instantaneousFPS() {
+         const rr = this._rollingFrameTime.history(0);
+         return 0 === rr ? 0 : 1e3 / rr
```

#### 72. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6080-L6081` → after: `L1869-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1869-L1870) · [Before (L6080-L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6080-L6081)

```diff
-       addCount(ee, Me) {
-         fe.Enabled && (this._current += ee, this._hasCurrentValue = !0, Me && this._fetchResult())
+       get isSaturated() {
+         return this._rollingFrameTime.isSaturated()
```

#### 73. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6083-L6084` → after: `L1872-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1872-L1873) · [Before (L6083-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6083-L6084)

```diff
-       beginMonitoring() {
-         fe.Enabled && (this._startMonitoringTime = Be.d.Now)
+       enable() {
+         this._enabled = !0
```

#### 74. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6086-L6091` → after: `L1875-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1875-L1876) · [Before (L6086-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6086-L6091)

```diff
-       endMonitoring() {
-         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         if (!fe.Enabled) return;
-         ee && this.fetchNewFrame();
-         const Me = Be.d.Now;
-         this._current = Me - this._startMonitoringTime, this._hasCurrentValue = !0, ee && this._fetchResult()
+       disable() {
+         this._enabled = !1, this._lastFrameTimeMs = null
```

#### 75. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6093-L6094` → after: `L1878-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1878-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1878-L1879) · [Before (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6093-L6094)

```diff
-       RK() {
-         this._fetchResult()
+       get isEnabled() {
+         return this._enabled
```

#### 76. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6096-L6100` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1881-L1882) · [Before (L6096-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6096-L6100)

```diff
-       _fetchResult() {
-         if (!this._hasCurrentValue) return;
-         this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult  … [truncated]
-         const ee = Be.d.Now;
-         ee - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ee, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
+       reset() {
+         this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
```

#### 77. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6112` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1887) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6112)

```diff
-         this.length = 0, this.data = new Array(ee), this._id = Be._GlobalId++
+         this._samples = new Array(rr), this.reset()
```

#### 78. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6114-L6115` → after: `L1889-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1889-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1889-L1895) · [Before (L6114-L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6114-L6115)

```diff
-       push(ee) {
-         this.data[this.length++] = ee, this.length > this.data.length && (this.data.length *= 2)
+       add(rr) {
+         let Lr;
+         if (this.isSaturated()) {
+           const rr = this._samples[this._pos];
+           Lr = rr - this.average, this.average -= Lr / (this._sampleCount - 1), this._m2 -= Lr * (rr - this.average)
+         } else this._sampleCount++;
+         Lr = rr - this.average, this.average += Lr / this._sampleCount, this._m2 += Lr * (rr - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = rr, this._pos++, this._pos %= this._samples.length
```

#### 79. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6117-L6118` → after: `L1897-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1897-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1897-L1900) · [Before (L6117-L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6117-L6118)

```diff
-       forEach(ee) {
-         for (let Me = 0; Me < this.length; Me++) ee(this.data[Me])
+       history(rr) {
+         if (rr >= this._sampleCount || rr >= this._samples.length) return 0;
+         const Lr = this._wrapPosition(this._pos - 1);
+         return this._samples[this._wrapPosition(Lr - rr)]
```

#### 80. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6120-L6121` → after: `L1902-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1902-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1902-L1903) · [Before (L6120-L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6120-L6121)

```diff
-       sort(ee) {
-         this.data.sort(ee)
+       isSaturated() {
+         return this._sampleCount >= this._samples.length
```

#### 81. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6124` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1906) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6124)

```diff
-         this.length = 0
+         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
```

#### 82. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6126-L6127` → after: `L1908-L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1908-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1908-L1910) · [Before (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6126-L6127)

```diff
-       dispose() {
-         this.reset(), this.data && (this.data.length = 0)
+       _wrapPosition(rr) {
+         const Lr = this._samples.length;
+         return (rr % Lr + Lr) % Lr
```

#### 83. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6129-L6132` → after: `L1912-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1912-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L1912-L1975) · [Before (L6129-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6129-L6132)

```diff
-       concat(ee) {
-         if (0 !== ee.length) {
-           this.length + ee.length > this.data.length && (this.data.length = 2 * (this.length + ee.length));
-           for (let Me = 0; Me < ee.length; Me++) this.data[this.length++] = (ee.data || ee)[Me]
+     }
+     var Sr = tr(42697),
+       Rr = tr(41029),
+       Nr = tr(42710),
+       yr = tr(42680),
+       qr = tr(42648);
+ 
+     function Br(rr) {
+       const Lr = function(rr) {
+         if (!(0, qr.h)() || !document.body) return null;
+         const Lr = document.createElement("span");
+         Lr.textContent = "Hg", Lr.style.font = rr;
+         const tr = document.createElement("div");
+         tr.style.display = "inline-block", tr.style.width = "1px", tr.style.height = "0px", tr.style.verticalAlign = "bottom";
+         const pr = document.createElement("div");
+         let sr, Kr;
+ ... (48 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6135-L6137` → after: `L2000-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2000-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2000-L2001) · [Before (L6135-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6135-L6137)

```diff
-       indexOf(ee) {
-         const Me = this.data.indexOf(ee);
-         return Me >= this.length ? -1 : Me
+       static get Version() {
+         return yr.e.Version
```

#### 85. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6139-L6140` → after: `L2003-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2003-L2004) · [Before (L6139-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6139-L6140)

```diff
-       contains(ee) {
-         return -1 !== this.indexOf(ee)
+       static get Instances() {
+         return sr.c.Instances
```

#### 86. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6142-L6146` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2006-L2007) · [Before (L6142-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6142-L6146)

```diff
-     }
-     Be._GlobalId = 0;
-     class fe extends Be {
-       constructor() {
-         super(...arguments), this._duplicateId = 0
+       static get LastCreatedEngine() {
+         return sr.c.LastCreatedEngine
```

#### 87. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6148-L6149` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2009-L2010) · [Before (L6148-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6148-L6149)

```diff
-       push(ee) {
-         super.push(ee), ee.__smartArrayFlags || (ee.__smartArrayFlags = {}), ee.__smartArrayFlags[this._id] = this._duplicateId
+       static get LastCreatedScene() {
+         return sr.c.LastCreatedScene
```

#### 88. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6151-L6152` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2012-L2013) · [Before (L6151-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6151-L6152)

```diff
-       pushNoDuplicate(ee) {
-         return (!ee.__smartArrayFlags || ee.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(ee), !0)
+       static DefaultLoadingScreenFactory(rr) {
+         return yr.e.DefaultLoadingScreenFactory(rr)
```

#### 89. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6154-L6155` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2015-L2016) · [Before (L6154-L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6154-L6155)

```diff
-       reset() {
-         super.reset(), this._duplicateId++
+       get _supportsHardwareTextureRescaling() {
+         return !!jr._RescalePostProcessFactory
```

#### 90. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6157-L6164` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2018-L2019) · [Before (L6157-L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6157-L6164)

```diff
-       concatWithNoDuplicate(ee) {
-         if (0 !== ee.length) {
-           this.length + ee.length > this.data.length && (this.data.length = 2 * (this.length + ee.length));
-           for (let Me = 0; Me < ee.length; Me++) {
-             const Pe = (ee.data || ee)[Me];
-             this.pushNoDuplicate(Pe)
-           }
-         }
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
```

#### 91. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6166-L6174` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2021-L2022) · [Before (L6166-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6166-L6174)

```diff
-     }
-   },
-   43034: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => fe
-     });
-     class Be {
-       static Eval(ee, Me) {
-         return "true" === (ee = ee.match(/\([^()]*\)/g) ? ee.replace(/\([^()]*\)/g, (ee => (ee = ee.slice(1, ee.length - 1), Be._HandleParenthesisContent(ee, Me)))) : Be._HandleParenthesisContent(ee, Me)) || "false" !== ee && Be.Eval(ee, Me)
+       get performanceMonitor() {
+         return this._performanceMonitor
```

#### 92. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6176-L6197` → after: `L2024-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2024-L2026) · [Before (L6176-L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6176-L6197)

```diff
-       static _HandleParenthesisContent(ee, Me) {
-         let Pe;
-         Me = Me || (ee => "true" === ee);
-         const fe = ee.split("||");
-         for (const Ee in fe)
-           if (Object.prototype.hasOwnProperty.call(fe, Ee)) {
-             let ee = Be._SimplifyNegation(fe[Ee].trim());
-             const Ne = ee.split("&&");
-             if (Ne.length > 1)
-               for (let fe = 0; fe < Ne.length; ++fe) {
-                 const Ee = Be._SimplifyNegation(Ne[fe].trim());
-                 if (Pe = "true" !== Ee && "false" !== Ee ? "!" === Ee[0] ? !Me(Ee.substring(1)) : Me(Ee) : "true" === Ee, !Pe) {
-                   ee = "false";
-                   break
-                 }
-               }
- ... (6 more removed lines; see GitHub link above)
+       constructor(rr, Lr, tr) {
+         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         (0, wr.d)(), (0, xr.d)(), super(rr, Lr, tr, pr), this._performanceMonitor = new br, this._drawCalls = new Zr.b, rr && (this._features.supportRenderPasses = !0)
```

#### 93. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6199-L6200` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2028-L2029) · [Before (L6199-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6199-L6200)

```diff
-       static _SimplifyNegation(ee) {
-         return "!true" === (ee = (ee = ee.replace(/^[\s!]+/, (ee => (ee = ee.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ee = "false" : "!false" === ee && (ee = "true"), ee
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
```

#### 94. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6202-L6205` → after: `L2031-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2031-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2031-L2055) · [Before (L6202-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6202-L6205)

```diff
-     }
-     class fe {
-       static EnableFor(ee) {
-         ee._tags = ee._tags || {}, ee.hasTags = () => fe.HasTags(ee), ee.addTags = Me => fe.AddTagsTo(ee, Me), ee.removeTags = Me => fe.RemoveTagsFrom(ee, Me), ee.matchesTagsQuery = Me => fe.MatchesQuery(ee, Me)
+       _sharedInit(rr) {
+         super._sharedInit(rr),
+           function(rr, Lr, tr) {
+             rr._onCanvasFocus = () => {
+               rr.onCanvasFocusObservable.notifyObservers(rr)
+             }, rr._onCanvasBlur = () => {
+               rr.onCanvasBlurObservable.notifyObservers(rr)
+             }, rr._onCanvasContextMenu = Lr => {
+               rr.disableContextMenu && Lr.preventDefault()
+             }, Lr.addEventListener("focus", rr._onCanvasFocus), Lr.addEventListener("blur", rr._onCanvasBlur), Lr.addEventListener("contextmenu", rr._onCanvasContextMenu), rr._onBlur = () => {
+               rr.disablePerformanceMonitorInBackground && rr.performanceMonitor.disable(), rr._windowIsBackground = !0
+             }, rr._onFocus = () => {
+               rr.disablePerformanceMonitorInBackground && rr.performanceMonitor.enable(), rr._windowIsBackground = !1
+             }, rr._onCanvasPointerOut = tr => {
+               document.elementFromPoint(tr.clientX, tr.clientY) !== Lr && rr.onCanvasPointerOutObservable.notifyObservers(tr)
+             };
+ ... (9 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6207-L6208` → after: `L2057-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2057-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2057-L2078) · [Before (L6207-L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6207-L6208)

```diff
-       static DisableFor(ee) {
-         delete ee._tags, delete ee.hasTags, delete ee.addTags, delete ee.removeTags, delete ee.matchesTagsQuery
+       resizeImageBitmap(rr, Lr, tr) {
+         return function(rr, Lr, tr, pr) {
+           const sr = rr.createCanvas(tr, pr).getContext("2d");
+           if (!sr) throw new Error("Unable to get 2d context for resizeImageBitmap");
+           return sr.drawImage(Lr, 0, 0), sr.getImageData(0, 0, tr, pr).data
+         }(this, rr, Lr, tr)
+       }
+       async _createImageBitmapFromSource(rr, Lr) {
+         return await async function(rr, Lr, tr) {
+           return await new Promise(((pr, sr) => {
+             const Kr = new Image;
+             Kr.onload = () => {
+               Kr.decode().then((() => {
+                 rr.createImageBitmap(Kr, tr).then((rr => {
+                   pr(rr)
+                 }))
+ ... (6 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6210-L6215` → after: `L2080-L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2080-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2080-L2081) · [Before (L6210-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6210-L6215)

```diff
-       static HasTags(ee) {
-         if (!ee._tags) return !1;
-         const Me = ee._tags;
-         for (const Pe in Me)
-           if (Object.prototype.hasOwnProperty.call(Me, Pe)) return !0;
-         return !1
+       switchFullscreen(rr) {
+         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(rr)
```

#### 97. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6217-L6225` → after: `L2083-L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2083-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2083-L2087) · [Before (L6217-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6217-L6225)

```diff
-       static GetTags(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!ee._tags) return null;
-         if (Me) {
-           const Me = [];
-           for (const Pe in ee._tags) Object.prototype.hasOwnProperty.call(ee._tags, Pe) && !0 === ee._tags[Pe] && Me.push(Pe);
-           return Me.join(" ")
-         }
-         return ee._tags
+       enterFullscreen(rr) {
+         this.isFullscreen || (this._pointerLockRequested = rr, this._renderingCanvas && function(rr) {
+           const Lr = rr.requestFullscreen || rr.webkitRequestFullscreen;
+           Lr && Lr.call(rr)
+         }(this._renderingCanvas))
```

#### 98. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6227-L6231` → after: `L2089-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2089-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2089-L2093) · [Before (L6227-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6227-L6231)

```diff
-       static AddTagsTo(ee, Me) {
-         if (!Me) return;
-         if ("string" !== typeof Me) return;
-         const Pe = Me.split(" ");
-         for (const Be of Pe) fe._AddTagTo(ee, Be)
+       exitFullscreen() {
+         this.isFullscreen && function() {
+           const rr = document;
+           document.exitFullscreen ? document.exitFullscreen() : rr.webkitCancelFullScreen && rr.webkitCancelFullScreen()
+         }()
```

#### 99. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6233-L6234` → after: `L2095-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2095-L2096) · [Before (L6233-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6233-L6234)

```diff
-       static _AddTagTo(ee, Me) {
-         "" !== (Me = Me.trim()) && "true" !== Me && "false" !== Me && (Me.match(/[\s]/) || Me.match(/^([!]|([|]|[&]){2})/) || (fe.EnableFor(ee), ee._tags[Me] = !0))
+       setDitheringState(rr) {
+         rr ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
```

#### 100. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6236-L6239` → after: `L2098-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2098-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2098-L2099) · [Before (L6236-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6236-L6239)

```diff
-       static RemoveTagsFrom(ee, Me) {
-         if (!fe.HasTags(ee)) return;
-         const Pe = Me.split(" ");
-         for (const Be in Pe) fe._RemoveTagFrom(ee, Pe[Be])
+       setRasterizerState(rr) {
+         rr ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
```

#### 101. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6241-L6242` → after: `L2101-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2101-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2101-L2103) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6241-L6242)

```diff
-       static _RemoveTagFrom(ee, Me) {
-         delete ee._tags[Me]
+       setDirectViewport(rr, Lr, tr, pr) {
+         const sr = this._cachedViewport;
+         return this._cachedViewport = null, this._viewport(rr, Lr, tr, pr), sr
```

#### 102. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6244-L6245` → after: `L2105-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2105-L2106) · [Before (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6244-L6245)

```diff
-       static MatchesQuery(ee, Me) {
-         return void 0 === Me || ("" === Me ? fe.HasTags(ee) : Be.Eval(Me, (Me => fe.HasTags(ee) && ee._tags[Me])))
+       scissorClear(rr, Lr, tr, pr, sr) {
+         this.enableScissor(rr, Lr, tr, pr), this.clear(sr, !0, !0, !0), this.disableScissor()
```

#### 103. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6247-L6257` → after: `L2108-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2108-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2108-L2110) · [Before (L6247-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6247-L6257)

```diff
-     }
-   },
-   43152: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Ee
-     });
-     var Be = Pe(43146),
-       fe = Pe(39579);
-     class Ee {
-       constructor(ee) {
-         this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new fe.d, this._scene = ee
+       getVertexShaderSource(rr) {
+         const Lr = this._gl.getAttachedShaders(rr);
+         return Lr ? this._gl.getShaderSource(Lr[0]) : null
```

#### 104. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6259-L6262` → after: `L2112-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2112-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2112-L2114) · [Before (L6259-L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6259-L6262)

```diff
-       _prepareBuffers() {
-         if (this._vertexBuffers[Be.k.PositionKind]) return;
-         const ee = [];
-         ee.push(1, 1), ee.push(-1, 1), ee.push(-1, -1), ee.push(1, -1), this._vertexBuffers[Be.k.PositionKind] = new Be.k(this._scene.xd(), ee, Be.k.PositionKind, !1, !1, 2), this._buildIndexBuffer()
+       getFragmentShaderSource(rr) {
+         const Lr = this._gl.getAttachedShaders(rr);
+         return Lr ? this._gl.getShaderSource(Lr[1]) : null
```

#### 105. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6264-L6266` → after: `L2116-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2116-L2117) · [Before (L6264-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6264-L6266)

```diff
-       _buildIndexBuffer() {
-         const ee = [];
-         ee.push(0), ee.push(1), ee.push(2), ee.push(0), ee.push(2), ee.push(3), this._indexBuffer = this._scene.xd().createIndexBuffer(ee)
+       set framebufferDimensionsObject(rr) {
+         this._framebufferDimensionsObject = rr, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
```

#### 106. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6268-L6275` → after: `L2119-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2119-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2119-L2122) · [Before (L6268-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6268-L6275)

```diff
-       _getActivePostProcesses(ee) {
-         const Me = this._activePostProcesses;
-         Me.length = 0;
-         for (let Pe = 0; Pe < ee.length; Pe++) {
-           const Be = ee[Pe];
-           Be && Me.push(Be)
-         }
-         return Me
+       _rebuildBuffers() {
+         for (const rr of this.scenes) rr.resetCachedMaterial(), rr._rebuildGeometries();
+         for (const rr of this._virtualScenes) rr.resetCachedMaterial(), rr._rebuildGeometries();
+         super._rebuildBuffers()
```

#### 107. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6277-L6279` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2124-L2125) · [Before (L6277-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6277-L6279)

```diff
-       _rebuild() {
-         const ee = this._vertexBuffers[Be.k.PositionKind];
-         ee && (ee._rebuild(), this._buildIndexBuffer())
+       getFontOffset(rr) {
+         return Br(rr)
```

#### 108. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6281-L6285` → after: `L2127-L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2127-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2127-L2128) · [Before (L6281-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6281-L6285)

```diff
-       _prepareFrame() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         const Pe = this._scene.activeCamera;
-         return !!Pe && (Me = Me || this._getActivePostProcesses(Pe._postProcesses), !(!Me || 0 === Me.length || !this._scene.postProcessesEnabled) && (Me[0].activate(Pe, ee, null !== Me && void 0 !== Me), !0))
+       enterPointerlock() {
+         this._renderingCanvas && er(this._renderingCanvas)
```

#### 109. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6287-L6299` → after: `L2130-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2130-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2130-L2152) · [Before (L6287-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6287-L6299)

```diff
-       directRender(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-           Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.length;
-         const Qe = this._scene.xd();
-         for (let Fe = 0; Fe < Ne; Fe++) {
-           Fe < ee.length - 1 ? ee[Fe + 1].activate(this._scene.activeCamera || this._scene, Me?.texture) : (Me ? Qe.bindFramebuffer(Me, Be, void 0, void 0, Pe, fe) : Ee || Qe.restoreDefaultFramebuffer(), Qe._debugInsertMarker?.(`post process ${ee[Fe].name} output`));
-           const Ne = ee[Fe],
-             ge = Ne.apply();
-           ge && (Ne.onBeforeRenderObservable.notifyObservers(ge), this._prepareBuffers(), Qe.bindBuffers(this._vertexBuffers, this._indexBuffer, ge), Qe.drawElementsType(0, 0, 6), Ne.onAfterRenderObservable.notifyObservers(ge))
+       exitPointerlock() {
+         document.exitPointerLock && document.exitPointerLock()
+       }
+       EY() {
+         this._measureFps(), super.EY()
+       }
+       _deletePipelineContext(rr) {
+         const Lr = rr;
+         Lr && Lr.program && Lr.transformFeedback && (this.deleteTransformFeedback(Lr.transformFeedback), Lr.transformFeedback = null), super._deletePipelineContext(rr)
+       }
+       createShaderProgram(rr, Lr, tr, pr, sr) {
+         let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         sr = sr || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
+         const Cr = super.createShaderProgram(rr, Lr, tr, pr, sr, Kr);
+         return this.onAfterShaderCompilationObservable.notifyObservers(this), Cr
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6301` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2154) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6301)

```diff
-         Qe.setDepthBuffer(!0), Qe.setDepthWrite(!0)
+         return pr.linkProgram(Kr), this.Ea > 1 && sr && this.bindTransformFeedback(null), rr.context = pr, rr.vertexShader = Lr, rr.fragmentShader = tr, rr.isParallelCompiled || this._finalizePipelineContext(rr), Kr
```

#### 111. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6303-L6313` → after: `L2156-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2156-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2156-L2191) · [Before (L6303-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6303-L6313)

```diff
-       _finalizeFrame(ee, Me, Pe, Be) {
-         let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Ee = this._scene.activeCamera;
-         if (!Ee) return;
-         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Be = Be || this._getActivePostProcesses(Ee._postProcesses)).length || !this._scene.postProcessesEnabled) return;
-         const Ne = this._scene.xd();
-         for (let Qe = 0, Fe = Be.length; Qe < Fe; Qe++) {
-           const ge = Be[Qe];
-           if (Qe < Fe - 1 ? ge._outputTexture = Be[Qe + 1].activate(Ee, Me?.texture) : (Me ? (Ne.bindFramebuffer(Me, Pe, void 0, void 0, fe), ge._outputTexture = Me) : (Ne.restoreDefaultFramebuffer(), ge._outputTexture = null), Ne._debugInsertMarker?.(`post process ${Be[Qe].name} … [truncated]
-           const Ue = ge.apply();
-           Ue && (ge.onBeforeRenderObservable.notifyObservers(Ue), this._prepareBuffers(), Ne.bindBuffers(this._vertexBuffers, this._indexBuffer, Ue), Ne.drawElementsType(0, 0, 6), ge.onAfterRenderObservable.notifyObservers(Ue))
+       _releaseTexture(rr) {
+         super._releaseTexture(rr)
+       }
+       _releaseRenderTargetWrapper(rr) {
+         super._releaseRenderTargetWrapper(rr);
+         for (const Lr of this.scenes) {
+           for (const tr of Lr.postProcesses) tr._outputTexture === rr && (tr._outputTexture = null);
+           for (const tr of Lr.cameras)
+             for (const Lr of tr._postProcesses) Lr && Lr._outputTexture === rr && (Lr._outputTexture = null)
+         }
+       }
+       _rescaleTexture(rr, Lr, tr, pr, sr) {
+         this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDG … [truncated]
+         const Kr = this.createRenderTargetTexture({
+           width: Lr.width,
+           height: Lr.height
+ ... (20 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6315` → after: `L2193-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2193-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2193-L2268) · [Before (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6315)

```diff
-         Ne.setDepthBuffer(!0), Ne.setDepthWrite(!0), Ne.setAlphaMode(0)
+       }
+       wrapWebGLTexture(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+           sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const Cr = new Nr.e(rr, this._gl),
+           br = new pr.b(this, 15, !0);
+         return br._hardwareTexture = Cr, br.baseWidth = sr, br.baseHeight = Kr, br.width = sr, br.height = Kr, br.isReady = !0, br.useMipMaps = Lr, this.updateTextureSamplingMode(tr, br), br
+       }
+       updateWrappedWebGLTexture(rr, Lr) {
+         if (15 !== rr.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
+         for (const pr of this._renderTargetWrapperCache)
+           if (pr.textures?.includes(rr)) {
+             if (pr.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
+             if (pr._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
+ ... (60 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6318-L6319` → after: `L2271-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2271-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2271-L2276) · [Before (L6318-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6318-L6319)

```diff
-         const ee = this._vertexBuffers[Be.k.PositionKind];
-         ee && (ee.dispose(), this._vertexBuffers[Be.k.PositionKind] = null), this._indexBuffer && (this._scene.xd()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
+           function(rr, Lr) {
+             1 === sr.c.Instances.length && yr.e.audioEngine && (yr.e.audioEngine.dispose(), yr.e.audioEngine = null);
+             const tr = rr.getHostWindow();
+             tr && "function" === typeof tr.removeEventListener && (tr.removeEventListener("blur", rr._onBlur), tr.removeEventListener("focus", rr._onFocus)), Lr && (Lr.removeEventListener("focus", rr._onCanvasFocus), Lr.removeEventListener("blur", rr._onCanvasBlur), Lr.removeEven … [truncated]
+           }(this, this._renderingCanvas), super.dispose()
```

#### 114. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6323` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2281) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6323)

```diff
-   43172: (ee, Me, Pe) => {
+   42754: (rr, Lr, tr) => {
```

#### 115. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6325` → after: `L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2283) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6325)

```diff
-       e: () => ge
+       b: () => sr
```

#### 116. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6327-L6335` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2285) · [Before (L6327-L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6327-L6335)

```diff
-     var Be = Pe(43112),
-       fe = Pe(39549);
-     const Ee = [],
-       Ne = [];
-     let Qe = !1;
- 
-     function Fe(ee, Me) {
-       for (; ee.length < Me;) ee.push(void 0)
-     }
+     var pr = tr(42717);
```

#### 117. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6337-L6461` → after: `L2287-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2287-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2287-L2288) · [Before (L6337-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6337-L6461)

```diff
-       set opaqueSortCompareFn(ee) {
-         this._opaqueSortCompareFn = ee || ge.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
-       }
-       set alphaTestSortCompareFn(ee) {
-         this._alphaTestSortCompareFn = ee || ge.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
-       }
-       set transparentSortCompareFn(ee) {
-         this._transparentSortCompareFn = ee || ge.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
-       }
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         this.index = ee, this._opaqueSubMeshes = new Be.g(256), this._transparentSubMeshes = new Be.g(256), this._alphaTestSubMeshes = new Be.g(256), this._depthOnlySubMeshes = new Be.g(256), this._particleSystems = new Be.g(256), this._spriteManagers = new Be.g(256), this._empty … [truncated]
-       }
-       render(ee, Me, Pe, Be) {
- ... (109 more removed lines; see GitHub link above)
+       get depthStencilTexture() {
+         return this._depthStencilTexture
```

#### 118. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6463-L6464` → after: `L2290-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2290-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2290-L2291) · [Before (L6463-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6463-L6464)

```diff
-       static defaultTransparentSortCompare(ee, Me) {
-         return ee._alphaIndex > Me._alphaIndex ? 1 : ee._alphaIndex < Me._alphaIndex ? -1 : ge.backToFrontSortCompare(ee, Me)
+       setDepthStencilTexture(rr) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = rr, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, r … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6466-L6467` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2293-L2294) · [Before (L6466-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6466-L6467)

```diff
-       static backToFrontSortCompare(ee, Me) {
-         return ee._distanceToCamera < Me._distanceToCamera ? 1 : ee._distanceToCamera > Me._distanceToCamera ? -1 : 0
+       get depthStencilTextureWithStencil() {
+         return this._depthStencilTextureWithStencil
```

#### 120. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6469-L6470` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2296-L2297) · [Before (L6469-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6469-L6470)

```diff
-       static frontToBackSortCompare(ee, Me) {
-         return ee._distanceToCamera < Me._distanceToCamera ? -1 : ee._distanceToCamera > Me._distanceToCamera ? 1 : 0
+       get isCube() {
+         return this._isCube
```

#### 121. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6472-L6475` → after: `L2299-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2299-L2300) · [Before (L6472-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6472-L6475)

```diff
-       static PainterSortCompare(ee, Me) {
-         const Pe = ee.getMesh(),
-           Be = Me.getMesh();
-         return Pe.material && Be.material ? Pe.material.uniqueId - Be.material.uniqueId : Pe.uniqueId - Be.uniqueId
+       get isMulti() {
+         return this._isMulti
```

#### 122. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6477-L6478` → after: `L2302-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2302-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2302-L2303) · [Before (L6477-L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6477-L6478)

```diff
-       prepare() {
-         this._opaqueSubMeshes.reset(), this._transparentSubMeshes.reset(), this._alphaTestSubMeshes.reset(), this._depthOnlySubMeshes.reset(), this._particleSystems.reset(), this.prepareSprites(), this._edgesRenderers.reset(), this._empty = !0
+       get is2DArray() {
+         return this.layers > 0
```

#### 123. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6480-L6481` → after: `L2305-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2305-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2305-L2306) · [Before (L6480-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6480-L6481)

```diff
-       prepareSprites() {
-         this._spriteManagers.reset()
+       get is3D() {
+         return this.depth > 0
```

#### 124. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6483-L6484` → after: `L2308-L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2308-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2308-L2309) · [Before (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6483-L6484)

```diff
-       dispose() {
-         this._opaqueSubMeshes.dispose(), this._transparentSubMeshes.dispose(), this._alphaTestSubMeshes.dispose(), this._depthOnlySubMeshes.dispose(), this._particleSystems.dispose(), this._spriteManagers.dispose(), this._edgesRenderers.dispose()
+       get size() {
+         return this.width
```

#### 125. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6486-L6487` → after: `L2311-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2311-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2311-L2312) · [Before (L6486-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6486-L6487)

```diff
-       dispatch(ee, Me, Pe) {
-         void 0 === Me && (Me = ee.getMesh()), void 0 === Pe && (Pe = ee.jd()), null !== Pe && void 0 !== Pe && (Pe.needAlphaBlendingForMesh(Me) ? this._transparentSubMeshes.push(ee) : Pe.needAlphaTestingForMesh(Me) ? (Pe.needDepthPrePass && !this.disableDepthPrePass && this._dept … [truncated]
+       get width() {
+         return this._size.width ?? this._size
```

#### 126. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6489-L6490` → after: `L2314-L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2314-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2314-L2315) · [Before (L6489-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6489-L6490)

```diff
-       dispatchSprites(ee) {
-         this._spriteManagers.push(ee), this._empty = !1
+       get height() {
+         return this._size.height ?? this._size
```

#### 127. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6492-L6493` → after: `L2317-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2317-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2317-L2318) · [Before (L6492-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6492-L6493)

```diff
-       dispatchParticles(ee) {
-         this._particleSystems.push(ee), this._empty = !1
+       get layers() {
+         return this._size.layers || 0
```

#### 128. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6495-L6505` → after: `L2320-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2320-L2321) · [Before (L6495-L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6495-L6505)

```diff
-       _renderParticles(ee) {
-         if (0 === this._particleSystems.length) return;
-         const Me = this._scene.activeCamera;
-         this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
-         for (let Pe = 0; Pe < this._particleSystems.length; Pe++) {
-           const Be = this._particleSystems.data[Pe];
-           if (0 === (Me && Me.layerMask & Be.layerMask)) continue;
-           const fe = Be.emitter;
-           fe.position && ee && -1 === ee.indexOf(fe) || this._scene._activeParticles.addCount(Be.render(), !1)
-         }
-         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       get depth() {
+         return this._size.depth || 0
```

#### 129. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6507-L6515` → after: `L2323-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2323-L2324) · [Before (L6507-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6507-L6515)

```diff
-       _renderSprites() {
-         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
-         const ee = this._scene.activeCamera;
-         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
-         for (let Me = 0; Me < this._spriteManagers.length; Me++) {
-           const Pe = this._spriteManagers.data[Me];
-           0 !== (ee && ee.layerMask & Pe.layerMask) && Pe.render()
-         }
-         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       get texture() {
+         return this._textures?.[0] ?? null
```

#### 130. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6517-L6528` → after: `L2326-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2326-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2326-L2327) · [Before (L6517-L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6517-L6528)

```diff
-     }
-     ge._ZeroVector = fe.v.Zero()
-   },
-   43163: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Ee
-     });
-     var Be = Pe(43172);
-     class fe {}
-     class Ee {
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
+       get textures() {
+         return this._textures
```

#### 131. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6530-L6532` → after: `L2329-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2329-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2329-L2330) · [Before (L6530-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6530-L6532)

```diff
-       set disableDepthPrePass(ee) {
-         this._disableDepthPrePass = ee;
-         for (const Me of this._renderingGroups) Me.disableDepthPrePass = ee
+       get faceIndices() {
+         return this._faceIndices
```

#### 132. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6534-L6535` → after: `L2332-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2332-L2333) · [Before (L6534-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6534-L6535)

```diff
-       get maintainStateBetweenFrames() {
-         return this._maintainStateBetweenFrames
+       get layerIndices() {
+         return this._layerIndices
```

#### 133. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6537-L6538` → after: `L2335-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2335-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2335-L2340) · [Before (L6537-L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6537-L6538)

```diff
-       set maintainStateBetweenFrames(ee) {
-         ee !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ee, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
+       getBaseArrayLayer(rr) {
+         if (!this._textures) return -1;
+         const Lr = this._textures[rr],
+           tr = this._layerIndices?.[rr] ?? 0,
+           pr = this._faceIndices?.[rr] ?? 0;
+         return Lr.isCube ? 6 * tr + pr : Lr.is3D ? 0 : tr
```

#### 134. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6540-L6546` → after: `L2342-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2342-L2343) · [Before (L6540-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6540-L6546)

```diff
-       restoreDispachedFlags() {
-         for (const ee of this._scene.meshes)
-           if (ee.aJ)
-             for (const Me of ee.aJ) Me._wasDispatched = !1;
-         if (this._scene.spriteManagers)
-           for (const ee of this._scene.spriteManagers) ee._wasDispatched = !1;
-         for (const ee of this._scene.GJ) ee._wasDispatched = !1
+       get samples() {
+         return this._samples
```

#### 135. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6548-L6600` → after: `L2345-L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2345-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2345-L2350) · [Before (L6548-L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6548-L6600)

```diff
-       constructor(ee) {
-         this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderin … [truncated]
-         for (let Me = Ee.MIN_RENDERINGGROUPS; Me < Ee.MAX_RENDERINGGROUPS; Me++) this._autoClearDepthStencil[Me] = {
-           autoClear: !0,
-           depth: !0,
-           stencil: !0
-         }
-       }
-       get renderingGroups() {
-         return this._renderingGroups
-       }
-       getRenderingGroup(ee) {
-         const Me = ee || 0;
-         return this._prepareRenderingGroup(Me), this._renderingGroups[Me]
-       }
-       _clearDepthStencilBuffer() {
- ... (37 more removed lines; see GitHub link above)
+       setSamples(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.samples === rr && !tr) return rr;
+         const pr = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, rr, Lr) : this._engine.updateRenderTargetTextureSampleCount(this, rr);
+         return this._samples = rr, pr
```

#### 136. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6602-L6607` → after: `L2352-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2352-L2353) · [Before (L6602-L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6602-L6607)

```diff
-       reset() {
-         if (!this.maintainStateBetweenFrames)
-           for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
-             const Me = this._renderingGroups[ee];
-             Me && Me.prepare()
-           }
+       resolveMSAATextures() {
+         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
```

#### 137. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6609-L6614` → after: `L2355-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2355-L2356) · [Before (L6609-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6609-L6614)

```diff
-       resetSprites() {
-         if (!this.maintainStateBetweenFrames)
-           for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
-             const Me = this._renderingGroups[ee];
-             Me && Me.prepareSprites()
-           }
+       generateMipMaps() {
+         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6616-L6617` → after: `L2358-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2358-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2358-L2359) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6616-L6617)

```diff
-       dispose() {
-         this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
+       constructor(rr, Lr, tr, pr, sr) {
+         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6619-L6623` → after: `L2361-L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2361-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2361-L2367) · [Before (L6619-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6619-L6623)

```diff
-       freeRenderingGroups() {
-         for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
-           const Me = this._renderingGroups[ee];
-           Me && Me.dispose()
-         }
+       setTextures(rr) {
+         Array.isArray(rr) ? this._textures = rr : this._textures = rr ? [rr] : null
+       }
+       setTexture(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._textures || (this._textures = []), this._textures[Lr] !== rr && (this._textures[Lr] && tr && this._textures[Lr].dispose(), this._textures[Lr] = rr)
```

#### 140. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6625-L6626` → after: `L2369-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2369-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2369-L2370) · [Before (L6625-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6625-L6626)

```diff
-       _prepareRenderingGroup(ee) {
-         void 0 === this._renderingGroups[ee] && (this._renderingGroups[ee] = new Be.e(ee, this._scene, this._customOpaqueSortCompareFn[ee], this._customAlphaTestSortCompareFn[ee], this._customTransparentSortCompareFn[ee]), this._renderingGroups[ee].disableDepthPrePass = this._dis … [truncated]
+       setLayerAndFaceIndices(rr, Lr) {
+         this._layerIndices = rr, this._faceIndices = Lr
```

#### 141. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6628-L6629` → after: `L2372-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2372-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2372-L2376) · [Before (L6628-L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6628-L6629)

```diff
-       dispatchSprites(ee) {
-         this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(ee.renderingGroupId).dispatchSprites(ee))
+       setLayerAndFaceIndex() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lr = arguments.length > 1 ? arguments[1] : void 0,
+           tr = arguments.length > 2 ? arguments[2] : void 0;
+         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Lr && Lr >= 0 && (this._layerIndices[rr] = Lr), void 0 !== tr && tr >= 0 && (this._faceIndices[rr] = tr)
```

#### 142. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6631-L6632` → after: `L2378-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2378-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2378-L2399) · [Before (L6631-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6631-L6632)

```diff
-       dispatchParticles(ee) {
-         this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(ee.renderingGroupId).dispatchParticles(ee))
+       createDepthStencilTexture() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           Kr = arguments.length > 5 ? arguments[5] : void 0;
+         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = tr, this._depthStencilTextureLabel = Kr, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
+           bilinearFiltering: Lr,
+           comparisonFunction: rr,
+           generateStencil: tr,
+           isCube: this._isCube,
+           samples: pr,
+           depthTextureFormat: sr,
+           label: Kr
+         }, this), this._depthStencilTexture
+ ... (6 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6634-L6635` → after: `L2401-L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2401-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2401-L2402) · [Before (L6634-L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6634-L6635)

```diff
-       dispatch(ee, Me, Pe) {
-         void 0 === Me && (Me = ee.getMesh()), this.maintainStateBetweenFrames && ee._wasDispatched || (ee._wasDispatched = !0, this.getRenderingGroup(Me.renderingGroupId).dispatch(ee, Me, Pe))
+       _swapAndDie(rr) {
+         this.texture && this.texture._swapAndDie(rr), this._textures = null, this.dispose(!0)
```

#### 144. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6637-L6643` → after: `L2404-L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2404-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2404-L2466) · [Before (L6637-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6637-L6643)

```diff
-       setRenderingOrder(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         if (this._customOpaqueSortCompareFn[ee] = Me, this._customAlphaTestSortCompareFn[ee] = Pe, this._customTransparentSortCompareFn[ee] = Be, this._renderingGroups[ee]) {
-           const Me = this._renderingGroups[ee];
-           Me.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ee], Me.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ee], Me.transparentSortCompareFn = this._customTransparentSortCompareFn[ee]
+       _cloneRenderTargetWrapper() {
+         let rr = null;
+         if (this._isMulti) {
+           const Lr = this.textures;
+           if (Lr && Lr.length > 0) {
+             let tr = !1,
+               pr = Lr.length,
+               sr = -1;
+             const Kr = Lr[Lr.length - 1]._source;
+             14 !== Kr && 12 !== Kr || (tr = !0, sr = Lr[Lr.length - 1].format, pr--);
+             const Cr = [],
+               br = [],
+               kr = [],
+               Sr = [],
+               Rr = [],
+               Nr = [],
+ ... (47 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6646-L6652` → after: `L2470-L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2470-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2470-L2484) · [Before (L6646-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6646-L6652)

```diff
-       setRenderingAutoClearDepthStencil(ee, Me) {
-         let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._autoClearDepthStencil[ee] = {
-           autoClear: Me,
-           depth: Pe,
-           stencil: Be
+       _swapRenderTargetWrapper(rr) {
+         if (this._textures && rr._textures)
+           for (let Lr = 0; Lr < this._textures.length; ++Lr) this._textures[Lr]._swapAndDie(rr._textures[Lr], !1), rr._textures[Lr].isReady = !0;
+         this._depthStencilTexture && rr._depthStencilTexture && (this._depthStencilTexture._swapAndDie(rr._depthStencilTexture), rr._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       }
+       _rebuild() {
+         const rr = this._cloneRenderTargetWrapper();
+         if (rr) {
+           if (this._depthStencilTexture) {
+             const Lr = this._depthStencilTexture.samplingMode,
+               tr = this._depthStencilTexture.format,
+               pr = 2 === Lr || 3 === Lr || 11 === Lr;
+             rr.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, pr, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, tr, this._depthStencilTextureLabel)
+           }
+           this.samples > 1 && rr.setSamples(this.samples), rr._swapRenderTargetWrapper(this), rr.dispose()
```

#### 146. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6655-L6656` → after: `L2487-L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2487-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2487-L2493) · [Before (L6655-L6656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6655-L6656)

```diff
-       getAutoClearDepthStencilSetup(ee) {
-         return this._autoClearDepthStencil[ee]
+       releaseTextures() {
+         if (this._textures)
+           for (let rr = 0; rr < this._textures.length; ++rr) this._textures[rr].dispose();
+         this._textures = null
+       }
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
```

#### 147. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6661` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2497) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6661)

```diff
-   42929: (ee, Me, Pe) => {
+   43203: (rr, Lr, tr) => {
```

#### 148. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6663` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2499) · [Before (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6663)

```diff
-       e: () => Be
+       b: () => pr
```

#### 149. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6666-L6673` → after: `L2502-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2502-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2502-L2503) · [Before (L6666-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6666-L6673)

```diff
-       constructor(ee) {
-         this._supportBlendParametersPerTarget = ee, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
-       }
-       get isDirty() {
-         return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
-       }
-       get alphaBlend() {
-         return this._numTargetEnabled > 0
+       static get ForceFullSceneLoadingForIncremental() {
+         return pr._ForceFullSceneLoadingForIncremental
```

#### 150. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6675-L6676` → after: `L2505-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2505-L2506) · [Before (L6675-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6675-L6676)

```diff
-       set alphaBlend(ee) {
-         this.setAlphaBlend(ee)
+       static set ForceFullSceneLoadingForIncremental(rr) {
+         pr._ForceFullSceneLoadingForIncremental = rr
```

#### 151. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6678-L6680` → after: `L2508-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2508-L2509) · [Before (L6678-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6678-L6680)

```diff
-       setAlphaBlend(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this._alphaBlend[Me] !== ee && (ee ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Me] = ee, this._isAlphaBlendDirty = !0)
+       static get ShowLoadingScreen() {
+         return pr._ShowLoadingScreen
```

#### 152. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6682-L6683` → after: `L2511-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2511-L2512) · [Before (L6682-L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6682-L6683)

```diff
-       setAlphaBlendConstants(ee, Me, Pe, Be) {
-         this._blendConstants[0] === ee && this._blendConstants[1] === Me && this._blendConstants[2] === Pe && this._blendConstants[3] === Be || (this._blendConstants[0] = ee, this._blendConstants[1] = Me, this._blendConstants[2] = Pe, this._blendConstants[3] = Be, this._isBlendCo … [truncated]
+       static set ShowLoadingScreen(rr) {
+         pr._ShowLoadingScreen = rr
```

#### 153. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6685-L6687` → after: `L2514-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2514-L2515) · [Before (L6685-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6685-L6687)

```diff
-       setAlphaBlendFunctionParameters(ee, Me, Pe, Be) {
-         const fe = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
-         this._blendFunctionParameters[fe + 0] === ee && this._blendFunctionParameters[fe + 1] === Me && this._blendFunctionParameters[fe + 2] === Pe && this._blendFunctionParameters[fe + 3] === Be || (this._blendFunctionParameters[fe + 0] = ee, this._blendFunctionParameters[fe +  … [truncated]
+       static get loggingLevel() {
+         return pr._LoggingLevel
```

#### 154. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6689-L6691` → after: `L2517-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2517-L2518) · [Before (L6689-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6689-L6691)

```diff
-       setAlphaEquationParameters(ee, Me) {
-         const Pe = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
-         this._blendEquationParameters[Pe + 0] === ee && this._blendEquationParameters[Pe + 1] === Me || (this._blendEquationParameters[Pe + 0] = ee, this._blendEquationParameters[Pe + 1] = Me, this._isBlendEquationParametersDirty = !0)
+       static set loggingLevel(rr) {
+         pr._LoggingLevel = rr
```

#### 155. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6693-L6728` → after: `L2520-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2520-L2521) · [Before (L6693-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6693-L6728)

```diff
-       reset() {
-         this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this. … [truncated]
-       }
-       apply(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._numTargets !== Me && (this._numTargets = Me, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== Pe && (this._blendDisabledTargetsMask = Pe, this._isAlphaBlendDirty = !0), !this.isDirty) return;
-         if (this._isBlendConstantsDirty && (ee.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Me || !this._supportBlendParametersPerTarget) {
-           if (this._isAlphaBlendDirty) {
-             if (Me > 1 && 0 !== Pe && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
-             this._alphaBlend[0] && 0 === (1 & Pe) ? ee.enable(ee.BLEND) : ee.disable(ee.BLEND), this._isAlphaBlendDirty = !1
-           }
-           return this._isBlendFunctionParametersDirty && (ee.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEq … [truncated]
-         }
-         const Be = ee;
-         if (this._isAlphaBlendDirty) {
- ... (20 more removed lines; see GitHub link above)
+       static get CleanBoneMatrixWeights() {
+         return pr._CleanBoneMatrixWeights
```

#### 156. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6730-L6796` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2523-L2524) · [Before (L6730-L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6730-L6796)

```diff
-       setAlphaMode(ee, Me) {
-         let Pe = 32774;
-         switch (ee) {
-           case 0:
-             break;
-           case 7:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Me);
-             break;
-           case 8:
-           case 14:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Me);
-             break;
-           case 2:
-             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Me);
-             break;
-           case 6:
- ... (51 more removed lines; see GitHub link above)
+       static set CleanBoneMatrixWeights(rr) {
+         pr._CleanBoneMatrixWeights = rr
```

#### 157. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6800` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2529) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6800)

```diff
-   43192: (ee, Me, Pe) => {
+   42853: (rr, Lr, tr) => {
```

#### 158. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6804-L6805` → after: `L2533-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2533-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2533-L2546) · [Before (L6804-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6804-L6805)

```diff
-     class Be {}
-     Be._IsPickingAvailable = !1
+     var pr = tr(41029);
+     const sr = new Map;
+ 
+     function Kr(rr, Lr) {
+       (function(rr) {
+         return sr.delete(rr)
+       })(rr) && pr.b.Warn(`Extension with the name '${rr}' already exists`), sr.set(rr, Lr)
+     }
+ 
+     function Cr(rr, Lr) {
+       "image/ktx" !== Lr && "image/ktx2" !== Lr || (rr = ".ktx"), sr.has(rr) || (rr.endsWith(".ies") && Kr(".ies", (async () => await tr.e(643).then((() => tr(55043))).then((rr => new rr._IESTextureLoader)))), rr.endsWith(".dds") && Kr(".dds", (async () => await tr.e(641).then((( … [truncated]
+       const pr = sr.get(rr);
+       return pr ? Promise.resolve(pr(Lr)) : null
+     }
```

#### 159. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6807` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2548) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6807)

```diff
-   43100: (ee, Me, Pe) => {
+   43227: (rr, Lr, tr) => {
```

#### 160. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6812-L6822` → after: `L2553-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2553-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2553-L2558) · [Before (L6812-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6812-L6822)

```diff
-     var Be = Pe(43104),
-       fe = Pe(42909),
-       Ee = Pe(42920),
-       Ne = Pe(39579),
-       Qe = Pe(43112);
-     class Fe {
-       constructor() {
-         this._count = 0, this._data = {}
-       }
-       tV(ee) {
-         this.clear(), ee.forEach(((ee, Me) => this.add(ee, Me)))
+     var pr = tr(43077),
+       sr = tr(42800),
+       Kr = tr(39332);
+     class Cr extends pr.c {
+       get Ztr() {
+         return this._subMaterials
```

#### 161. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6824-L6826` → after: `L2560-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2560-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2560-L2561) · [Before (L6824-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6824-L6826)

```diff
-       get(ee) {
-         const Me = this._data[ee];
-         if (void 0 !== Me) return Me
+       set Ztr(rr) {
+         this._subMaterials = rr, this._hookArray(rr)
```

#### 162. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6828-L6830` → after: `L2563-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2563-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2563-L2564) · [Before (L6828-L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6828-L6830)

```diff
-       getOrAddWithFactory(ee, Me) {
-         let Pe = this.get(ee);
-         return void 0 !== Pe || (Pe = Me(ee), Pe && this.add(ee, Pe)), Pe
+       getChildren() {
+         return this.Ztr
```

#### 163. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6832-L6837` → after: `L2566-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2566-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2566-L2567) · [Before (L6832-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6832-L6837)

```diff
-       getOrAdd(ee, Me) {
-         const Pe = this.get(ee);
-         return void 0 !== Pe ? Pe : (this.add(ee, Me), Me)
-       }
-       contains(ee) {
-         return void 0 !== this._data[ee]
+       constructor(rr, Lr) {
+         super(rr, Lr, !0), this._waitingSubMaterialsUniqueIds = [], this.rM().addMultiMaterial(this), this.Ztr = [], this._storeEffectOnSubMeshes = !0
```

#### 164. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6839-L6840` → after: `L2569-L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2569-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2569-L2581) · [Before (L6839-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6839-L6840)

```diff
-       add(ee, Me) {
-         return void 0 === this._data[ee] && (this._data[ee] = Me, ++this._count, !0)
+       _hookArray(rr) {
+         var Lr = this;
+         const tr = rr.push;
+         rr.push = function() {
+           for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
+           const Cr = tr.apply(rr, sr);
+           return Lr._markAllSubMeshesAsTexturesDirty(), Cr
+         };
+         const pr = rr.splice;
+         rr.splice = (Lr, tr) => {
+           const sr = pr.call(rr, Lr, tr ?? rr.length);
+           return this._markAllSubMeshesAsTexturesDirty(), sr
+         }
```

#### 165. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6842-L6843` → after: `L2583-L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2583-L2584) · [Before (L6842-L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6842-L6843)

```diff
-       set(ee, Me) {
-         return void 0 !== this._data[ee] && (this._data[ee] = Me, !0)
+       getSubMaterial(rr) {
+         return rr < 0 || rr >= this.Ztr.length ? this.rM().defaultMaterial : this.Ztr[rr]
```

#### 166. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6845-L6847` → after: `L2586-L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2586-L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2586-L2587) · [Before (L6845-L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6845-L6847)

```diff
-       getAndRemove(ee) {
-         const Me = this.get(ee);
-         return void 0 !== Me ? (delete this._data[ee], --this._count, Me) : null
+       getActiveTextures() {
+         return super.getActiveTextures().concat(...this.Ztr.map((rr => rr ? rr.getActiveTextures() : [])))
```

#### 167. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6849-L6850` → after: `L2589-L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2589-L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2589-L2593) · [Before (L6849-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6849-L6850)

```diff
-       remove(ee) {
-         return !!this.contains(ee) && (delete this._data[ee], --this._count, !0)
+       hasTexture(rr) {
+         if (super.hasTexture(rr)) return !0;
+         for (let Lr = 0; Lr < this.Ztr.length; Lr++)
+           if (this.Ztr[Lr]?.hasTexture(rr)) return !0;
+         return !1
```

#### 168. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6852-L6853` → after: `L2595-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2595-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2595-L2596) · [Before (L6852-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6852-L6853)

```diff
-       clear() {
-         this._data = {}, this._count = 0
+       getClassName() {
+         return "MultiMaterial"
```

#### 169. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6855-L6856` → after: `L2598-L2609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2598-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2598-L2609) · [Before (L6855-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6855-L6856)

```diff
-       get count() {
-         return this._count
+       isReadyForSubMesh(rr, Lr, tr) {
+         for (let pr = 0; pr < this.Ztr.length; pr++) {
+           const sr = this.Ztr[pr];
+           if (sr) {
+             if (sr._storeEffectOnSubMeshes) {
+               if (!sr.isReadyForSubMesh(rr, Lr, tr)) return !1;
+               continue
+             }
+             if (!sr.isReady(rr)) return !1
+           }
+         }
+         return !0
```

#### 170. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6858-L6860` → after: `L2611-L2616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2611-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2611-L2616) · [Before (L6858-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6858-L6860)

```diff
-       forEach(ee) {
-         for (const Me in this._data) {
-           ee(Me, this._data[Me])
+       clone(rr, Lr) {
+         const tr = new Cr(rr, this.rM());
+         for (let pr = 0; pr < this.Ztr.length; pr++) {
+           let sr;
+           const Kr = this.Ztr[pr];
+           sr = Lr && Kr ? Kr.clone(rr + "-" + Kr.name) : this.Ztr[pr], tr.Ztr.push(sr)
```

#### 171. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6863-L6866` → after: `L2620-L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2620-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2620-L2625) · [Before (L6863-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6863-L6866)

```diff
-       first(ee) {
-         for (const Me in this._data) {
-           const Pe = ee(Me, this._data[Me]);
-           if (Pe) return Pe
+       serialize() {
+         const rr = {};
+         rr.name = this.name, rr.id = this.id, rr.uniqueId = this.uniqueId, sr.e && (rr.tags = sr.e.GetTags(this)), rr.materialsUniqueIds = [], rr.materials = [];
+         for (let Lr = 0; Lr < this.Ztr.length; Lr++) {
+           const tr = this.Ztr[Lr];
+           tr ? (rr.materialsUniqueIds.push(tr.uniqueId), rr.materials.push(tr.id)) : (rr.materialsUniqueIds.push(null), rr.materials.push(null))
```

#### 172. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6868` → after: `L2627-L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2627-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2627-L2638) · [Before (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6868)

```diff
-         return null
+         return rr
+       }
+       dispose(rr, Lr, tr) {
+         const pr = this.rM();
+         if (!pr) return;
+         if (tr)
+           for (let Kr = 0; Kr < this.Ztr.length; Kr++) {
+             const tr = this.Ztr[Kr];
+             tr && tr.dispose(rr, Lr)
+           }
+         const sr = pr.multiMaterials.indexOf(this);
+         sr >= 0 && pr.multiMaterials.splice(sr, 1), super.dispose(rr, Lr)
```

#### 173. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6871-L6875` → after: `L2641-L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2641-L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2641-L2678) · [Before (L6871-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6871-L6875)

```diff
-     var ge = Pe(43034),
-       Ue = Pe(39549),
-       Ke = Pe(43115),
-       ke = Pe(43134),
-       ie = Pe(43142);
+     let br = !1;
+ 
+     function kr(rr, Lr) {
+       const tr = new Cr(rr.name, Lr);
+       if (tr.id = rr.id, tr._loadedUniqueId = rr.uniqueId, sr.e && sr.e.AddTagsTo(tr, rr.tags), rr.materialsUniqueIds) tr._waitingSubMaterialsUniqueIds = rr.materialsUniqueIds;
+       else
+         for (const pr of rr.materials) tr.Ztr.push(Lr.getLastMaterialById(pr));
+       return tr
+     }
+ 
+     function Sr() {
+       br || (br = !0, Cr.ParseMultiMaterial = kr, (0, Kr.h)("BABYLON.MultiMaterial", Cr))
+     }
+   },
+   42997: (rr, Lr, tr) => {
+     tr.d(Lr, {
+ ... (22 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6877-L6878` → after: `L2680-L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2680-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2680-L2681) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6877-L6878)

```diff
-       constructor(ee, Me, Pe, Be, fe, Ee) {
-         this.source = ee, this.pointerX = Me, this.pointerY = Pe, this.meshUnderPointer = Be, this.sourceEvent = fe, this.additionalData = Ee
+       constructor() {
+         this.preScaled = !1, this.l00 = pr.r.Zero(), this.l1_1 = pr.r.Zero(), this.l10 = pr.r.Zero(), this.l11 = pr.r.Zero(), this.l2_2 = pr.r.Zero(), this.l2_1 = pr.r.Zero(), this.l20 = pr.r.Zero(), this.l21 = pr.r.Zero(), this.l22 = pr.r.Zero()
```

#### 175. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6880-L6882` → after: `L2683-L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2683-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2683-L2687) · [Before (L6880-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6880-L6882)

```diff
-       static CreateNew(ee, Me, Pe) {
-         const Be = ee.oW();
-         return new de(ee, Be.pointerX, Be.pointerY, Be.meshUnderPointer || ee, Me, Pe)
+       addLight(rr, Lr, tr) {
+         pr.k.ra[0].set(Lr.r, Lr.g, Lr.b);
+         const sr = pr.k.ra[0],
+           Kr = pr.k.ra[1];
+         sr.scaleToRef(tr, Kr), Kr.scaleToRef(Cr(0, rr), pr.k.ra[2]), this.l00.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(1, rr), pr.k.ra[2]), this.l1_1.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(2, rr), pr.k.ra[2]), this.l10.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(3, rr), pr.k.ra[2] … [truncated]
```

#### 176. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6884-L6885` → after: `L2689-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2689-L2690) · [Before (L6884-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6884-L6885)

```diff
-       static CreateNewFromSprite(ee, Me, Pe, Be) {
-         return new de(ee, Me.pointerX, Me.pointerY, Me.meshUnderPointer, Pe, Be)
+       scaleInPlace(rr) {
+         this.l00.scaleInPlace(rr), this.l1_1.scaleInPlace(rr), this.l10.scaleInPlace(rr), this.l11.scaleInPlace(rr), this.l2_2.scaleInPlace(rr), this.l2_1.scaleInPlace(rr), this.l20.scaleInPlace(rr), this.l21.scaleInPlace(rr), this.l22.scaleInPlace(rr)
```

#### 177. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6887-L6888` → after: `L2692-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2692-L2693) · [Before (L6887-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6887-L6888)

```diff
-       static CreateNewFromScene(ee, Me) {
-         return new de(null, ee.pointerX, ee.pointerY, ee.meshUnderPointer, Me)
+       convertIncidentRadianceToIrradiance() {
+         this.l00.scaleInPlace(br[0]), this.l1_1.scaleInPlace(br[1]), this.l10.scaleInPlace(br[2]), this.l11.scaleInPlace(br[3]), this.l2_2.scaleInPlace(br[4]), this.l2_1.scaleInPlace(br[5]), this.l20.scaleInPlace(br[6]), this.l21.scaleInPlace(br[7]), this.l22.scaleInPlace(br[8])
```

#### 178. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6890-L6891` → after: `L2695-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2695-L2696) · [Before (L6890-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6890-L6891)

```diff
-       static CreateNewFromPrimitive(ee, Me, Pe, Be) {
-         return new de(ee, Me.x, Me.y, null, Pe, Be)
+       convertIrradianceToLambertianRadiance() {
+         this.scaleInPlace(1 / Math.PI)
```

#### 179. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6893-L6904` → after: `L2698-L2699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2698-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2698-L2699) · [Before (L6893-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6893-L6904)

```diff
-     }
-     var me = Pe(43152),
-       Oe = Pe(43157),
-       Re = Pe(43163),
-       ue = Pe(43174),
-       Ze = Pe(42879),
-       Se = Pe(39574),
-       re = Pe(42895),
-       Ie = Pe(43177);
-     class De {
-       constructor() {
-         this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
+       preScaleForRendering() {
+         this.preScaled = !0, this.l00.scaleInPlace(sr[0]), this.l1_1.scaleInPlace(sr[1]), this.l10.scaleInPlace(sr[2]), this.l11.scaleInPlace(sr[3]), this.l2_2.scaleInPlace(sr[4]), this.l2_1.scaleInPlace(sr[5]), this.l20.scaleInPlace(sr[6]), this.l21.scaleInPlace(sr[7]), this.l22 … [truncated]
```

#### 180. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6906-L6909` → after: `L2701-L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2701-L2702) · [Before (L6906-L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6906-L6909)

```diff
-       static get HasTriggers() {
-         for (const ee in De.Triggers)
-           if (Object.prototype.hasOwnProperty.call(De.Triggers, ee)) return !0;
-         return !1
+       updateFromArray(rr) {
+         return pr.r.FromArrayToRef(rr[0], 0, this.l00), pr.r.FromArrayToRef(rr[1], 0, this.l1_1), pr.r.FromArrayToRef(rr[2], 0, this.l10), pr.r.FromArrayToRef(rr[3], 0, this.l11), pr.r.FromArrayToRef(rr[4], 0, this.l2_2), pr.r.FromArrayToRef(rr[5], 0, this.l2_1), pr.r.FromArrayTo … [truncated]
```

#### 181. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6911-L6916` → after: `L2704-L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2704-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2704-L2705) · [Before (L6911-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6911-L6916)

```diff
-       static get HasPickTriggers() {
-         for (const ee in De.Triggers)
-           if (Object.prototype.hasOwnProperty.call(De.Triggers, ee)) {
-             const Me = parseInt(ee);
-             if (Me >= 1 && Me <= 7) return !0
-           } return !1
+       updateFromFloatsArray(rr) {
+         return pr.r.FromFloatsToRef(rr[0], rr[1], rr[2], this.l00), pr.r.FromFloatsToRef(rr[3], rr[4], rr[5], this.l1_1), pr.r.FromFloatsToRef(rr[6], rr[7], rr[8], this.l10), pr.r.FromFloatsToRef(rr[9], rr[10], rr[11], this.l11), pr.r.FromFloatsToRef(rr[12], rr[13], rr[14], this. … [truncated]
```

#### 182. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6918-L6922` → after: `L2707-L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2707-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2707-L2712) · [Before (L6918-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6918-L6922)

```diff
-       static HasSpecificTrigger(ee) {
-         for (const Me in De.Triggers)
-           if (Object.prototype.hasOwnProperty.call(De.Triggers, Me)) {
-             if (parseInt(Me) === ee) return !0
-           } return !1
+       static FromArray(rr) {
+         return (new kr).updateFromArray(rr)
+       }
+       static FromPolynomial(rr) {
+         const Lr = new kr;
+         return Lr.l00 = rr.xx.scale(.376127).add(rr.yy.scale(.376127)).add(rr.zz.scale(.376126)), Lr.l1_1 = rr.y.scale(.977204), Lr.l10 = rr.z.scale(.977204), Lr.l11 = rr.x.scale(.977204), Lr.l2_2 = rr.xy.scale(1.16538), Lr.l2_1 = rr.yz.scale(1.16538), Lr.l20 = rr.zz.scale(1.3456 … [truncated]
```

#### 183. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6950-L6980` → after: `L2716-L2717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2716-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2716-L2717) · [Before (L6950-L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6950-L6980)

```diff
-       static CreateDeviceEvent(ee, Me, Pe, Be, fe, Ee, Ne) {
-         switch (ee) {
-           case be.Keyboard:
-             return this._CreateKeyboardEvent(Pe, Be, fe, Ee);
-           case be.Mouse:
-             if (Pe === ve.MouseWheelX || Pe === ve.MouseWheelY || Pe === ve.MouseWheelZ) return this._CreateWheelEvent(ee, Me, Pe, Be, fe, Ee);
-           case be.Touch:
-             return this._CreatePointerEvent(ee, Me, Pe, Be, fe, Ee, Ne);
-           default:
-             throw `Unable to generate event for device ${be[ee]}`
-         }
-       }
-       static _CreatePointerEvent(ee, Me, Pe, Be, fe, Ee, Ne) {
-         const Qe = this._CreateMouseEvent(ee, Me, Pe, Be, fe, Ee);
-         ee === be.Mouse ? (Qe.deviceType = be.Mouse, Qe.pointerId = 1, Qe.pointerType = "mouse") : (Qe.deviceType = be.Touch, Qe.pointerId = Ne ?? Me, Qe.pointerType = "touch");
-         let Fe = 0;
- ... (15 more removed lines; see GitHub link above)
+       constructor() {
+         this.x = pr.r.Zero(), this.y = pr.r.Zero(), this.z = pr.r.Zero(), this.xx = pr.r.Zero(), this.yy = pr.r.Zero(), this.zz = pr.r.Zero(), this.xy = pr.r.Zero(), this.yz = pr.r.Zero(), this.zx = pr.r.Zero()
```

#### 184. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6982-L7004` → after: `L2719-L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2719-L2720) · [Before (L6982-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L6982-L7004)

```diff
-       static _CreateMouseEvent(ee, Me, Pe, Be, fe, Ee) {
-         const Ne = this._CreateEvent(Ee),
-           Qe = fe.pollInput(ee, Me, ve.Horizontal),
-           Fe = fe.pollInput(ee, Me, ve.Vertical);
-         return Ee ? (Ne.movementX = 0, Ne.movementY = 0, Ne.offsetX = Ne.movementX - Ee.getBoundingClientRect().x, Ne.offsetY = Ne.movementY - Ee.getBoundingClientRect().y) : (Ne.movementX = fe.pollInput(ee, Me, 10), Ne.movementY = fe.pollInput(ee, Me, 11), Ne.offsetX = 0, Ne.off … [truncated]
-       }
-       static _CreateKeyboardEvent(ee, Me, Pe, Be) {
-         const fe = this._CreateEvent(Be);
-         return this._CheckNonCharacterKeys(fe, Pe), fe.deviceType = be.Keyboard, fe.deviceSlot = 0, fe.inputIndex = ee, fe.type = 1 === Me ? "keydown" : "keyup", fe.key = String.fromCharCode(ee), fe.keyCode = ee, fe
-       }
-       static _CheckNonCharacterKeys(ee, Me) {
-         const Pe = Me.isDeviceAvailable(be.Keyboard),
-           Be = Pe && 1 === Me.pollInput(be.Keyboard, 0, 18),
-           fe = Pe && 1 === Me.pollInput(be.Keyboard, 0, 17),
-           Ee = Pe && (1 === Me.pollInput(be.Keyboard, 0, 91) || 1 === Me.pollInput(be.Keyboard, 0, 92) || 1 === Me.pollInput(be.Keyboard, 0, 93)),
-           Ne = Pe && 1 === Me.pollInput(be.Keyboard, 0, 16);
- ... (7 more removed lines; see GitHub link above)
+       get preScaledHarmonics() {
+         return this._harmonics || (this._harmonics = kr.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
```

#### 185. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7006-L7012` → after: `L2722-L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2722-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2722-L2725) · [Before (L7006-L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7006-L7012)

```diff
-     }
-     class Ge {
-       constructor(ee, Me, Pe) {
-         this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ee, Me, ((ee, Me, Be, fe) => {
-           const Ee = le.CreateDeviceEvent(ee, Me, Be, fe, this);
-           Pe(ee, Me, Ee)
-         })) : this._createDummyNativeInput()
+       addAmbient(rr) {
+         pr.k.ra[0].jtr(rr.r, rr.g, rr.b);
+         const Lr = pr.k.ra[0];
+         this.xx.addInPlace(Lr), this.yy.addInPlace(Lr), this.zz.addInPlace(Lr)
```

#### 186. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7014-L7015` → after: `L2727-L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2727-L2728) · [Before (L7014-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7014-L7015)

```diff
-       pollInput(ee, Me, Pe) {
-         return this._nativeInput.pollInput(ee, Me, Pe)
+       scaleInPlace(rr) {
+         this.x.scaleInPlace(rr), this.y.scaleInPlace(rr), this.z.scaleInPlace(rr), this.xx.scaleInPlace(rr), this.yy.scaleInPlace(rr), this.zz.scaleInPlace(rr), this.yz.scaleInPlace(rr), this.zx.scaleInPlace(rr), this.xy.scaleInPlace(rr)
```

#### 187. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7017-L7018` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2730-L2731) · [Before (L7017-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7017-L7018)

```diff
-       isDeviceAvailable(ee) {
-         return ee === be.Mouse || ee === be.Touch
+       updateFromHarmonics(rr) {
+         return this._harmonics = rr, this.x.gJ(rr.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.gJ(rr.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.gJ(rr.l10), this.z.scaleInPlace(1.02333), this.xx.gJ(rr.l00), pr.k.ra[0].gJ(rr.l20).scaleInPlace(.24770 … [truncated]
```

#### 188. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7020-L7021` → after: `L2733-L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2733-L2734) · [Before (L7020-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7020-L7021)

```diff
-       dispose() {
-         this._nativeInput.dispose()
+       static FromHarmonics(rr) {
+         return (new Sr).updateFromHarmonics(rr)
```

#### 189. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7023-L7028` → after: `L2736-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2736-L2738) · [Before (L7023-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7023-L7028)

```diff
-       _createDummyNativeInput() {
-         return {
-           pollInput: () => 0,
-           isDeviceAvailable: () => !1,
-           dispose: () => {}
-         }
+       static FromArray(rr) {
+         const Lr = new Sr;
+         return pr.r.FromArrayToRef(rr[0], 0, Lr.x), pr.r.FromArrayToRef(rr[1], 0, Lr.y), pr.r.FromArrayToRef(rr[2], 0, Lr.z), pr.r.FromArrayToRef(rr[3], 0, Lr.xx), pr.r.FromArrayToRef(rr[4], 0, Lr.yy), pr.r.FromArrayToRef(rr[5], 0, Lr.zz), pr.r.FromArrayToRef(rr[6], 0, Lr.yz), pr … [truncated]
```

#### 190. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7031` → after: `L2741-L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2741-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2741-L2755) · [Before (L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7031)

```diff
-     const Ve = Object.keys(ve).length / 2;
+   },
+   43219: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => ir,
+       c: () => Dr
+     });
+     var pr = tr(42778),
+       sr = tr(39312),
+       Kr = tr(39282),
+       Cr = tr(42911),
+       br = tr(43195),
+       kr = tr(43223),
+       Sr = tr(42903),
+       Rr = tr(43092),
+       Nr = tr(42901);
```

#### 191. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7033-L7044` → after: `L2757-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2757-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2757-L2805) · [Before (L7033-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7033-L7044)

```diff
-       constructor(ee, Me, Pe, fe) {
-         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Be.f.IsSafari(), this._usingMacOs = (0, Ze.g)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ee => {}, this._keyboardUpEvent = ee => {}, this._k … [truncated]
-           this._enableEvents()
-         })
-       }
-       pollInput(ee, Me, Pe) {
-         const fe = this._inputs[ee][Me];
-         if (!fe) throw `Unable to find device ${be[ee]}`;
-         ee >= be.DualShock && ee <= be.DualSense && this._updateDevice(ee, Me, Pe);
-         const Ee = fe[Pe];
-         if (void 0 === Ee) throw `Unable to find input ${Pe} for device ${be[ee]} in slot ${Me}`;
-         return Pe === ve.Move && Be.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Ee
+       constructor() {
+         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Kr.r(0, 0, 0), this._diffPositionForCollisions = new Kr.r(0, 0, 0), this._collisionResponse = !0
+       }
+     }
+     var qr, Br, ar, er = tr(42666),
+       Zr = tr(42839),
+       vr = tr(43103),
+       wr = tr(39406),
+       xr = tr(39287),
+       jr = tr(42997),
+       gr = tr(41029),
+       cr = tr(42784),
+       lr = tr(42680),
+       fr = tr(39332);
+ 
+     function ur(rr, Lr) {
+ ... (33 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7046-L7047` → after: `L2807-L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2807-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2807-L2816) · [Before (L7046-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7046-L7047)

```diff
-       isDeviceAvailable(ee) {
-         return void 0 !== this._inputs[ee]
+       return !0
+     }
+     class Yr {
+       constructor() {
+         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Kr.r.Zero(), this.subDiv = {
+           max: 1,
+           X: 1,
+           Y: 1,
+           Z: 1
+         }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
```

#### 193. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7049-L7050` → after: `L2818-L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2818-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2818-L2821) · [Before (L7049-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7049-L7050)

```diff
-       dispose() {
-         this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
+     }
+     class Fr {
+       constructor() {
+         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Yr, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
```

#### 194. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7052-L7061` → after: `L2823-L3125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2823-L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L2823-L3125) · [Before (L7052-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7052-L7061)

```diff
-       _enableEvents() {
-         const ee = this?._engine.getInputElement();
-         if (ee && (!this._eventsAttached || this._elementToAttachTo !== ee)) {
-           if (this._disableEvents(), this._inputs)
-             for (const ee of this._inputs)
-               if (ee)
-                 for (const Me in ee) {
-                   const Pe = ee[+Me];
-                   if (Pe)
-                     for (let ee = 0; ee < Pe.length; ee++) Pe[ee] = 0
+     }
+     let ir = (() => {
+         var rr;
+         let Lr, yr = kr.h,
+           qr = [];
+         return rr = class extends yr {
+           static get BILLBOARDMODE_NONE() {
+             return kr.h.BILLBOARDMODE_NONE
+           }
+           static get BILLBOARDMODE_X() {
+             return kr.h.BILLBOARDMODE_X
+           }
+           static get BILLBOARDMODE_Y() {
+             return kr.h.BILLBOARDMODE_Y
+           }
+           static get BILLBOARDMODE_Z() {
+ ... (287 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7105-L7114` → after: `L3128-L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3128-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3128-L3337) · [Before (L7105-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7105-L7114)

```diff
-         }, this._keyboardUpEvent = ee => {
-           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(be.Keyboard, 0, 255));
-           const Me = this._inputs[be.Keyboard][0];
-           if (Me) {
-             Me[ee.keyCode] = 0;
-             const Pe = ee;
-             if (Pe.inputIndex = ee.keyCode, this._usingMacOs && "Meta" === ee.key && this._metaKeys.length > 0) {
-               for (const ee of this._metaKeys) {
-                 const Pe = le.CreateDeviceEvent(be.Keyboard, 0, ee, 0, this, this._elementToAttachTo);
-                 Me[ee] = 0, this._onInputChanged(be.Keyboard, 0, Pe)
+           _markSubMeshesAsLightDirty() {
+             let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             this._markSubMeshesAsDirty((Lr => Lr.markAsLightDirty(rr)))
+           }
+           _markSubMeshesAsAttributesDirty() {
+             this._markSubMeshesAsDirty((rr => rr.markAsAttributesDirty()))
+           }
+           _markSubMeshesAsMiscDirty() {
+             this._markSubMeshesAsDirty((rr => rr.markAsMiscDirty()))
+           }
+           Zsr(rr) {
+             return this._currentRenderId = Number.MAX_VALUE, super.Zsr(rr), this._isDirty = !0, this
+           }
+           resetDrawCache(rr) {
+             let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             if (this.hY)
+ ... (194 more added lines; see GitHub link above)
```
