# Changed — Bundle Modifications Report (Part 013 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `13 / 73` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L211-L683` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L40-L49) · [Before (L211-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L211-L683)

```diff
-   45625: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       openCharacterPreview: () => Tw
-     });
-     var us = Gs(42075),
-       ns = Gs(2998),
-       cs = Gs(674),
-       Es = Gs(40317),
-       Ks = Gs(2936),
-       bs = Gs(40331),
-       os = Gs(44346),
-       Zs = Gs(44588),
-       Us = Gs(45528),
-       Ps = Gs(41090),
-       xs = Gs(44764),
-       qs = Gs(41189),
- ... (457 more removed lines; see GitHub link above)
+   9276: (rr, Wr) => {
+     var or = "circle",
+       mr = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       xr = "f111",
+       Vr = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Wr.d = {
+       prefix: "fas",
+       iconName: or,
+       icon: [512, 512, mr, xr, Vr]
+     }, Wr.g = Wr.d
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L685-L722` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L51-L60) · [Before (L685-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L685-L722)

```diff
-   45563: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       CapeMaterialPlugin: () => ms,
-       HueTintMaterialPlugin: () => gs,
-       LifeformMaterialPlugin: () => rs,
-       OverlayMaterialPlugin: () => Ds
-     });
-     var us = Gs(45570),
-       ns = Gs(41991);
-     class cs extends((0, us.d)(ns.c)) {}(0, us.f)(ns.c, cs);
-     var Es = Gs(41297);
-     class Ks extends((0, us.d)(Es.e)) {}(0, us.f)(Es.e, Ks);
-     var bs = Gs(41839);
-     class os extends((0, us.d)(bs.e)) {}(0, us.f)(bs.e, os);
-     var Zs = Gs(41312),
-       Us = Gs(44775),
- ... (22 more removed lines; see GitHub link above)
+   39639: (rr, Wr) => {
+     var or = "cloud",
+       mr = [9729],
+       xr = "f0c2",
+       Vr = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     Wr.b = {
+       prefix: "fas",
+       iconName: or,
+       icon: [576, 512, mr, xr, Vr]
+     }, Wr.d = Wr.b
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L724-L770` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L62-L71) · [Before (L724-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L724-L770)

```diff
-   37224: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs
-     });
-     var us = Gs(1510);
- 
-     function ns() {
-       var ss, ws;
-       return null !== (ss = null === (ws = screen.orientation) || void 0 === ws ? void 0 : ws.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
-     const cs = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
- ... (31 more removed lines; see GitHub link above)
+   39642: (rr, Wr) => {
+     var or = "club",
+       mr = [9827],
+       xr = "f327",
+       Vr = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     Wr.b = {
+       prefix: "fas",
+       iconName: or,
+       icon: [512, 512, mr, xr, Vr]
+     }, Wr.e = Wr.b
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L772-L793` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L73-L82) · [Before (L772-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L772-L793)

```diff
-   45627: (ss, ws, Gs) => {
-     function us(ss, ws, Gs) {
-       return new Promise((us => {
-         const ns = setTimeout((() => {
-             cs(), us(null)
-           }), Gs),
-           cs = ws((() => {
-             clearTimeout(ns);
-             const ws = ss();
-             us(null === ws ? null : function(ss) {
-               if (0 === ss.width || 0 === ss.height) return null;
-               const ws = document.createElement("canvas");
-               ws.width = ss.width, ws.height = ss.height;
-               const Gs = ws.getContext("2d");
-               return Gs ? (Gs.drawImage(ss, 0, 0), ws) : null
-             }(ws))
- ... (6 more removed lines; see GitHub link above)
+   39649: (rr, Wr) => {
+     var or = "diamond",
+       mr = [9830],
+       xr = "f219",
+       Vr = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     Wr.b = {
+       prefix: "fas",
+       iconName: or,
+       icon: [512, 512, mr, xr, Vr]
+     }, Wr.c = Wr.b
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L795-L807` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L84-L93) · [Before (L795-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L795-L807)

```diff
-   39592: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => us,
-       h: () => cs
-     });
-     const us = 4e5,
-       ns = 2;
- 
-     function cs(ss, ws, Gs) {
-       let [cs, Es] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ws], Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us, bs = Math.min(Number.isFinite(Gs) && Gs > 0 ? Gs : 1, ns);
-       const os = Math.max(0, cs, ss) * Math.max(0, Es, ws) * bs * bs;
-       return os > Ks && (bs *= Math.sqrt(Ks / os)), [Math.max(1, Math.floor(Math.max(0, ss) * bs)), Math.max(1, Math.floor(Math.max(0, ws) * bs))]
-     }
+   9618: (rr, Wr) => {
+     var or = "flag",
+       mr = [127988, 61725],
+       xr = "f024",
+       Vr = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     Wr.c = {
+       prefix: "fas",
+       iconName: or,
+       icon: [448, 512, mr, xr, Vr]
+     }, Wr.g = Wr.c
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L809-L830` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L95-L104) · [Before (L809-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L809-L830)

```diff
-   11426: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => ns,
-       g: () => Es,
-       i: () => Ks,
-       m: () => bs
-     });
-     var us = Gs(25);
-     const ns = "touchSprintChanged";
-     let cs = !0;
- 
-     function Es() {
-       return cs
-     }
- 
-     function Ks(ss) {
- ... (6 more removed lines; see GitHub link above)
+   9740: (rr, Wr) => {
+     var or = "heart",
+       mr = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       xr = "f004",
+       Vr = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     Wr.c = {
+       prefix: "fas",
+       iconName: or,
+       icon: [512, 512, mr, xr, Vr]
+     }, Wr.g = Wr.c
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L832-L1139` → after: `L106-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L106-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L106-L137) · [Before (L832-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L832-L1139)

```diff
-   45570: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => vs,
-       d: () => Cs,
-       f: () => ds
-     });
-     var us = Gs(44775),
-       ns = Gs(45574),
-       cs = Gs(45616),
-       Es = Gs(45578),
-       Ks = Gs(41814),
-       bs = Gs(41822),
-       os = Gs(41828),
-       Zs = Gs(41830),
-       Us = Gs(41278),
-       Ps = Gs(41240),
- ... (292 more removed lines; see GitHub link above)
+   39654: (rr, Wr) => {
+     var or = "hexagon",
+       mr = [11043],
+       xr = "f312",
+       Vr = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     Wr.c = {
+       prefix: "fas",
+       iconName: or,
+       icon: [576, 512, mr, xr, Vr]
+     }, Wr.f = Wr.c
+   },
+   9939: (rr, Wr) => {
+     var or = "moon",
+       mr = [127769, 9214],
+       xr = "f186",
+       Vr = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1141-L1145` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L139-L141) · [Before (L1141-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L1141-L1145)

```diff
-   45609: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Zs,
-       g: () => Us,
-       k: () => Ps
+   9029: (rr, Wr) => {
+     Object.defineProperty(Wr, "__esModule", {
+       value: !0
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1147-L1285` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L143-L150) · [Before (L1147-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L1147-L1285)

```diff
-     var us = Gs(45599),
-       ns = Gs(44572),
-       cs = Gs(44813),
-       Es = Gs(44925),
-       Ks = Gs(45604),
-       bs = Gs(44917),
-       os = Gs(41363);
-     class Zs extends Es.c {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (ss, ws) => {
-           this.releaseUnlessInstanced(ws)
-         }, this.onLinked = null
-       }
-       link(ss) {
-         var ws;
-         (0, os.m)(ss), this.model = ss, null === (ws = this.onLinked) || void 0 === ws || ws.call(this, ss)
- ... (123 more removed lines; see GitHub link above)
+     var or = "plus",
+       mr = [10133, 61543, "add"],
+       xr = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Wr.definition = {
+       prefix: "fas",
+       iconName: or,
+       icon: [448, 512, mr, "2b", xr]
+     }, Wr.faPlus = Wr.definition, Wr.prefix = "fas", Wr.iconName = or, Wr.width = 448, Wr.height = 512, Wr.ligatures = mr, Wr.unicode = "2b", Wr.svgPathData = xr, Wr.aliases = mr
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1287-L1314` → after: `L152-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L152-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L152-L252) · [Before (L1287-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L1287-L1314)

```diff
-   45590: (ss, ws, Gs) => {
-     function us(ss, ws, Gs) {
-       const us = ws * ws * 4,
-         ns = ss[0].layers,
-         cs = ns * (ss.length - 1) + ss[ss.length - 1].layers,
-         Es = new Uint8Array(cs * us);
-       ss.forEach(((ws, Gs) => {
-         const cs = Gs + 1 < ss.length ? Math.min(ws.layers, ns) : ws.layers;
-         Es.set(new Uint8Array(ws.pixels.buffer, ws.pixels.byteOffset, cs * us), Gs * ns * us)
-       }));
-       const Ks = Math.max(1, Math.min(cs, Gs || cs));
-       if (Ks === cs) return [{
-         pixels: Es,
-         layers: cs
-       }];
-       const bs = [];
- ... (12 more removed lines; see GitHub link above)
+   10191: (rr, Wr) => {
+     var or = "snowflake",
+       mr = [10052, 10054],
+       xr = "f2dc",
+       Vr = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Wr.e = {
+       prefix: "fas",
+       iconName: or,
+       icon: [512, 512, mr, xr, Vr]
+     }, Wr.f = Wr.e
+   },
+   39662: (rr, Wr) => {
+     var or = "spade",
+       mr = [9824],
+       xr = "f2f4",
+       Vr = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+ ... (85 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1316-L1333` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/190.js#L254-L281) · [Before (L1316-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/190.js#L1316-L1333)

```diff
-     const ns = new WeakMap;
- 
-     function cs(ss, ws, Gs) {
-       var us, cs;
-       const Es = null !== (us = ns.get(ss)) && void 0 !== us ? us : new Map;
-       ns.set(ss, Es);
-       const Ks = null !== (cs = Es.get(ws[0])) && void 0 !== cs ? cs : [];
-       Es.set(ws[0], Ks);
-       const bs = Ks.find((ss => ss.urls.length === ws.length && ss.urls.every(((ss, Gs) => ss === ws[Gs]))));
-       if (bs) return bs.built;
-       const os = {
-         urls: [...ws],
-         built: Gs()
-       };
-       return Ks.push(os), os.built.catch((() => {
-         Ks.splice(Ks.indexOf(os), 1)
- ... (2 more removed lines; see GitHub link above)
+     var or = "wifi",
+       mr = ["wifi-3", "wifi-strong"],
+       xr = "f1eb",
+       Vr = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     Wr.definition = {
+       prefix: "fas",
+       iconName: or,
+       icon: [576, 512, mr, xr, Vr]
+     }, Wr.faWifi = Wr.definition, Wr.prefix = "fas", Wr.iconName = or, Wr.width = 576, Wr.height = 512, Wr.ligatures = mr, Wr.unicode = xr, Wr.svgPathData = Vr, Wr.aliases = mr
+   },
+   10473: (rr, Wr) => {
+     var or = "wrench",
+       mr = [128295],
+       xr = "f0ad",
+       Vr = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     Wr.b = {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L4-L17)

```diff
-   11369: (ss, ws, Gs) => {
-     function us(ss, ws) {
-       return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(ws * ss.length))]
-     }
- 
-     function ns(ss) {
-       return ss.toFixed(1)
-     }
-     Gs.d(ws, {
-       c: () => ns,
-       d: () => us
-     })
-   },
-   45552: (ss, ws, Gs) => {
+   11310: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L21-L23` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L8) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L21-L23)

```diff
-       h: () => qs,
-       l: () => xs,
-       o: () => ks
+       h: () => Gr
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L25-L43` → after: `L10-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L10-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L10-L27) · [Before (L25-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L25-L43)

```diff
-     var us = Gs(394),
-       ns = Gs(2930),
-       cs = Gs(129),
-       Es = Gs(41090),
-       Ks = Gs(41295),
-       bs = Gs(41159),
-       os = Gs(41510);
-     class Zs {
-       constructor(ss, ws) {
-         this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => ws.get(ss)))
-       }
-       get lengthSeconds() {
-         return this.pose.clip.lengthSeconds
-       }
-       write(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (3 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(6278),
+       Vr = or(1267),
+       Zr = or(1725),
+       dr = or(25),
+       Rr = or(5739),
+       gr = or(2957),
+       Xr = or(727),
+       nr = or(2321),
+       Sr = or(2376),
+       Er = or(1329),
+       Br = or(20),
+       Nr = or(1920),
+       Ur = or(1247),
+       zr = or.n(Ur),
+       Dr = or(4561),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L46-L47` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L30) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L46-L47)

```diff
-       ss.unfreezeWorldMatrix();
-       for (const ws of ss.getChildren()) Us(ws)
+       return (0, pr.r)(rr, Xr.l, pr.f, pr.g, pr.h)
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L49` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L32-L33) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L49)

```diff
-     async function Ps(ss, ws, Gs, us) {
+ 
+     function lr(rr) {
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L51-L52` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L35-L38) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L51-L52)

```diff
-         keepTransforms: ns,
-         backFaceCulling: cs
+         slots: Wr,
+         highlightedSlotIdx: or,
+         centreLabel: mr,
+         onSelect: xr
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L54-L64` → after: `L40-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L40-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L40-L96) · [Before (L54-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L54-L64)

```diff
-       const Es = await (0, bs.l)(ws, ss),
-         Ks = (0, bs.f)(null !== Gs && void 0 !== Gs ? Gs : ws, ss, void 0, cs);
-       (0, bs.p)(Es, Ks, {
-         keepTransforms: ns,
-         backFaceCulling: cs,
-         onProcessedMesh: ws => {
-           ss.xJs(ws, !1), ws.isVisible = !1
-         }
-       });
-       for (const bs of Es.rootNodes) Us(bs);
-       return Es
+       const {
+         t: Vr
+       } = (0, Er.v)();
+       return (0, Kr.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * pr.n + "rem",
+           height: 2 * pr.n + "rem"
+         },
+         children: [(0, Kr.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${pr.l} ${pr.l}`,
+           children: [Wr.map(((rr, Wr) => (0, Kr.jsx)("path", {
+             d: Lr(Wr),
+             className: zr()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: Wr === or,
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L68` → after: `L109-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L109-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L109-L178) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L68)

```diff
-       for (const Gs of [ss, ...ss.getChildMeshes()]) "isVisible" in Gs && (Gs.isVisible = ws)
+       const [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(!1), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(0), nr = (0, mr.useRef)(null), Sr = (0, mr.useRef)(rr);
+       Sr.current = rr;
+       const Er = (0, mr.useRef)(Wr);
+       Er.current = Wr;
+       const Nr = (0, mr.useCallback)((() => {
+         const rr = nr.current;
+         null !== rr && (rr(), Xr((rr => rr + 1))), xr(!0)
+       }), []);
+       return (0, mr.useEffect)((() => {
+         const rr = function() {
+           const rr = (0, kr.n)("wheelClosedDraw");
+           return "zero" === rr || "off" === rr ? rr : "nearZero"
+         }();
+         if ("off" === rr) return void(0, Or.c)();
+         const Wr = "nearZero" === rr,
+           or = (0, fr.e)(),
+ ... (54 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L71-L74` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L183-L184) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L71-L74)

```diff
-     function qs(ss) {
-       const ws = new Map;
-       for (const Gs of ss.getNodes()) ws.set(Gs.name, Gs);
-       return ws
+     function br() {
+       return null !== cr
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L77-L78` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L187-L188) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L77-L78)

```diff
-     function ks(ss, ws, Gs, us) {
-       xs(ss, !0), (0, bs.u)(ss, ws.overlayColour), Gs.attachTransformNode(ss, us, Gs.getNamedNode(us, ws.destNode))
+     function Gr() {
+       return "pad" === cr
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L80-L124` → after: `L190-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L190-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L190-L232) · [Before (L80-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L80-L124)

```diff
-     class Qs {
-       constructor(ss, ws, Gs) {
-         this.Zq = ss, this.thinInstMgr = ws, this.mN = Gs, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(ss) {
-         const {
-           modelGlb: ws,
-           texture: Gs,
-           animation: us
-         } = ss, ns = (0, bs.j)(ws, Gs);
-         return ns in this.modelCache || (this.modelCache[ns] = (async () => {
-           try {
-             const ns = qs(await Ps(this.Zq, ws, Gs, (0, Ks.h)(ss))),
-               cs = void 0 === us ? null : (0, os.l)(us, (ss => {
-                 const ws = ns.get(ss);
-                 return ws ? (0, os.j)(ws) : null
- ... (29 more removed lines; see GitHub link above)
+ 
+     function tr() {
+       return "inGame" === Br.d.get("gameState") && !(0, Nr.p)()
+     }
+     const er = (0, mr.memo)((function() {
+       const {
+         t: rr
+       } = (0, Er.v)(), {
+         userContext: Wr
+       } = (0, Vr.d)(), [or, Br] = (0, mr.useState)(null), [Ur, Dr] = (0, mr.useState)(null), Lr = (0, mr.useRef)(null), fr = (0, mr.useCallback)((rr => {
+         Lr.current = rr, Dr(rr)
+       }), []), wr = (0, mr.useRef)(0), Or = (0, mr.useRef)(null), kr = (0, mr.useRef)({
+         x: 0,
+         y: 0
+       }), Gr = (0, mr.useRef)(null), [er, Ir] = (0, mr.useState)(0), vr = (0, mr.useMemo)((() => function(rr) {
+         const Wr = [];
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L126-L134` → after: `L234-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L234-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L234-L305) · [Before (L126-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L126-L134)

```diff
-         this.attachmentsByType[ss] = [];
-         const bs = (0, ns.n)(ss, ws);
-         if (null !== bs && void 0 !== bs && null !== (Gs = bs.attachments) && void 0 !== Gs && Gs.length)
-           for (const us of bs.attachments) {
-             let Gs;
-             try {
-               Gs = await this.loadModel(us)
-             } catch {
-               continue
+         }), [fr]),
+         yr = (0, mr.useCallback)((rr => {
+           if (Date.now() < wr.current) return;
+           const Wr = (0, gr.g)(rr),
+             or = !!Wr.holdUntilMove,
+             mr = or ? 600 : Math.ceil(1e3 * Wr.animation.animation_length / gr.b) + 200;
+           wr.current = Date.now() + mr, Or.current = rr, nr.gameBridge.send("playEmote", rr), nr.gameBridge.send("applyTemporaryThirdPerson", or ? {} : {
+             durationMs: mr
+           })
+         }), []);
+       (0, Zr.e)("requestToggleEmoteWheel", (() => {
+         null === or ? tr() && Yr("click") : sr()
+       })), (0, Zr.e)("requestEmoteWheelHoldOpen", (() => {
+         null === or && tr() && Yr((0, Qr.e)() ? "hold" : "click")
+       })), (0, Zr.e)("requestEmoteWheelPadOpen", (rr => {
+         null !== or || !tr() || (0, ar.c)() || (0, Cr.r)() || Yr("pad", rr)
+ ... (56 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L136-L154` → after: `L307-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L307-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L307-L348) · [Before (L136-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L136-L154)

```diff
-             if (this.cosmeticNames[ss] !== ws) return;
-             const ns = Gs.nodesByName.get(us.modelNode);
-             ns ? (ks(ns, us, cs, Es), this.attachmentsByType[ss].push({
-               mesh: ns,
-               modelGlb: us.modelGlb,
-               destNode: us.destNode,
-               nodesByName: Gs.nodesByName,
-               bones: Gs.bones,
-               walkBones: new Map,
-               walkPosed: null
-             }), null !== Gs.bones && this.shownBones.push(Gs.bones)) : console.error(`Preview attachment node ${us.modelNode} not found in ${us.modelGlb}`)
-           }
-       }
-       writeWalk(ss, ws, Gs) {
-         for (const us in this.attachmentsByType)
-           for (const ns of this.attachmentsByType[us]) {
- ... (3 more removed lines; see GitHub link above)
+             kr.current = {
+               x: or,
+               y: xr
+             }, fr(function(rr, Wr, or, mr) {
+               if (Math.hypot(rr, Wr) < or) return null;
+               const xr = (0, pr.u)(rr, Wr, Xr.l);
+               return null === mr[xr] ? null : xr
+             }(or, xr, mr, vr))
+           };
+         return document.addEventListener("mousemove", xr), () => {
+           document.removeEventListener("mousemove", xr)
+         }
+       }), [or, vr, fr]);
+       const jr = null === or,
+         rW = !jr || Mr;
+       if ((0, mr.useLayoutEffect)((() => {
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L156-L160` → after: `L350-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L350-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L350-L368) · [Before (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L156-L160)

```diff
-       }
-       writePoses(ss) {
-         for (const ws of this.shownBones) ws.write(ss)
-       }
-     }
+         }, Hr)
+       })
+     }))
+   },
+   11263: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Zr,
+       d: () => Vr
+     });
+     var mr = or(2304);
+     const xr = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       Vr = rr => "string" === typeof rr.icon && "" !== rr.icon && "string" === typeof rr.keycode && xr.test(rr.keycode),
+       Zr = rr => "Space" === rr ? "_" : mr.f[rr]
+   },
+   11322: (rr, Wr, or) => {
+     or.d(Wr, {
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L162-L173` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L370-L371) · [Before (L162-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L162-L173)

```diff
-     function Ms(ss, ws) {
-       let Gs = ss.walkBones.get(ws);
-       if (void 0 === Gs) {
-         const {
-           nodesByName: us
-         } = ss, ns = (0, os.l)(ws, (ss => {
-           const ws = us.get(ss);
-           return ws ? (ws.rotationQuaternion ??= Es.Quaternion.FromEulerVector(ws.rotation), (0, os.j)(ws)) : null
-         }));
-         Gs = null === ns ? null : new Zs(ns, us), ss.walkBones.set(ws, Gs)
-       }
-       return Gs
+     function xr() {
+       return !mr.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 16. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L176-L180` → after: `L374-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L374-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L374-L380) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L176-L180)

```diff
-   45521: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       openMobLineupPreview: () => as,
-       openMobPreview: () => Ys,
-       openPetPreview: () => fs
+   11341: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Xr,
+       f: () => Br,
+       h: () => Er,
+       k: () => Ur,
+       o: () => Nr
```

#### 17. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L182-L201` → after: `L382-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L382-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L382-L391) · [Before (L182-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L182-L201)

```diff
-     var us = Gs(44346),
-       ns = Gs(44588),
-       cs = Gs(45528),
-       Es = Gs(41189),
-       Ks = Gs(41090),
-       bs = Gs(44764),
-       os = Gs(45547),
-       Zs = Gs(42434),
-       Us = Gs(41150),
-       Ps = Gs(40331),
-       xs = Gs(41084),
-       qs = Gs(42339),
-       ks = Gs(42337),
-       Qs = Gs(42075),
-       Ms = Gs(41295),
-       ls = Gs(41159),
- ... (4 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(3954),
+       Vr = or(25),
+       Zr = or(20),
+       dr = or(11345),
+       Rr = or(11338),
+       gr = or(881);
+     const Xr = 2e3,
+       nr = 2,
+       Sr = 8;
```

#### 18. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L204-L209` → after: `L394-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L394-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L394-L406) · [Before (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L204-L209)

```diff
-       const Gs = function(ss) {
-         return ss.flatMap((ss => {
-           var ws;
-           let [Gs, us] = ss;
-           const ns = void 0 === us || null === (ws = (0, gs.n)(Gs, us)) || void 0 === ws ? void 0 : ws.attachments;
-           return null !== ns && void 0 !== ns ? ns : []
+       let {
+         lowPriority: or = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const mr = rr.map((rr => {
+         const Wr = new Image;
+         return or && (Wr.fetchPriority = "low"), Wr.src = rr, Wr.decode().catch((() => {}))
+       }));
+       return new Promise((rr => {
+         const or = setTimeout((() => {
+           rr("timed out")
+         }), Wr);
+         Promise.all(mr).then((() => {
+           clearTimeout(or), rr("decoded")
```

#### 19. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L211-L259` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L408) · [Before (L211-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L211-L259)

```diff
-       }(ws).map((ws => function(ss, ws) {
-         const {
-           modelGlb: Gs,
-           texture: us
-         } = ws, ns = (0, Ms.h)(ws), cs = `${(0,ls.j)(Gs,us)}|${ns.keepTransforms}`;
-         let Es = rs.get(cs);
-         return Es || (Es = (0, ms.f)(ss, Gs, us, ns).then(ms.h, (ss => {
-           throw rs.delete(cs), ss
-         })), rs.set(cs, Es)), Es
-       }(ss, ws).then((ss => ({
-         attachment: ws,
-         nodes: ss
-       })), (ss => (console.error(`Mob preview: could not load ${ws.modelGlb}`, ss), null)))));
-       return Promise.all(Gs).then((ss => ss.filter((ss => null !== ss))))
-     }
-     var ys = Gs(6496),
- ... (33 more removed lines; see GitHub link above)
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L263-L272` → after: `L412-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L412-L419) · [Before (L263-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L263-L272)

```diff
-       return hs[ss] ??= (0, Qs.u)(ss, ts().Zq, !0).catch((ws => {
-         throw delete hs[ss], ws
-       })), hs[ss]
-     }
- 
-     function Ws(ss) {
-       let ws = Ss.get(ss);
-       return ws || (ws = Os.s[ss].loadModel(ts().Zq, !1).then((ss => (ss.Rm(!1), ss)), (ws => {
-         throw Ss.delete(ss), ws
-       })), Ss.set(ss, ws)), ws
+       let Wr = 0,
+         or = 0;
+       const mr = () => {
+         Wr++, Wr > nr ? rr() : or = requestAnimationFrame(mr)
+       };
+       return or = requestAnimationFrame(mr), () => {
+         cancelAnimationFrame(or)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L275-L297` → after: `L422-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L422-L425) · [Before (L275-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L275-L297)

```diff
-     function Vs(ss) {
-       var ws, Gs, us;
-       let {
-         mobType: ns,
-         variation: cs,
-         animation: Es
-       } = ss, bs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Ms = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, gs = arguments.length > 3 ? arguments[3] : void 0;
-       const rs = null !== (ws = null === bs || void 0 === bs ? void 0 : bs.size) && void 0 !== ws ? ws : 1,
-         Bs = null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.cosmetics) && void 0 !== Gs ? Gs : [],
-         Hs = null !== (us = null === bs || void 0 === bs ? void 0 : bs.Sy) && void 0 !== us ? us : null;
-       let Ts = !1,
-         hs = null,
-         Ss = null;
-       const {
-         engine: Vs,
-         Zq: Ls
- ... (7 more removed lines; see GitHub link above)
+     function Nr(rr, Wr) {
+       let or, mr = !1,
+         xr = () => {};
+       const Vr = () => {
```

#### 22. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L299-L345` → after: `L427-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L427-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L427-L433) · [Before (L299-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L299-L345)

```diff
-         const Ls = (0, Cs.i)().Vo.lN,
-           {
-             hitBoxDimensions: ps
-           } = (0, Zs.h)(ns),
-           vs = ys.c / Math.max(ps.height, ps.width);
-         if (hs = (0, Qs.k)(ns, vs * rs, !0, !0), Ls.setPosition(hs, Ms, -ps.height * vs / 2 + (null !== (ws = null === bs || void 0 === bs ? void 0 : bs.lift) && void 0 !== ws ? ws : 0) * ys.f, 0), Ls.setRotationEulerY(hs, es), Rs.meshApi instanceof zs.b && Bs.length > 0) {
-           for (const [ss, ws] of Bs) Rs.meshApi.updatePlayerCosmetic(null, hs, ss, ws, !0);
-           ! function(ss, ws) {
-             const Gs = (0, Cs.i)().Vo.lN;
-             for (const {
-                 attachment: cs,
-                 nodes: Es
-               }
-               of ss) {
-               const ss = Es.get(cs.modelNode);
-               if (!ss) {
- ... (31 more removed lines; see GitHub link above)
+         const Zr = rr.pollMsUntilIdle();
+         Zr > 0 ? or = setTimeout(Vr, Zr) : xr = (0, gr.e)((or => {
+           mr || (or.timeRemaining() < Sr || rr.pollMsUntilIdle() > 0 ? Vr() : Wr())
+         }))
+       };
+       return Vr(), () => {
+         mr = !0, clearTimeout(or), xr()
```

#### 23. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L349` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L437) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L349)

```diff
-     function Ls(ss) {
+     function Ur(rr, Wr) {
```

#### 24. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L351-L361` → after: `L439-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L439-L443) · [Before (L351-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L351-L361)

```diff
-         mobType: ws,
-         variation: Gs,
-         metaInfo: us,
-         tamed: ns
-       } = ss, cs = !1, Es = null, Ks = 0;
-       const bs = (0, Cs.i)(),
-         os = bs.Vo.lN,
-         Zs = ss => {
-           Ks += Hs * (ss / 1e3) % (2 * Math.PI), os.setRotationEulerY(Es, Ks)
-         };
-       return Rs(ws).then((ss => {
+         drawsOnShow: or = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const gr = (0, xr.k)(),
+         [Xr, nr] = (0, mr.useState)((() => gr.shown || !or && Zr.d.get("isAppSkipped")));
+       return (0, mr.useEffect)((() => {
```

#### 25. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L363-L406` → after: `L445-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L445-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L445-L499) · [Before (L363-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L363-L406)

```diff
-         Es = (0, Qs.k)(ws, Bs, !0, !0), os.setPosition(Es, 0, -Bs, 0), ss.meshApi.updateVariation(Es, ws, Gs);
-         const Ks = {
-           wool: "Sheared" !== us,
-           saddle: "Saddled" === us,
-           antlers: "Antlers" === us,
-           collar: ns
-         };
-         for (const [ws, Gs] of Object.entries(Ks)) os.hasGroup(Es, ws) && ss.meshApi.setMeshGroupVisibility(Es, ws, Gs);
-         os.set(Es, "aOpacity", 1), bs.on("renderTickBegin", Zs)
-       })).catch((ss => {
-         console.error(`Pet preview: could not load ${ws}`, ss)
-       })), () => {
-         cs = !0, bs.off("renderTickBegin", Zs), null !== Es && os.delete(Es)
-       }
-     }
-     class ps {
- ... (28 more removed lines; see GitHub link above)
+         let mr, xr = !1,
+           Sr = () => {},
+           Er = performance.now(),
+           Ur = () => {},
+           zr = !or,
+           Dr = null,
+           pr = null,
+           Kr = () => {};
+         const Lr = () => {
+             var rr;
+             Kr(), null === (rr = pr) || void 0 === rr || rr.stop(), pr = null
+           },
+           lr = Wr => {
+             xr || (xr = !0, Lr(), nr(!0), (0, dr.k)(rr, Wr, performance.now() - Er))
+           },
+           Qr = or ? () => {} : gr.whenShown((() => {
+ ... (39 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L408-L473` → after: `L501-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L501-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L501-L537) · [Before (L408-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L408-L473)

```diff
-     class vs {
-       constructor(ss) {
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new ps(ss, (() => () => {}), .3)
-       }
-       show(ss) {
-         ss.figures !== this.view.figures && this.preload(ss.figures), this.view = ss, this.place()
-       }
-       resize(ss, ws) {
-         this.preview.resize(ss, ws), this.aspect = ss / ws, this.place()
-       }
-       close() {
-         this.preview.close();
-         for (const ss of this.placed) null === ss || void 0 === ss || ss.remove();
- ... (50 more removed lines; see GitHub link above)
+   },
+   11317: (rr, Wr, or) => {
+     or.d(Wr, {
+       B: () => Sr,
+       D: () => Er,
+       c: () => Vr,
+       f: () => dr,
+       g: () => gr,
+       h: () => Rr,
+       l: () => Zr,
+       m: () => xr,
+       n: () => mr,
+       r: () => Br,
+       u: () => nr,
+       x: () => Xr
+     });
+ ... (21 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L489` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L540) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L489)

```diff
-   42840: (ss, ws, Gs) => {
+   11369: (rr, Wr, or) => {
```

#### 28. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L491` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L542) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L491)

```diff
-       e: () => Ps
+       b: () => Zr
```

#### 29. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L493-L497` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L544-L546) · [Before (L493-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L493-L497)

```diff
-     var us = Gs(41199),
-       ns = Gs(41302),
-       cs = Gs(41289),
-       Es = Gs(41210),
-       Ks = Gs(41203);
+     var mr = or(68),
+       xr = or(11290),
+       Vr = or(3951);
```

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L499-L521` → after: `L548-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L548-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L548-L553) · [Before (L499-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L499-L521)

```diff
-     function bs(ss) {
-       return `\n\t\t\t\t${(0,Ks.B)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Ks.I)(ss, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Ks.I)(ss, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, Ks.p)(ss, "mat2", "c", "s", "-s", "c")
-       };\
-       n\ t\ t\ t\ t`)}\n\t\t\t`
-     }
- 
-     function os(ss, ws) {
-       let Gs = (0, Ks.Gb)(ss, "skele" + (ws - 1));
- ... (7 more removed lines; see GitHub link above)
+     function Zr() {
+       const rr = (0, Vr.n)("shopInfo"),
+         [, Wr] = (0, mr.useState)((() => (0, xr.c)(rr)));
+       return (0, Vr.k)("shopInfo", (rr => {
+         Wr((0, xr.c)(rr))
+       })), !(0, xr.c)(rr)
```

#### 31. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L523-L528` → after: `L555-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L555-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L555-L579) · [Before (L523-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L523-L528)

```diff
-     const Us = {
-         x: 0,
-         y: 0,
-         z: 0,
-         Zo(ss, ws) {
-           return this.x = ss[ws], this.y = ss[ws + 1], this.z = ss[ws + 2], this
+   },
+   11258: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Vr,
+       g: () => Zr,
+       j: () => dr,
+       k: () => xr
+     });
+     var mr = or(11263);
+     const xr = rr => {
+         const Wr = [];
+         rr.holdingGun && Wr.push({
+           kind: "reload"
+         }), rr.touchscreenActionButton && Wr.push({
+           kind: "touchButton",
+           label: rr.touchscreenActionButton
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L531-L561` → after: `L583-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L583-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L583-L596) · [Before (L531-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L531-L561)

```diff
-       Ps = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (ss, ws) => ({
-           ...(0, us.e)("CAPE"),
-           BLOXD_CAPE_BONES: `${ss}`,
-           BLOXD_CAPE_MAX_Y: (0, ns.sb)(ws)
-         }),
-         getUniforms(ss) {
-           return (0, cs.b)(function(ss) {
-             const ws = [];
-             for (let Gs = 0; Gs < ss; Gs++) ws.push({
-               name: `skele${Gs}`,
-               type: "highp vec3"
-             });
- ... (15 more removed lines; see GitHub link above)
+       Vr = rr => rr.length >= 2,
+       Zr = rr => "specialAction" !== rr.kind,
+       dr = (rr, Wr) => {
+         if (null === rr || null === Wr) return rr === Wr;
+         if (rr.kind !== Wr.kind) return !1;
+         switch (rr.kind) {
+           case "reload":
+             return !0;
+           case "specialAction":
+             return rr.action === Wr.action;
+           case "customButton":
+             return rr.id === Wr.id && rr.icon === Wr.icon;
+           case "touchButton":
+             return rr.label === Wr.label
```

#### 33. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L563-L564` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L598) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L563-L564)

```diff
-       };
-     (0, Es.m)(Ps)
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L566` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L600) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L566)

```diff
-   42740: (ss, ws, Gs) => {
+   11253: (rr, Wr, or) => {
```

#### 35. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L568-L569` → after: `L602-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L602-L605) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L568-L569)

```diff
-       c: () => Zs,
-       g: () => Us
+       d: () => Xr,
+       f: () => Er,
+       h: () => nr,
+       j: () => Br
```

#### 36. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L571-L583` → after: `L607-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L607-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L607-L615) · [Before (L571-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L571-L583)

```diff
-     var us = Gs(41199),
-       ns = Gs(41289),
-       cs = Gs(41203),
-       Es = Gs(41210);
-     const Ks = "bloxdTextLodBias",
-       bs = [{
-         name: Ks,
-         type: "float"
-       }],
-       os = "bloxdTextSample",
-       Zs = {
-         planes: -.5,
-         boards: -.5
+     var mr = or(68),
+       xr = or(25),
+       Vr = or(1725),
+       Zr = or(11258),
+       dr = or(11270);
+     let Rr = null;
+     const gr = () => Rr,
+       Xr = rr => {
+         (0, Zr.j)(Rr, rr) || (Rr = rr, xr.l.Un(dr.e, Rr))
```

#### 37. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L585-L605` → after: `L617-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L617-L619) · [Before (L585-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L585-L605)

```diff
-       Us = {
-         name: "TextSampler",
-         className: "TextSamplerMaterialPlugin",
-         priority: 60,
-         defines: () => (0, us.e)("TEXT_SAMPLER"),
-         getUniforms: ss => (0, ns.b)(bs, "fragment", ss),
-         bind(ss) {
-           ss.updateFloat(Ks, this.lodBias)
-         },
-         uniformsVersion: () => 0,
-         getCustomCode(ss, ws) {
-           if ("fragment" !== ss) return null;
-           const Gs = (0, cs.O)(ws, `vec4 ${os}(sampler2D s, vec2 uv, float bias)`, `fn ${os}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
-             us = (0, cs.O)(ws, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
-             ns = `${(0,cs.W)(ws,"vDiffuseUV")} + uvOffset`,
-             Es = (0, cs.O)(ws, `${os}(diffuseSampler, ${ns}, ${(0,cs.Gb)(ws,Ks)})`, `${os}(diffuseSampler, diffuseSamplerSampler, ${ns}, ${(0,cs.Gb)(ws,Ks)})`);
- ... (5 more removed lines; see GitHub link above)
+       nr = () => {
+         const [rr, Wr] = (0, mr.useState)(gr);
+         return (0, Vr.e)(dr.e, Wr), rr
```

#### 38. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L607-L631` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L621-L627) · [Before (L607-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L607-L631)

```diff
-     (0, Es.m)(Us)
-   },
-   45563: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       CapeMaterialPlugin: () => ms,
-       HueTintMaterialPlugin: () => gs,
-       LifeformMaterialPlugin: () => rs,
-       OverlayMaterialPlugin: () => Ds
-     });
-     var us = Gs(45570),
-       ns = Gs(41991);
-     class cs extends((0, us.d)(ns.c)) {}(0, us.f)(ns.c, cs);
-     var Es = Gs(41297);
-     class Ks extends((0, us.d)(Es.e)) {}(0, us.f)(Es.e, Ks);
-     var bs = Gs(41839);
-     class os extends((0, us.d)(bs.e)) {}(0, us.f)(bs.e, os);
- ... (9 more removed lines; see GitHub link above)
+     let Sr = !1;
+     const Er = rr => {
+         rr !== Sr && (Sr = rr, xr.l.Un(dr.i, rr))
+       },
+       Br = () => {
+         const [rr, Wr] = (0, mr.useState)(Sr);
+         return (0, Vr.e)(dr.i, Wr), rr
```

#### 39. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L648` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L630) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L648)

```diff
-   11426: (ss, ws, Gs) => {
+   11270: (rr, Wr, or) => {
```

#### 40. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L650-L651` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L632-L633) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L650-L651)

```diff
-       d: () => ns,
-       g: () => Es,
+       b: () => Vr,
+       e: () => mr,
```

#### 41. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L653` → after: `L635-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L635-L638) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L653)

```diff
-       m: () => bs
+       k: () => dr,
+       n: () => Rr,
+       q: () => gr,
+       t: () => Zr
```

#### 42. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L655-L669` → after: `L640-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L640-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L640-L646) · [Before (L655-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L655-L669)

```diff
-     var us = Gs(25);
-     const ns = "touchSprintChanged";
-     let cs = !0;
- 
-     function Es() {
-       return cs
-     }
- 
-     function Ks(ss) {
-       ss !== cs && (cs = ss, us.j.bo(ns, ss))
-     }
- 
-     function bs(ss, ws) {
-       return null !== ss && null !== ws && ss > ws
-     }
+     const mr = "controllerActionHintChanged",
+       xr = "controllerActionWheelHintChanged",
+       Vr = "controllerOpenChat",
+       Zr = "controllerSneakToggledChanged",
+       dr = "controllerAttackLatchedChanged",
+       Rr = "controllerDropStackHoldChanged",
+       gr = "controllerPickBlockHintChanged"
```

#### 43. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L671` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L648) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L671)

```diff
-   45570: (ss, ws, Gs) => {
+   11206: (rr, Wr, or) => {
```

#### 44. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L674-L675` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L651-L653) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L674-L675)

```diff
-       d: () => Cs,
-       f: () => ds
+       g: () => Vr,
+       h: () => Rr,
+       k: () => dr
```

#### 45. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L677-L836` → after: `L655-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L655-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L655-L678) · [Before (L677-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L677-L836)

```diff
-     var us = Gs(44775),
-       ns = Gs(45574),
-       cs = Gs(45616),
-       Es = Gs(45578),
-       Ks = Gs(41814),
-       bs = Gs(41822),
-       os = Gs(41828),
-       Zs = Gs(41830),
-       Us = Gs(41278),
-       Ps = Gs(41240),
-       xs = Gs(41242),
-       qs = Gs(45583),
-       ks = Gs(41210),
-       Qs = Gs(41229),
-       Ms = Gs(41203);
- 
- ... (144 more removed lines; see GitHub link above)
+     var mr = or(1725),
+       xr = or(1686);
+     const Vr = "controllerInventoryCursorChanged",
+       Zr = {
+         showing: !1,
+         kind: null,
+         holding: !1,
+         slotHasItem: !1,
+         pressHints: null,
+         hasCategories: !1,
+         hasList: !1,
+         openButtonCloses: !1,
+         steppingSlots: !1,
+         quickMoveToHotbar: !1,
+         dropStackHold: null,
+         hotbarPicking: !1
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L838-L849` → after: `L680-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L680-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L680-L689) · [Before (L838-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L838-L849)

```diff
-     }
- 
-     function vs(ss, ws) {
-       if (!(ws instanceof us.StandardMaterial) || ws.specularTexture) return;
-       const {
-         r: Gs,
-         g: ns,
-         b: cs
-       } = ws.specularColor;
-       0 === Gs && 0 === ns && 0 === cs && (ss.SPECULARTERM = !1)
-     }(0, Zs.h)({
-       disableUnusedSpecularTerm: vs
+   },
+   11200: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Sr,
+       g: () => dr,
+       i: () => Rr,
+       k: () => Zr,
+       l: () => Vr,
+       p: () => Xr,
+       s: () => nr
```

#### 47. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L851-L880` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L691-L696) · [Before (L851-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L851-L880)

```diff
-     var Ys = Gs(41250),
-       as = Gs(41491);
-     const fs = new RegExp(`^#define ${os.c}\\s*$`, "m");
-     class Ns extends(Cs(os.g)) {
-       constructor(ss, ws) {
-         super(ss, ws), this.SP = !1, ws.ditherOnlyWhileFading && (as.f.add(ss), this.prewarmDitherTwins(ss))
-       }
-       prewarmDitherTwins(ss) {
-         const ws = new WeakSet;
-         ss.onEffectCreatedObservable.add((Gs => {
-           let {
-             effect: us,
-             subMesh: ns
-           } = Gs;
-           if (this.featureState.prewarmingDither || ws.has(us)) return;
-           ws.add(us);
- ... (14 more removed lines; see GitHub link above)
+     let mr = null;
+     const xr = new Set,
+       Vr = rr => (mr = rr, () => {
+         if (mr === rr) {
+           mr = null;
+           for (const rr of xr) rr()
```

#### 48. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L882-L905` → after: `L698-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L698-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L698-L706) · [Before (L882-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L882-L905)

```diff
-         return null !== ws.effect
-       }
-       dispose(ss) {
-         this.SP = !0, super.dispose(ss)
-       }
-     }
-     class Xs extends(Cs(Us.e)) {}
-     const As = new Map;
- 
-     function ds(ss, ws) {
-       As.set(ss, ws)
-     }
-     ds(Ks.c, ms), ds(bs.j, Os), ds(os.g, Ns), ds(Zs.k, ps), ds(Us.e, Xs), (0, Ps.e)({
-       create: (ss, ws) => {
-         const Gs = new us.StandardMaterial(ss.name, ws);
-         return (0, Ys.n)(ss, Gs), Gs.detailMap._pluginDefineNames
- ... (8 more removed lines; see GitHub link above)
+       }),
+       Zr = rr => (xr.add(rr), () => {
+         xr.delete(rr)
+       }),
+       dr = () => mr,
+       Rr = () => null !== mr;
+     let gr = null;
+     const Xr = rr => {
+         gr = rr
```

#### 49. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L907-L945` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L708-L710) · [Before (L907-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L907-L945)

```diff
-       texture: (ss, ws, Gs) => {
-         let {
-           url: us,
-           noMipmap: ns,
-           invertY: cs,
-           samplingMode: Ks,
-           data: bs,
-           sets: os
-         } = Gs;
-         if (!bs) {
-           const Gs = new Es.b(us, ws, ns, cs, Ks, null, ((ss, ws) => {
-             (0, xs.Z)(us, (0, xs.nb)(ss, ws))
-           }));
-           return Object.assign(Gs, os), void(0, xs.L)(ss, Gs)
-         }
-         const Zs = {},
- ... (23 more removed lines; see GitHub link above)
+       nr = () => {
+         const rr = gr;
+         return gr = null, rr
```

#### 50. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L947-L959` → after: `L712-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L712-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L712-L726) · [Before (L947-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L947-L959)

```diff
-       cube: (ss, ws, Gs) => {
-         let {
-           rootUrl: us,
-           files: cs,
-           noMipmap: Ks,
-           luminance: bs
-         } = Gs;
-         const {
-           samplingMode: os
-         } = ss.sampler, Zs = os === (0, xs.z)(Ks) ? null : () => {
-           (0, Ys.E)(Us, os)
-         }, Us = new ns.d(us, ws, null, Ks, cs, Zs, null, (0, xs.v)(bs));
-         Us.coordinatesMode = Es.b.SKYBOX_MODE, (0, xs.L)(ss, Us)
+       Sr = (rr, Wr) => {
+         var or, mr;
+         return null !== (or = null !== (mr = rr.find((rr => rr.element === Wr))) && void 0 !== mr ? mr : rr.find((rr => rr.element.contains(Wr)))) && void 0 !== or ? or : null
+       }
+   },
+   11212: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Vr,
+       h: () => Zr
+     });
+     var mr = or(68);
+     const xr = new WeakMap,
+       Vr = rr => {
+         var Wr, or;
+         return null !== (Wr = null === (or = xr.get(rr)) || void 0 === or ? void 0 : or.current) && void 0 !== Wr ? Wr : null
```

#### 51. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L961-L976` → after: `L728-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L728-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L728-L739) · [Before (L961-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L961-L976)

```diff
-       canvas: (ss, ws, Gs) => {
-         let {
-           width: us,
-           height: ns,
-           mipmaps: Ks,
-           samplingMode: bs,
-           hasAlpha: os = !1,
-           wrap: Zs = Es.b.CLAMP_ADDRESSMODE
-         } = Gs;
-         const Us = new cs.e(ws, {
-           width: us,
-           height: ns
-         }, ss, Ks, bs);
-         Us.hasAlpha = os, Us.wrapU = Zs, Us.wrapV = Zs;
-         const Ps = (0, Ys.v)(Us);
-         return (0, Ys.y)(Ps, Us), Ps
+       Zr = (rr, Wr) => {
+         const or = (0, mr.useRef)(Wr);
+         or.current = Wr;
+         const Vr = (0, mr.useRef)(null);
+         (0, mr.useEffect)((() => {
+           const Wr = rr.current,
+             mr = Vr.current;
+           Wr !== mr && (mr && xr.get(mr) === or && xr.delete(mr), Vr.current = Wr, Wr && xr.set(Wr, or))
+         })), (0, mr.useEffect)((() => () => {
+           const rr = Vr.current;
+           rr && xr.get(rr) === or && xr.delete(rr), Vr.current = null
+         }), [])
```

#### 52. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L980` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L742) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L980)

```diff
-   45609: (ss, ws, Gs) => {
+   11360: (rr, Wr, or) => {
```

#### 53. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L984` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L746) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L984)

```diff
-       k: () => Ps
+       i: () => dr
```

#### 54. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L986-L1049` → after: `L748-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L748-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L748-L800) · [Before (L986-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L986-L1049)

```diff
-     var us = Gs(45599),
-       ns = Gs(44572),
-       cs = Gs(44813),
-       Es = Gs(44925),
-       Ks = Gs(45604),
-       bs = Gs(44917),
-       os = Gs(41363);
-     class Zs extends Es.c {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (ss, ws) => {
-           this.releaseUnlessInstanced(ws)
-         }, this.onLinked = null
-       }
-       link(ss) {
-         var ws;
-         (0, os.m)(ss), this.model = ss, null === (ws = this.onLinked) || void 0 === ws || ws.call(this, ss)
- ... (48 more removed lines; see GitHub link above)
+     or(25);
+     var mr = or(2319),
+       xr = or(1686),
+       Vr = or(1667);
+     const Zr = rr => {
+         var Wr, or;
+         return (0, Vr.k)() && null !== (Wr = null === (or = (0, xr.f)()) || void 0 === or ? void 0 : or.getGlyphForNoaAction(rr)) && void 0 !== Wr ? Wr : null
+       },
+       dr = "controllerGlyph:",
+       Rr = rr => rr.startsWith(dr);
+     Vr.d, mr.e, mr.d
+   },
+   10645: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       e: () => Rr,
+ ... (37 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1051-L1056` → after: `L802-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L802-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L802-L808) · [Before (L1051-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1051-L1056)

```diff
-               updatable: ss.isUpdatable(),
-               stride: Ks,
-               type: bs,
-               normalized: Us,
-               takeBufferOwnership: !0,
-               instanced: ss.getIsInstanced()
+               index: Number(or.call(rr)),
+               id: String(Vr.call(rr)),
+               connected: !0 === Zr.call(rr),
+               mapping: String(dr.call(rr)),
+               buttons: [],
+               axes: [],
+               vendorName: xr(rr)
```

#### 56. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1058` → after: `L810-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L810-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L810-L857) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1058)

```diff
-           ws.setVerticesBuffer(new us.f(this.NP(), xs, cs, qs), Ps)
+           for (let or = 0; or < Wr.length; or++) Sr.buttons.push({
+             pressed: !0 === Xr.call(Wr[or]),
+             value: Number(nr.call(Wr[or]))
+           });
+           for (let or = 0; or < mr.length; or++) Sr.axes.push(Number(mr[or]));
+           return Sr
+         } : null
+       })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
+       dr = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
+       Rr = () => dr ? dr.call(navigator) : []
+   },
+   10650: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
+     });
+     const mr = rr => ({
+ ... (32 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1062-L1069` → after: `L860-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L860-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L860-L873) · [Before (L1062-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1062-L1069)

```diff
-       static mergeMeshes(ss, ws, Gs, us, ns, cs) {
-         const bs = ss[0].RY(),
-           os = new Ks.b(ss[0].name + "_merged", bs),
-           Us = new Zs(Es.c.RandomId(), bs, void 0, !1, os);
-         try {
-           if (!Ks.b.MergeMeshes(ss, ws, Gs, os, ns, cs)) return os.dispose(), null
-         } catch (Ps) {
-           throw os.dispose(), Ps
+   },
+   11231: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr,
+       f: () => xr
+     });
+     let mr = null;
+     const xr = function(rr) {
+         const Wr = {
+           cycle: rr,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return mr = Wr, () => {
+           mr === Wr && (mr = null)
```

#### 58. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1071-L1074` → after: `L875-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L875-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L875-L878) · [Before (L1071-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1071-L1074)

```diff
-         return Us.relink(), os
-       }
-       removeVerticesData(ss) {
-         this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
+       },
+       Vr = () => {
+         var rr;
+         return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
```

#### 59. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1076-L1077` → after: `L880-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L880-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L880-L899) · [Before (L1076-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1076-L1077)

```diff
-       dispose() {
-         this.release(), super.dispose()
+   },
+   11336: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => xr,
+       f: () => Zr,
+       g: () => Vr,
+       k: () => mr,
+       n: () => dr,
+       r: () => gr,
+       u: () => Xr
+     });
+     const mr = "controllerActionWheelOpen",
+       xr = "controllerActionWheelAim",
+       Vr = "controllerActionWheelCommit",
+       Zr = "controllerActionWheelClose",
+       dr = "controllerActionWheelPick";
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1079-L1081` → after: `L901-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L901-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L901-L929) · [Before (L1079-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1079-L1081)

```diff
-       releaseUnlessInstanced(ss) {
-         var ws;
-         ss && null !== (ws = this.getVertexBuffer(ss)) && void 0 !== ws && ws.getIsInstanced() || this.release()
+   },
+   11327: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Vr,
+       f: () => xr
+     });
+     let mr = 0;
+     const xr = () => {
+         mr++
+       },
+       Vr = () => mr
+   },
+   11226: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Rr,
+       e: () => xr,
+ ... (13 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1083-L1084` → after: `L931-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L931-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L931-L949) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1083-L1084)

```diff
-       release() {
-         this.model && ((0, os.r)(this.model), this.model = null)
+   },
+   11345: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Er,
+       g: () => Sr,
+       k: () => nr,
+       o: () => Xr
+     });
+     var mr = or(25),
+       xr = or(11352),
+       Vr = or(2763);
+     const Zr = 40;
+     let dr = !1,
+       Rr = 0;
+ 
+     function gr() {
+ ... (3 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1089-L1106` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L973) · [Before (L1089-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1089-L1106)

```diff
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ks.b(ss, Gs);
-       const ns = (0, os.l)(ws),
-         {
-           positions: cs,
-           normals: Us,
-           uvs: Ps,
-           indices: xs,
-           named: qs = {}
-         } = ws,
-         ks = new bs.e;
-       ks.positions = cs, ks.normals = null !== Us && void 0 !== Us ? Us : null, ks.uvs = null !== Ps && void 0 !== Ps ? Ps : null, ks.indices = xs;
-       const Qs = new Zs(Es.c.RandomId(), Gs, ks, !1, us);
-       for (const {
-           kind: Es,
-           components: Ks
-         }
- ... (2 more removed lines; see GitHub link above)
+       (0, Vr.q)("frame") && (0, Vr.k)("frame", `${rr} prewarm ${Wr} after ${Math.round(or)} ms, at ${(0,xr.d)(performance.now())} ms`)
```

#### 63. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1110-L1123` → after: `L977-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L977-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L977-L981) · [Before (L1110-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1110-L1123)

```diff
-       let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const ns = new Ks.b(ss, Gs),
-         {
-           positions: cs,
-           normals: Es,
-           uvs: os,
-           indices: Zs
-         } = ws;
-       return Object.assign(new bs.e, {
-         positions: cs,
-         normals: Es,
-         uvs: os,
-         indices: Zs
-       }).applyToMesh(ns, us), ns
+       (0, Vr.q)("frame") && (0, Vr.k)("frame", `emote wheel drawn closed (opacity ${or}) ${rr} after ${Math.round(Wr)} ms, at ${(0,xr.d)(performance.now())} ms`)
+     }
+ 
+     function Er() {
+       (0, Vr.q)("frame") && (0, Vr.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,xr.d)(performance.now())} ms`)
```

#### 64. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1126-L1147` → after: `L984-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L984-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L984-L1037) · [Before (L1126-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1126-L1147)

```diff
-   45590: (ss, ws, Gs) => {
-     function us(ss, ws, Gs) {
-       const us = ws * ws * 4,
-         ns = ss[0].layers,
-         cs = ns * (ss.length - 1) + ss[ss.length - 1].layers,
-         Es = new Uint8Array(cs * us);
-       ss.forEach(((ws, Gs) => {
-         const cs = Gs + 1 < ss.length ? Math.min(ws.layers, ns) : ws.layers;
-         Es.set(new Uint8Array(ws.pixels.buffer, ws.pixels.byteOffset, cs * us), Gs * ns * us)
-       }));
-       const Ks = Math.max(1, Math.min(cs, Gs || cs));
-       if (Ks === cs) return [{
-         pixels: Es,
-         layers: cs
-       }];
-       const bs = [];
- ... (6 more removed lines; see GitHub link above)
+   11338: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Sr
+     });
+     var mr = or(1432),
+       xr = or(2088),
+       Vr = or(10645),
+       Zr = or(1701),
+       dr = or(10650);
+     const Rr = 2e3,
+       gr = 300,
+       Xr = .25,
+       nr = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];
+ 
+     function Sr() {
+       let rr = performance.now();
+ ... (38 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1152-L1153` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L1043) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1152-L1153)

```diff
-       d: () => us,
-       h: () => cs
+       c: () => Zr
```

#### 66. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1155` → after: `L1045-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1045-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L1045-L1047) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1155)

```diff
-     const ns = new WeakMap;
+     var mr = or(11297),
+       xr = or(699),
+       Vr = or(773);
```

#### 67. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1157` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L1049) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1157)

```diff
-     function cs(ss, ws, Gs) {
+     function Zr(rr) {
```

#### 68. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1159-L1171` → after: `L1051-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1051-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L1051-L1059) · [Before (L1159-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1159-L1171)

```diff
-       const Es = null !== (us = ns.get(ss)) && void 0 !== us ? us : new Map;
-       ns.set(ss, Es);
-       const Ks = null !== (cs = Es.get(ws[0])) && void 0 !== cs ? cs : [];
-       Es.set(ws[0], Ks);
-       const bs = Ks.find((ss => ss.urls.length === ws.length && ss.urls.every(((ss, Gs) => ss === ws[Gs]))));
-       if (bs) return bs.built;
-       const os = {
-         urls: [...ws],
-         built: Gs()
-       };
-       return Ks.push(os), os.built.catch((() => {
-         Ks.splice(Ks.indexOf(os), 1)
-       })), os.built
+       if ((0, xr.E)(rr)) return !0;
+       const Zr = null !== (Wr = null === (or = Vr.siteUsedData[Vr.siteUsed]) || void 0 === or ? void 0 : or.adConfig.showRewardedAds) && void 0 !== Wr && Wr;
+       for (const xr in rr) {
+         const Wr = rr[xr];
+         if (null !== Wr && void 0 !== Wr && Wr.items)
+           for (const rr in Wr.items)
+             if ((0, mr.e)(Wr.items[rr], Zr)) return !1
+       }
+       return !0
```

#### 69. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1173` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/191.js#L1061-L1062) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/191.js#L1173)

```diff
-   }
+   },
+   11355: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   37331: (ss, ws, Gs) => {
+   11483: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L6)

```diff
-       d: () => Us
+       e: () => gr,
+       i: () => Rr,
+       m: () => Er,
+       n: () => Xr
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L8-L14` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L11-L26) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L8-L14)

```diff
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1781),
-       Es = Gs(1773),
-       Ks = Gs(2467),
-       bs = Gs(2277),
-       os = Gs(1481);
+     var mr = or(11442),
+       xr = or(4074);
+     const Vr = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+       }, {
+         id: "bag",
+         key: ".TouchInventoryKey.BagKey",
+         x: "--touch-bag-onscreen-x",
+         y: "--touch-bag-onscreen-y",
+         on: null
+       }],
+       Zr = ".HotBarContainer.Touch .TouchInventoryKeys";
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L17-L24` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L29) · [Before (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L17-L24)

```diff
-       return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
-         ...ss,
-         style: {
-           ...ss.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : ss)) : ss
+       return Vr.find((Wr => rr.matches(Wr.key)))
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L29-L81` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L34) · [Before (L29-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L29-L81)

```diff
-       let {
-         title: us,
-         buttonText: Us,
-         onClick: Ps,
-         analyticsClick: xs,
-         touchPressOn: qs,
-         compact: ks = !1
-       } = ss;
-       return (0, os.jsxs)("div", {
-         className: ns()("ShopHyperOffer", {
-           Compact: ks
-         }),
-         "data-pad-focusable": !0,
-         ...(0, cs.getAnalyticsClickAttributes)(xs),
-         ...qs ? (0, Es.f)(Ps, qs) : {
-           onClick: Ps
- ... (37 more removed lines; see GitHub link above)
+       return null !== (Wr = null === (or = dr(rr)) || void 0 === or ? void 0 : or.id) && void 0 !== Wr ? Wr : null
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L90-L117` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L37-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L37-L58) · [Before (L90-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L90-L117)

```diff
-     function ns(ss, ws) {
-       const Gs = performance.now() + ss;
-       return 0 !== ws && Math.abs(Gs - ws) < us ? ws : Gs
-     }
-   },
-   43337: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs,
-       c: () => Es
-     });
-     var us = Gs(25),
-       ns = Gs(1683);
-     class cs {
-       constructor(ss, ws) {
-         this.sliceEvent = ss, this.slices = ws, this.seq = 0
-       }
- ... (12 more removed lines; see GitHub link above)
+     function gr(rr) {
+       const Wr = rr.getBoundingClientRect(),
+         or = function(rr) {
+           var Wr;
+           const or = dr(rr),
+             mr = null === (Wr = rr.parentElement) || void 0 === Wr ? void 0 : Wr.style;
+           return or && mr ? {
+             x: parseFloat(mr.getPropertyValue(or.x)) || 0,
+             y: parseFloat(mr.getPropertyValue(or.y)) || 0
+           } : {
+             x: 0,
+             y: 0
+           }
+         }(rr);
+       return {
+         left: Wr.left - or.x,
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L122` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L63) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L122)

```diff
-       return (0, ns.b)(ss.sliceEvent(ws), (() => ss.get(ws)))
+       return rr.classList.contains((0, xr.H)(Wr))
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L162` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L67) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L162)

```diff
-       return ss(Is["player" === ws ? "other" : ws])
+       return ["hotbar", "inventory", Wr].some((Wr => rr.classList.contains((0, xr.H)(Wr)) || "" !== rr.style.getPropertyValue((0, xr.K)(Wr))))
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L165-L171` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L70-L71) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L165-L171)

```diff
-     function Bs(ss, ws) {
-       const [, Gs, us, ns, cs] = ws;
-       return "spectated" === Gs ? "" === ns ? ss(`${Os}matchOver`) : ss(`${Os}teamWins`, {
-         team: (0, Fs.n)(ss, ns)
-       }) : "win" === Gs ? ss(`${Os}victory`) : 0 === us || cs.length <= 2 ? ss(`${Os}defeat`) : ss(`${Os}placeTitle`, {
-         place: String(us)
-       })
+     function Sr(rr) {
+       return Math.abs(rr) < 1 ? 0 : Math.round(rr)
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L175-L182` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L75-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L75-L132) · [Before (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L175-L182)

```diff
-       var ws;
-       const Gs = null === (ws = (0, ys.c)(ss, "hud").wire) || void 0 === ws ? void 0 : ws[0],
-         {
-           wire: us,
-           lobbyAt: ns
-         } = (0, ys.c)(ss, "roundEnd"),
-         cs = (0, Ds.k)(ns) > 0;
-       return "ended" === Gs && "roundEnd" === us[0] && "spectated" !== us[1] && cs ? us : null
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(rr) {
+         var Wr;
+         const or = rr.defaultView;
+         if (!or || !rr.body) return null;
+         let mr = Br.get(rr);
+         null !== (Wr = mr) && void 0 !== Wr && Wr.isConnected || (mr = rr.createElement("div"), mr.setAttribute("aria-hidden", "true"), mr.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibilit … [truncated]
+         const xr = mr.getBoundingClientRect();
+         if (xr.width <= 0 || xr.height <= 0) return null;
+         return {
+           top: xr.top,
+           right: or.innerWidth - xr.right,
+           bottom: or.innerHeight - xr.bottom,
+           left: xr.left
+         }
+       }(rr);
+       const or = rr.querySelector(Zr),
+ ... (42 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L186-L206` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L161) · [Before (L186-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L186-L206)

```diff
-       let {
-         result: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Cs.B)(), us = ws[3];
-       return (0, zs.jsxs)("div", {
-         className: os()("BedwarsResultHeading", {
-           Won: "win" === ws[1]
-         }),
-         children: [(0, zs.jsx)("div", {
-           className: "BedwarsResultHeadingTitle FullyFancyText",
-           children: Bs(Gs, ws)
-         }), "" !== us && (0, zs.jsx)("div", {
-           className: "BedwarsResultHeadingWinner SmallTextBold",
-           style: (0, Fs.r)(us),
- ... (5 more removed lines; see GitHub link above)
+       return rr.contains("TouchHotbar") && !rr.contains("TouchHotbarKeysAbove") && !Zr.some((Wr => rr.contains(Wr)))
```

#### 12. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L211-L212` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L166-L171) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L211-L212)

```diff
-         team: ws,
-         gone: Gs = !1
+         left: Wr,
+         right: or,
+         height: mr,
+         rowTop: Zr,
+         besideBottom: dr,
+         obstacles: Rr
```

#### 13. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L214-L222` → after: `L173-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L173-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L173-L180) · [Before (L214-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L214-L222)

```diff
-       return (0, zs.jsx)("span", {
-         className: os()("BedwarsBedIcon", {
-           Gone: Gs
-         }),
-         children: (0, zs.jsx)(rs.e, {
-           itemName: (0, Fs.k)(ws),
-           amount: 0
-         })
-       })
+       const gr = Rr.filter((rr => rr.left < or + xr && rr.right > Wr - xr));
+       let Xr = dr;
+       for (let xr = 0; xr <= gr.length; xr++) {
+         const rr = gr.filter((rr => rr.top < Xr + Vr && rr.bottom > Xr - mr - Vr));
+         if (0 === rr.length) break;
+         Xr = Math.min(...rr.map((rr => rr.top))) - Vr
+       }
+       return Xr === dr ? null : Math.ceil(Zr - Xr)
```

#### 14. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L228-L229` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L185-L188) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L228-L229)

```diff
-         store: Gs,
-         variation: us
+         start: Wr,
+         end: or,
+         width: mr,
+         zoneRight: Vr
```

#### 15. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L231-L284` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L190-L191) · [Before (L231-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L231-L284)

```diff
-       const {
-         t: ns
-       } = (0, Cs.B)(), Es = (0, ys.c)(Gs, "leaderboard"), Ks = (0, ys.c)(Gs, "spectators"), bs = (0, gs.p)(), [, Us = "", Ps = "", ks = "", , Ms = []] = null !== (ws = (0, ys.c)(Gs, "hud").wire) && void 0 !== ws ? ws : [], rs = Ms.filter((ss => ss[3] > 0)), Ds = (0, Fs.L)(rs, ks) … [truncated]
-       return (0, zs.jsx)(ms.j, {
-         titleId: "bedwarsBoardTitle",
-         title: ns(`${Os}mode_${null!==us&&void 0!==us?us:"4v4v4v4"}`),
-         className: os()("BedwarsBoard", {
-           BedwarsBoardCols3: Rs(Ms.length)
-         }),
-         leading: (0, zs.jsxs)(ls.X, {
-           className: "BedwarsBoardLeave",
-           onClick: () => {
-             (0, qs.b)()
-           },
-           children: [(0, zs.jsx)(Qs.e, {
-             name: "arrow-left"
- ... (38 more removed lines; see GitHub link above)
+       const Zr = Math.max(0, Math.floor(or - Wr - mr));
+       return null === Vr ? 0 : Math.min(Zr, Math.max(0, Math.ceil(Vr + xr - Wr)))
```

#### 16. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L288-L357` → after: `L195-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L195-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L195-L200) · [Before (L288-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L288-L357)

```diff
-       let {
-         team: [ws, Gs, us, , ns],
-         mine: cs,
-         rows: Es
-       } = ss;
-       const {
-         t: Ks
-       } = (0, Cs.B)(), bs = (0, gs.p)(), Zs = (0, gs.j)(), Us = (0, ks.f)("lobbyLeaderboardRows"), Ps = (0, ks.f)("players"), xs = [{
-         key: "name",
-         header: (0, zs.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, zs.jsxs)("span", {
-             className: "BedwarsBoardTeamName",
-             children: [(0, zs.jsx)(hs, {
-               team: ws,
-               gone: "gone" === Gs
- ... (54 more removed lines; see GitHub link above)
+       var Wr;
+       const or = rr.querySelector(".JoystickZone"),
+         mr = null === or || void 0 === or ? void 0 : or.getBoundingClientRect();
+       if (!or || !mr || 0 === mr.width) return null;
+       const xr = null === (Wr = or.parentElement) || void 0 === Wr ? void 0 : Wr.getBoundingClientRect();
+       return xr && xr.width > 0 ? Math.min(mr.right, xr.left + xr.width * nr) : mr.right
```

#### 17. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L361` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L205) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L361)

```diff
-       return 3 === ss || 5 === ss || 6 === ss
+       return Array.from(rr.children).filter((rr => !rr.classList.contains("HotBarRow")))
```

#### 18. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L364-L370` → after: `L208-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L208-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L208-L216) · [Before (L364-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L364-L370)

```diff
-     function Ws(ss, ws) {
-       var Gs;
-       if ((null === ss || void 0 === ss ? void 0 : ss.name) !== ws) return ws;
-       const us = null === (Gs = ss.cosmetics) || void 0 === Gs ? void 0 : Gs.nameColour;
-       return (0, zs.jsx)(Ms.b, {
-         text: (0, Us.r)(ss.ranks, ws, us === Ps.b ? void 0 : us)
-       })
+     function Er(rr, Wr, or, mr) {
+       let xr = rr;
+       for (let Vr = 0; Vr < Wr.length; Vr++) {
+         const rr = or(xr),
+           Vr = Wr.filter((Wr => Wr.left < rr.right && Wr.right > rr.left && Wr.top < rr.bottom && Wr.bottom > rr.top));
+         if (0 === Vr.length) break;
+         xr = mr(Math.min(...Vr.map((rr => rr.top))))
+       }
+       return xr
```

#### 19. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L374-L383` → after: `L220-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L220-L230) · [Before (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L374-L383)

```diff
-       var ws, Gs;
-       const us = null === ss || void 0 === ss || null === (ws = ss.values) || void 0 === ws ? void 0 : ws.rank,
-         ns = null === ss || void 0 === ss || null === (Gs = ss.values) || void 0 === Gs ? void 0 : Gs.mmrDisplay;
-       return void 0 === us || void 0 === ns ? null : (0, zs.jsxs)(zs.Fragment, {
-         children: [(0, zs.jsx)(Ms.b, {
-           text: us
-         }), " \xb7 ", (0, zs.jsx)(Ms.b, {
-           text: ns
-         })]
-       })
+       return function(rr) {
+         const Wr = [],
+           or = (rr, mr) => {
+             const xr = rr.getBoundingClientRect();
+             if (xr.width > 0 && xr.height > 0) Wr.push(rr);
+             else if (mr < 2)
+               for (const Wr of Array.from(rr.children)) or(Wr, mr + 1)
+           };
+         for (const mr of rr) or(mr, 0);
+         return Wr
+       }(Sr(rr).flatMap((rr => rr.classList.contains("AuraBarWrapper") ? [] : rr.classList.contains("BottomScreenStatBarList") ? Array.from(rr.children) : [rr]))).filter((rr => !rr.matches(Nr)))
```

#### 20. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L385-L386` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L232-L233) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L385-L386)

```diff
-     var Ls = Gs(43345);
-     const ps = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];
+     const Nr = "[data-over-keys]",
+       Ur = 8;
```

#### 21. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L388-L467` → after: `L235-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L235-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L235-L244) · [Before (L388-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L388-L467)

```diff
-     function vs(ss) {
-       return `bedwars:${ss}`
-     }
-     class Ys extends ys.b {
-       constructor() {
-         super(vs, {
-           hud: {
-             wire: null,
-             scheduleAt: [],
-             shrinkAt: 0
-           },
-           lobby: {
-             wire: ["none"],
-             startsAt: 0
-           },
-           roundEnd: {
- ... (64 more removed lines; see GitHub link above)
+     function zr(rr, Wr, or) {
+       const mr = (rr.top + rr.bottom) / 2;
+       let xr = rr.bottom;
+       for (let Zr = 0; Zr <= Wr.length; Zr++) {
+         const or = xr - (rr.bottom - rr.top),
+           Vr = Wr.filter((Wr => Wr.left < rr.right && Wr.right > rr.left && Wr.top < xr + Ur && Wr.bottom > or));
+         if (0 === Vr.length) break;
+         const Zr = Vr.reduce(((rr, Wr) => Wr.top < rr.top ? Wr : rr));
+         if (Zr.top < mr && Zr.bottom < rr.bottom) return 0;
+         xr = Zr.top - Ur
```

#### 22. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L469-L490` → after: `L246-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L246-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L246-L264) · [Before (L469-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L469-L490)

```diff
-       receiveEvent(ss) {
-         switch (ss[0]) {
-           case "finalKill":
-             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ss)]);
-             break;
-           case "bedDestroyed":
-             this.set("bedDestroyed", this.entry(ss));
-             break;
-           case "teamEliminated": {
-             const ws = this.entry(ss);
-             this.set("teamEliminated", ws), this.set("eliminations", [...this.get("eliminations"), ws]);
-             break
-           }
-           case "upgrade":
-             this.set("upgrade", this.entry(ss));
-             break;
- ... (6 more removed lines; see GitHub link above)
+       const Vr = Math.ceil(rr.bottom - xr);
+       return rr.top - Vr < or ? 0 : Vr
+     }
+ 
+     function Dr(rr) {
+       const Wr = rr.querySelector(".BottomMiddleElements"),
+         or = Wr ? Array.from(Wr.querySelectorAll(Nr)) : [];
+       if (0 === or.length || rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
+       const xr = Array.from(rr.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(mr.g).filter((rr => null !== rr));
+       for (const mr of or) {
+         const rr = mr.getBoundingClientRect(),
+           Wr = parseFloat(mr.style.getPropertyValue("--over-keys-lift")) || 0,
+           or = rr.width > 0 ? zr({
+             left: rr.left,
+             top: rr.top + Wr,
+             right: rr.right,
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L497-L519` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L268-L271) · [Before (L497-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L497-L519)

```diff
-     function Xs(ss) {
-       let {
-         store: ws,
-         votes: Gs
-       } = ss;
-       const us = (0, ys.c)(ws, "lobby");
-       if ("lobby" !== us.wire[0]) return null;
-       const ns = us.wire;
-       return (0, zs.jsx)(as.e, {
-         status: (0, zs.jsx)(As, {
-           wire: ns,
-           startsAt: us.startsAt
-         }),
-         cards: ns[7].length > 0 && (0, zs.jsx)(Ns.d, {
-           maps: ns[7],
-           myVoteWeight: ns[8],
- ... (7 more removed lines; see GitHub link above)
+     function pr(rr, Wr) {
+       var or;
+       const mr = null === (or = rr.querySelector(":scope > .AuraBarWrapper")) || void 0 === or ? void 0 : or.getBoundingClientRect();
+       return (mr && mr.height > 0 ? mr.top : Wr) - Vr
```

#### 24. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L521-L561` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L273) · [Before (L521-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L521-L561)

```diff
-     const As = (0, us.memo)((function(ss) {
-       let {
-         wire: ws,
-         startsAt: Gs
-       } = ss;
-       const [, us, , ns, cs, Es, Ks] = ws, {
-         t: bs
-       } = (0, Cs.B)();
-       return (0, zs.jsxs)(fs.j, {
-         waiting: "waiting" === us,
-         startsAt: Gs,
-         children: [Es.length > 0 && (0, zs.jsxs)("span", {
-           className: "BedwarsLobbyTeams",
-           children: [(0, zs.jsx)("span", {
-             className: "BedwarsLobbyPads",
-             children: Es.map((ss => {
- ... (25 more removed lines; see GitHub link above)
+     const Kr = ".BottomScreenMessage, [data-passing-over-row]";
```

#### 25. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L563-L593` → after: `L275-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L275-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L275-L294) · [Before (L563-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L563-L593)

```diff
-     function uw(ss) {
-       let {
-         moments: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Cs.B)(), {
-         isTouchScreen: us
-       } = (0, xs.t)(["isTouchScreen"]), {
-         bedLost: ns,
-         stamp: cs
-       } = ws;
-       return (0, zs.jsxs)(zs.Fragment, {
-         children: [null !== ns && (0, zs.jsx)("div", {
-           className: "BedwarsBedLostEdge"
-         }, ns), null !== cs && (0, zs.jsx)(Gw.d, {
- ... (15 more removed lines; see GitHub link above)
+     function Lr(rr, Wr, or, mr, xr) {
+       const Vr = rr => rr.map((rr => rr.getBoundingClientRect())),
+         Zr = Rr({
+           ...or,
+           obstacles: Vr(or.obstacles.filter((rr => !rr.matches(Kr))))
+         }),
+         dr = Wr.ownerDocument.defaultView,
+         gr = `${null===dr||void 0===dr?void 0:dr.innerWidth}x${null===dr||void 0===dr?void 0:dr.innerHeight}:${mr}:${Math.round(or.rowTop)}`,
+         Xr = rr.get(Wr),
+         nr = (null === Xr || void 0 === Xr ? void 0 : Xr.at) === gr ? (Sr = Xr.rise, Er = Zr, null === Sr ? Er : null === Er ? Sr : Math.max(Sr, Er)) : Zr;
+       var Sr, Er;
+       const Br = Rr({
+         ...or,
+         besideBottom: null === nr ? or.besideBottom : or.rowTop - nr,
+         obstacles: Vr(or.obstacles)
+       });
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L596-L618` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L297-L299) · [Before (L596-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L596-L618)

```diff
-     function nw(ss) {
-       let {
-         myTeam: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Cs.B)();
-       return (0, zs.jsxs)("div", {
-         className: "BedwarsBedLostBanner",
-         children: [(0, zs.jsxs)("div", {
-           className: "BedwarsBedLostTitle FullyFancyText",
-           children: [(0, zs.jsx)("span", {
-             className: "BedwarsBedLostItem",
-             children: (0, zs.jsx)(rs.e, {
-               itemName: (0, Fs.k)(ws),
-               amount: 0
- ... (7 more removed lines; see GitHub link above)
+     function lr(rr, Wr, or, mr) {
+       var xr;
+       return (null === Wr || void 0 === Wr ? void 0 : Wr.shift) !== or.shift && rr.style.setProperty(mr.shift, `${or.shift}px`), (null === Wr || void 0 === Wr ? void 0 : Wr.rise) !== or.rise && Qr(rr, mr.riseClass, mr.rise, or.rise), (null !== (xr = null === Wr || void 0 === Wr ? … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L621-L663` → after: `L302-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L302-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L302-L385) · [Before (L621-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L621-L663)

```diff
-     function Ew(ss) {
-       let {
-         hud: ws,
-         wire: Gs,
-         moments: ns
-       } = ss;
-       const [cs, Es] = (0, us.useState)(null), [Ks, bs] = (0, us.useState)(null), {
-         top: os
-       } = (0, sw.q)(Ks, cs);
-       (0, ww.e)(Ks, os);
-       const [, , , Zs, , Us, Ps, xs] = Gs, qs = "scheduled" === xs[0] && (0 === Ps.length || ws.shrinkAt < ws.scheduleAt[0]);
-       return (0, zs.jsxs)("div", {
-         ref: Es,
-         className: "BedwarsTopHud",
-         style: null === os ? void 0 : {
-           top: os
- ... (27 more removed lines; see GitHub link above)
+     function Qr(rr, Wr, or, mr) {
+       rr.classList.toggle(Wr, null !== mr), null === mr ? rr.style.removeProperty(or) : rr.style.setProperty(or, `${mr}px`)
+     }
+   },
+   11460: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Xr,
+       i: () => nr
+     });
+     var mr = or(11469),
+       xr = or(4074),
+       Vr = or(11483);
+     const Zr = new WeakMap,
+       dr = new WeakMap,
+       Rr = new WeakMap,
+       gr = 1.9,
+ ... (68 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L666-L683` → after: `L388-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L388-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L388-L434) · [Before (L666-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L666-L683)

```diff
- 
-     function Jw(ss) {
-       let {
-         team: ws,
-         mine: Gs,
-         flashing: us
-       } = ss;
-       const {
-         t: ns
-       } = (0, Cs.B)(), {
-         isTouchScreen: cs
-       } = (0, xs.t)(["isTouchScreen"]), [Es, Ks, bs, Zs, Us] = ws, Ps = "gone" !== Ks;
-       return (0, zs.jsxs)("div", {
-         className: os()("BedwarsTeamChip", {
-           Mine: Gs,
-           Out: Us,
- ... (2 more removed lines; see GitHub link above)
+   },
+   11491: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Cr,
+       f: () => kr
+     });
+     var mr = or(68),
+       xr = or(25),
+       Vr = or(11442),
+       Zr = or(4074),
+       dr = or(11474),
+       Rr = or(5728),
+       gr = or(1259),
+       Xr = or(11469),
+       nr = or(11483),
+       Sr = or(11460);
+ ... (31 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L685-L711` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L436-L437) · [Before (L685-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L685-L711)

```diff
-         style: (0, Fs.r)(Es),
-         children: [Us && (0, zs.jsx)(Qs.e, {
-           name: "xmark",
-           className: "BedwarsTeamChipX"
-         }), !Us && Ps && (0, zs.jsx)("span", {
-           className: "BedwarsTeamChipBed",
-           children: (0, zs.jsx)(rs.e, {
-             itemName: (0, Fs.k)(Es),
-             amount: 0
-           })
-         }), !Us && !Ps && (0, zs.jsx)("span", {
-           className: "BedwarsTeamChipCount",
-           children: bs
-         }), !Us && Zs > 1 && (0, zs.jsx)("span", {
-           className: "BedwarsTeamChipPips",
-           children: Array.from({
- ... (11 more removed lines; see GitHub link above)
+         Ur = null === Sr ? "" : `${Sr}px`;
+       Vr.style.getPropertyValue("--selected-name-room") !== Ur && (0, Xr.L)(Vr, "NameOverSlots", "--selected-name-room", Sr)
```

#### 30. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L715-L725` → after: `L442-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L442-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L442-L453) · [Before (L715-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L715-L725)

```diff
-       let {
-         phase: ws,
-         endsAt: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Cs.B)(), ns = (0, Ds.k)(Gs), cs = (0, Fs.E)(ws);
-       return (0, zs.jsxs)("div", {
-         className: os()("BedwarsPhaseChip SmallTextBold", {
-           Red: "bedsGone" === ws,
-           Pulse: ns <= 10
+       var Wr, or, mr, xr;
+       let Vr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wr => (0, Xr.C)({
+         ...rr,
+         ...Wr
+       });
+       if (rr.shopMoved) return {
+         overSlots: !0,
+         shift: (0, Xr.M)({
+           start: rr.slotsLeft,
+           end: rr.slotsRight,
+           width: rr.width,
+           zoneRight: rr.zoneRight
```

#### 31. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L727-L741` → after: `L455-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L455-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L455-L495) · [Before (L727-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L727-L741)

```diff
-         children: [null !== cs && (0, zs.jsx)("span", {
-           className: "BedwarsPhaseItem",
-           children: (0, zs.jsx)(rs.e, {
-             itemName: cs,
-             amount: 0
-           })
-         }), null === cs && (0, zs.jsx)(Qs.e, {
-           name: "shield-halved",
-           className: "BedwarsPhaseIcon"
-         }), (0, zs.jsx)("span", {
-           children: (0, Fs.l)(us, ws)
-         }), (0, zs.jsx)("b", {
-           children: (0, Ds.d)(ns)
-         })]
-       })
+         rise: null
+       };
+       const Zr = null !== (Wr = rr.endLift) && void 0 !== Wr ? Wr : 0,
+         dr = Math.min(null !== (or = rr.roomWidth) && void 0 !== or ? or : rr.width, rr.width),
+         Rr = Math.min(null !== (mr = rr.roomHeight) && void 0 !== mr ? mr : rr.height, rr.height),
+         gr = Zr > 0 || dr !== rr.width || Rr !== rr.height,
+         nr = {
+           left: rr.endRight - dr,
+           right: rr.endRight,
+           height: Rr,
+           besideBottom: rr.endBottom,
+           judge: gr
+         },
+         Sr = function(rr, Wr, or, mr) {
+           const xr = Xr.c;
+           return Lr(rr, Wr, or, mr, rr.touchKeys, xr, (rr => ({
+ ... (25 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L744-L763` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L498-L499) · [Before (L744-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L744-L763)

```diff
-     function jw(ss) {
-       let {
-         endsAt: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Cs.B)(), us = (0, Ds.k)(ws);
-       return (0, zs.jsxs)("div", {
-         className: os()("BedwarsPhaseChip Red SmallTextBold", {
-           Pulse: 0 !== ws && us <= 10
-         }),
-         children: [(0, zs.jsx)(Qs.e, {
-           name: "triangle-exclamation",
-           className: "BedwarsPhaseIcon"
-         }), (0, zs.jsx)("span", {
-           children: Gs(0 === ws ? `${Fs.g}arenaCollapsing` : `${Fs.g}arenaCollapse`)
- ... (4 more removed lines; see GitHub link above)
+     function pr(rr, Wr) {
+       return null === Wr ? null : Math.min(Wr, Math.max(0, Math.floor(rr.rowTop - rr.height)))
```

#### 33. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L766-L796` → after: `L502-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L502-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L502-L510) · [Before (L766-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L766-L796)

```diff
-     function bw(ss) {
-       let {
-         toast: ws
-       } = ss;
-       const {
-         accent: Gs,
-         iconItem: us,
-         icon: ns = "arrow-up",
-         title: cs,
-         sub: Es
-       } = ws, Ks = "team" in Gs ? Gs.team : null;
-       return (0, zs.jsxs)("div", {
-         className: os()("BedwarsToast SmallTextBold", "tone" in Gs ? Gs.tone : "Team"),
-         style: null === Ks ? void 0 : (0, Fs.r)(Ks),
-         children: [null !== us && (0, zs.jsx)("span", {
-           className: "BedwarsToastItem",
- ... (15 more removed lines; see GitHub link above)
+     function Kr(rr, Wr, or, mr) {
+       var xr;
+       const Vr = Wr.right - Math.max(rr.width, lr);
+       return Lr(rr, Wr, or, mr, null !== (xr = rr.keyFaces) && void 0 !== xr ? xr : [], Xr.g, (or => ({
+         left: Vr,
+         top: or - Math.max(rr.height, lr),
+         right: Wr.right,
+         bottom: or
+       })))
```

#### 34. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L804-L811` → after: `L513-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L513-L522) · [Before (L804-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L804-L811)

```diff
-     function qw() {
-       const ss = (0, ow.i)("currencyAmounts");
-       return ss ? (0, zs.jsx)(Zw.h, {
-         placement: "statBars",
-         children: (0, zs.jsx)(kw, {
-           currencies: ss
-         })
-       }) : null
+     function Lr(rr, Wr, or, mr, xr, Vr, Zr) {
+       return (0, Xr.G)(or, xr, (or => Zr(null === or ? Wr.besideBottom : rr.rowTop - or)), (or => {
+         var xr;
+         const Zr = or - Vr;
+         return null !== (xr = mr({
+           ...Wr,
+           besideBottom: Zr,
+           judge: !0
+         })) && void 0 !== xr ? xr : Math.ceil(rr.rowTop - Zr)
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L816-L859` → after: `L531-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L531-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L531-L556) · [Before (L816-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L816-L859)

```diff
-         currencies: ws
-       } = ss;
-       const [Gs, ns] = (0, us.useState)(null), [cs, Es] = (0, us.useState)(null), Ks = function(ss, ws) {
-         const [Gs, ns] = (0, us.useState)(!1);
-         return (0, us.useLayoutEffect)((() => {
-           const Gs = null === ss || void 0 === ss ? void 0 : ss.closest(".BottomScreenStatBarList");
-           if (!ss || !ws || !Gs) return;
-           const us = () => {
-             const us = Gs.getBoundingClientRect(),
-               cs = Gs.querySelector(".BottomScreenStatBarWrapper"),
-               Es = us.left + ws.getBoundingClientRect().width,
-               Ks = cs ? cs.getBoundingClientRect().left - 8 : us.right;
-             ns(Ks - Es < ss.scrollWidth)
-           };
-           us();
-           const cs = new ResizeObserver(us);
- ... (28 more removed lines; see GitHub link above)
+         inGame: Wr = !0
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       Ar(rr) && Ar(rr), (0, Sr.i)(rr), (0, zr.e)(rr), Wr && (0, nr.m)(rr), (0, Xr.x)(rr), Ur(rr)
+     }
+ 
+     function Ar(rr) {
+       var Wr, or, mr;
+       const xr = rr.documentElement.classList,
+         Vr = (0, nr.n)(rr.documentElement, "shop");
+       if (!(0, Xr.w)(xr) || Vr && (null === (Wr = rr.defaultView) || void 0 === Wr || null === (or = Wr.matchMedia) || void 0 === or || !or.call(Wr, gr.d).matches)) return !1;
+       const Zr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         dr = null === Zr || void 0 === Zr ? void 0 : Zr.parentElement,
+         Rr = null === Zr || void 0 === Zr ? void 0 : Zr.closest(".BottomMiddleElements"),
+         Sr = null === Rr || void 0 === Rr ? void 0 : Rr.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
+       if (!Zr || !dr || !Rr || !Sr || Rr.classList.contains("TouchInventoryOpen")) return !1;
+       const Er = Zr.getBoundingClientRect(),
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L861-L923` → after: `L558-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L558-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L558-L600) · [Before (L861-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L861-L923)

```diff
-           ws && (window.clearTimeout(Us.current), Us.current = window.setTimeout((() => {
-             const ss = performance.now(),
-               ws = Fs.d.flatMap((ws => {
-                 var Gs;
-                 const us = null !== (Gs = os.current[ws]) && void 0 !== Gs ? Gs : 0;
-                 return us > 0 ? [{
-                   id: xw++,
-                   currency: ws,
-                   amount: us,
-                   until: ss + 1200
-                 }] : []
-               }));
-             os.current = {}, Ks((Gs => [...Gs.filter((ws => {
-               let {
-                 until: Gs
-               } = ws;
- ... (47 more removed lines; see GitHub link above)
+         }(dr);
+       if (0 === Er.width || null === Br) return !1;
+       const Nr = Sr.getBoundingClientRect(),
+         Ur = dr.getBoundingClientRect().top,
+         zr = Fr.get(Rr),
+         pr = (0, Xr.z)(Rr),
+         Kr = Dr({
+           slotsLeft: Nr.left,
+           slotsRight: Nr.right,
+           width: Er.width,
+           height: Er.height,
+           roomWidth: Zr.offsetWidth || Er.width,
+           roomHeight: Zr.offsetHeight || Er.height,
+           zoneRight: (0, Xr.t)(rr),
+           rowTop: Ur,
+           obstacles: [],
+ ... (27 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L925-L931` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L602) · [Before (L925-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L925-L931)

```diff
-     var Qw = Gs(40704),
-       Mw = Gs(43377);
-     const lw = {
-       shown: null,
-       waiting: []
-     };
-     let Cw = 1;
+     const wr = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";
```

#### 38. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L934-L961` → after: `L605-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L605-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L605-L612) · [Before (L934-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L934-L961)

```diff
-       var ws, Gs;
-       const {
-         t: ns
-       } = (0, Cs.B)(), cs = (0, gs.p)(), Es = (0, gs.j)(), [Ks, bs] = (0, us.useState)(lw), os = (0, us.useRef)(0), [, Zs] = (0, us.useReducer)((ss => ss + 1), 0), [Us, Ps] = (0, us.useState)(new Map), [xs, qs] = (0, us.useState)(null), [Qs, Ms] = (0, us.useState)(null), ls = (0, … [truncated]
-       ls.current ??= gw(ss.get("hud"));
-       const ms = ss => {
-         const ws = performance.now();
-         bs((Gs => function(ss, ws) {
-           return {
-             ...ss,
-             waiting: [...ss.waiting, ws].slice(-4)
-           }
-         }(Gs, {
-           ...ss,
-           id: Cw++,
-           at: ws
- ... (12 more removed lines; see GitHub link above)
+       return Array.from(rr.querySelectorAll(wr)).flatMap((rr => {
+         const Wr = rr.getBoundingClientRect();
+         return Wr.width > 0 && Wr.height > 0 ? [(0, Vr.g)(Wr)] : []
+       }))
+     }
+ 
+     function kr(rr, Wr, or) {
+       (0, mr.useLayoutEffect)((() => {
```

#### 39. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L963-L985` → after: `L614-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L614-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L614-L632) · [Before (L963-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L963-L985)

```diff
-         if (!ws) return void(Ds.current ??= performance.now());
-         const us = ss.get("death"),
-           Es = Ds.current;
-         if (Ds.current = null, null === Es || !us || !(0, Mw.d)(us.at, Es)) return;
-         const [, Ks, Zs, Us, Ps, xs, , , qs] = us.wire;
-         if (qs || "match" !== (null === (Gs = ss.get("hud").wire) || void 0 === Gs ? void 0 : Gs[0])) return;
-         const ks = "player" === Ks && "" !== Zs,
-           Qs = {
-             id: Cw++,
-             at: performance.now(),
-             accent: ks ? {
-               team: Ps
-             } : {
-               tone: "Red"
-             },
-             iconItem: ks && "" !== xs ? xs : null,
- ... (7 more removed lines; see GitHub link above)
+         const mr = null === (Wr = rr.current) || void 0 === Wr ? void 0 : Wr.closest(".BottomMiddleElements");
+         if (!mr || or) return;
+         const Vr = new ResizeObserver((() => {
+           Br(!1)
+         }));
+         let dr = "";
+         const gr = new MutationObserver((rr => {
+             const Wr = (0, zr.h)(rr[0].target);
+             Wr !== dr && (dr = Wr, Br(!1))
+           })),
+           nr = () => {
+             Vr.disconnect(), gr.disconnect();
+             const rr = document.querySelector(".JoystickZone"),
+               Wr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".Joystick");
+             Wr && (dr = (0, zr.h)(Wr), gr.observe(Wr, {
+               attributes: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L987-L1004` → after: `L634-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L634-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L634-L639) · [Before (L987-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L987-L1004)

```diff
-         os.current = 0, bs((ss => function(ss, ws) {
-           return {
-             shown: {
-               toast: ws,
-               until: ws.at + 3e3
-             },
-             waiting: ss.waiting
-           }
-         }(ss, Qs)))
-       })), (0, ds.i)(vs("bedDestroyed"), (ss => {
-         if (!ss) return;
-         const [, ws, Gs, , us, , Es] = ss.wire;
-         Es ? qs({
-           until: performance.now() + 2500,
-           value: ss.seq
-         }) : (rs(ws), "phase" !== Gs && ms({
- ... (2 more removed lines; see GitHub link above)
+         let Sr = null,
+           Er = !1;
+         const Br = rr => {
+             Er ||= rr, Sr ??= requestAnimationFrame((() => {
+               Sr = null, Er && (Er = !1, nr()), Cr(document)
+             }))
```

#### 41. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1006-L1021` → after: `L641-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L641-L653) · [Before (L1006-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1006-L1021)

```diff
-           iconItem: (0, Fs.k)(ws),
-           title: ns(`${Fs.g}bedDestroyed`, {
-             team: (0, Fs.n)(ns, ws)
-           }),
-           sub: "" === us ? "" : ns(`${Fs.g}byPlayer`, {
-             name: cs(us)
-           })
-         }))
-       })), (0, ds.i)(vs("teamEliminated"), (ws => {
-         var Gs;
-         const us = null === (Gs = ss.get("hud").wire) || void 0 === Gs ? void 0 : Gs[3];
-         if (!ws || ws.wire[1] === us) return;
-         const cs = ws.wire[1];
-         rs(cs), ms({
-           accent: {
-             team: cs
+           Nr = new MutationObserver((() => {
+             Br(!0)
+           }));
+         Nr.observe(mr, {
+           childList: !0
+         });
+         for (const rr of (0, Xr.B)(mr)) Nr.observe(rr, {
+           childList: !0,
+           subtree: !0
+         });
+         Cr(document), nr();
+         const Ur = () => {
+             Br(!0)
```

#### 42. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1023-L1096` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L655-L657) · [Before (L1023-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1023-L1096)

```diff
-           iconItem: (0, Fs.k)(cs),
-           title: ns(`${Fs.g}teamEliminated`, {
-             team: (0, Fs.n)(ns, cs)
-           }),
-           sub: ""
-         })
-       })), (0, ds.i)(vs("finalKills"), (ss => {
-         const ws = ss.at(-1);
-         ws && ws.wire[1] === Es && Ms({
-           until: performance.now() + 1800,
-           value: {
-             id: ws.seq,
-             victimName: cs(ws.wire[5])
-           }
-         })
-       })), (0, ds.i)(vs("upgrade"), (ss => {
- ... (58 more removed lines; see GitHub link above)
+           Dr = [(0, xr.m)(Zr.c, Ur), (0, xr.m)(Rr.d, Ur)],
+           pr = new MutationObserver((() => {
+             Br(!1)
```

#### 43. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1098-L1119` → after: `L659-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L659-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L659-L667) · [Before (L1098-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1098-L1119)

```diff
-           if (0 === Es.length) return null === us && 0 === ns.length ? ss : lw;
-           const [Ks, ...bs] = Es;
-           return {
-             shown: {
-               toast: Ks,
-               until: ws + (bs.length > 0 ? 2e3 : 3e3)
-             },
-             waiting: bs
-           }
-         }(ws, ss, os.current)))
-       }), [Ks, Bs, zs]);
-       const Hs = new Map([...Us].filter((ss => {
-           let [, ws] = ss;
-           return ws > ys
-         }))),
-         Ts = [Bs ? Is.until : 0, ...Hs.values(), null !== (ws = null === xs || void 0 === xs ? void 0 : xs.until) && void 0 !== ws ? ws : 0, null !== (Gs = null === Qs || void 0 === Qs ? void 0 : Qs.until) && void 0 !== Gs ? Gs : 0, zs && Ks.waiting.length > 0 ? os.current : 0].f … [truncated]
- ... (6 more removed lines; see GitHub link above)
+         return rr.current && pr.observe(rr.current, {
+           attributes: !0,
+           attributeFilter: ["data-pressing"],
+           subtree: !0
+         }), () => {
+           pr.disconnect(), null !== Sr && cancelAnimationFrame(Sr), Vr.disconnect(), gr.disconnect(), Nr.disconnect();
+           for (const rr of Dr) rr()
+         }
+       }), [rr, Wr, or])
```

#### 44. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1122` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L682) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1122)

```diff
-     function gw(ss) {
+     function gr(rr, Wr, or, Vr) {
```

#### 45. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1124-L1127` → after: `L684-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L684-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L684-L726) · [Before (L1124-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1124-L1127)

```diff
-       return new Map((null !== (ws = null === (Gs = ss.wire) || void 0 === Gs ? void 0 : Gs[6]) && void 0 !== ws ? ws : []).map(((ws, Gs) => {
-         let [us] = ws;
-         return [us, ss.scheduleAt[Gs]]
-       })))
+       let Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xr.c;
+       if (!Wr) return {
+         x: 0,
+         y: 0
+       };
+       const gr = {
+         left: Wr.left - Rr,
+         top: Wr.top - Rr,
+         right: Wr.right + Rr,
+         bottom: Wr.bottom + Rr
+       };
+       if (!(0, mr.l)(rr, gr, 0)) return {
+         x: 0,
+         y: 0
+       };
+       const Xr = [{
+ ... (27 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1130-L1183` → after: `L729-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L729-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L729-L752) · [Before (L1130-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1130-L1183)

```diff
-     function rw(ss) {
-       let {
-         store: ws
-       } = ss;
-       const Gs = (0, ys.c)(ws, "hud"),
-         ns = (0, gs.n)(),
-         cs = mw(ws),
-         {
-           t: Es
-         } = (0, Cs.B)();
-       ! function(ss, ws) {
-         (0, us.useEffect)((() => (0, is.p)({
-           mark: (Gs, us) => function(ss, ws, Gs, us) {
-             const ns = null === ws.victim.id ? (0, Fs.H)(ws.withItem) : null;
-             if (null !== ns) return {
-               tag: null,
- ... (38 more removed lines; see GitHub link above)
+     function Xr(rr, Wr, or, Vr) {
+       let Zr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xr.c;
+       if (!Wr || !(0, mr.l)(rr, {
+           left: Wr.left - Zr,
+           top: Wr.top - Zr,
+           right: Wr.right + Zr,
+           bottom: Wr.bottom + Zr
+         }, 0)) return {
+         x: 0,
+         y: 0
+       };
+       const dr = (0, xr.G)(Math.floor(Wr.top - Zr - rr.bottom), Vr, (Wr => ({
+         left: rr.left,
+         top: rr.top + Wr,
+         right: rr.right,
+         bottom: rr.bottom + Wr
+ ... (8 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1185-L1187` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L754-L755) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1185-L1187)

```diff
-     var Dw = Gs(43386),
-       yw = Gs(37522),
-       Fw = Gs(43393);
+     const nr = new WeakMap,
+       Sr = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];
```

#### 48. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1189` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L757) · [Before (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1189)

```diff
-     function zw(ss) {
+     function Er(rr, Wr) {
```

#### 49. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1191-L1255` → after: `L759-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L759-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L759-L767) · [Before (L1191-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1191-L1255)

```diff
-       let {
-         store: Gs,
-         state: us
-       } = ss;
-       const {
-         t: ns
-       } = (0, Cs.B)(), cs = (0, gs.p)(), Es = (0, Mw.e)((0, ys.c)(Gs, "death"), us.alive), Ks = (0, ys.c)(Gs, "hud").wire, bs = Hs(Gs);
-       (0, yw.g)(us.showing);
-       const [, Zs = "other", Us = "", Ps = "", xs = "", qs = "", ks = []] = null !== Es && void 0 !== Es ? Es : [], Qs = "player" === Zs && "" !== Us, Ms = null === Ks || void 0 === Ks || null === (ws = Ks[5].find((ss => {
-         let [ws] = ss;
-         return ws === Ks[3]
-       }))) || void 0 === ws ? void 0 : ws[1], ls = Qs && (0, zs.jsxs)(zs.Fragment, {
-         children: [qs && (0, zs.jsxs)(zs.Fragment, {
-           children: [(0, zs.jsx)("span", {
-             className: "BedwarsDeathItem",
-             children: (0, zs.jsx)(rs.e, {
- ... (49 more removed lines; see GitHub link above)
+       const mr = `${Wr.x},${Wr.y}`;
+       if ((null !== (or = nr.get(rr)) && void 0 !== or ? or : "0,0") !== mr) {
+         nr.set(rr, mr);
+         for (const [or, xr] of [
+             [Sr[0], 0 === Wr.x ? "" : `${Wr.x}px`],
+             [Sr[1], 0 === Wr.y ? "" : `${Wr.y}px`],
+             [Sr[2], "0,0" === mr ? "" : "1"]
+           ]) "" === xr ? rr.style.removeProperty(or) : rr.style.setProperty(or, xr)
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1263-L1276` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L773-L776) · [Before (L1263-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1263-L1276)

```diff
-         t: ns
-       } = (0, Cs.B)();
-       return (0, zs.jsxs)("span", {
-         className: "BedwarsDeathChip SmallTextBold",
-         children: ["" !== us && (0, zs.jsx)("span", {
-           className: "BedwarsDeathItem",
-           children: (0, zs.jsx)(rs.e, {
-             itemName: `${us} ${ws}`,
-             amount: 0
-           })
-         }), ns(`${Os}tool_${ws}`), ": ", (0, zs.jsx)("s", {
-           children: Gs
-         }), "" !== us && ` \u2192 ${us}`]
-       })
+         classList: Wr,
+         style: or
+       } = rr, mr = Wr.contains("Resting") || Wr.contains("AutorunHome");
+       return [Wr.contains("Resting"), mr, or.display, or.width, mr ? or.transform : "" !== or.transform].join("|")
```

#### 51. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1281-L1290` → after: `L781-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L781-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L781-L852) · [Before (L1281-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1281-L1290)

```diff
-       let {
-         store: Gs,
-         actions: us,
-         showing: ns
-       } = ss;
-       const {
-         t: cs
-       } = (0, Cs.B)(), Es = (0, ys.c)(Gs, "hud").wire, Ks = (0, ys.c)(Gs, "eliminations"), bs = (0, ys.c)(Gs, "leaderboard"), os = Hs(Gs), Zs = (0, gs.j)(), Us = null !== Es && (null !== os || "match" === Es[0] && Es[4]) && "" !== Es[3];
-       if ((0, yw.g)(ns && Us), !Es || !Us) return (0, zs.jsx)(zs.Fragment, {
-         children: us
+       const or = rr.documentElement.classList,
+         mr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         nr = null === mr || void 0 === mr ? void 0 : mr.closest(".BottomMiddleElements"),
+         Sr = null !== nr && void 0 !== nr ? nr : rr.querySelector(".BottomMiddleElements"),
+         Nr = rr.defaultView,
+         Ur = (0, Vr.n)(rr.documentElement, "shop"),
+         zr = (0, xr.w)(or) && !Ur;
+       if (!mr || !nr || !Nr || !or.contains("TouchHotbar") || Ur || !zr && (!or.contains("TouchHotbarKeysAbove") || !0 !== (null === (Wr = Nr.matchMedia) || void 0 === Wr ? void 0 : Wr.call(Nr, Zr.e).matches)) || "hidden" === getComputedStyle(mr).visibility) return void(Sr && Er( … [truncated]
+         x: 0,
+         y: 0
+       }));
+       if (mr.closest(".InventoryOpen") || rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
+       const Dr = function(rr, Wr) {
+         const or = rr.querySelector(".JoystickZone .Joystick"),
+           mr = null === or || void 0 === or ? void 0 : or.closest(".JoystickZone");
+         if (!or || !mr) return null;
+ ... (56 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1292-L1336` → after: `L854-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L854-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L854-L885) · [Before (L1292-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1292-L1336)

```diff
-       const Ps = Es[3],
-         xs = null === (ws = Ks.find((ss => ss.wire[1] === Ps))) || void 0 === ws ? void 0 : ws.wire,
-         qs = bs.find((ss => ss[0] === Zs));
-       return (0, zs.jsxs)("div", {
-         className: "BedwarsEliminated",
-         children: [(0, zs.jsxs)("div", {
-           className: "BedwarsEliminatedCard",
-           children: [os && (0, zs.jsx)(Ts, {
-             result: os
-           }), !os && (0, zs.jsxs)(zs.Fragment, {
-             children: [(0, zs.jsxs)("div", {
-               className: "BedwarsEliminatedTitle FullyFancyText",
-               children: [(0, zs.jsx)(Qs.e, {
-                 name: "skull"
-               }), cs(`${Os}eliminated`)]
-             }), (0, zs.jsxs)("div", {
- ... (29 more removed lines; see GitHub link above)
+       const pr = (0, Vr.e)(mr);
+       if (0 === pr.width) return;
+       const Kr = {
+           left: Math.min(pr.left, pr.right - Rr),
+           top: Math.min(pr.top, pr.bottom - Rr),
+           right: pr.right,
+           bottom: pr.bottom
+         },
+         Lr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
+         lr = Lr && "hidden" !== getComputedStyle(Lr).visibility ? (0, Vr.e)(Lr) : null,
+         Qr = lr && lr.width > 0 && lr.height > 0 ? [{
+           left: lr.left,
+           top: Math.min(lr.top, lr.bottom - Rr),
+           right: Math.max(lr.right, lr.left + Rr),
+           bottom: lr.bottom
+         }] : [],
+ ... (16 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1338-L1344` → after: `L887-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L887-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L887-L900) · [Before (L1338-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1338-L1344)

```diff
-     var ew = Gs(2649),
-       Bw = Gs(37462),
-       Hw = Gs(5987),
-       Tw = Gs(40639),
-       hw = Gs(37308),
-       Sw = Gs(6336),
-       tw = Gs(43400);
+   },
+   11474: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Sr,
+       g: () => nr,
+       i: () => Nr
+     });
+     var mr = or(68),
+       xr = or(25),
+       Vr = or(11442),
+       Zr = or(4074),
+       dr = or(11457),
+       Rr = or(11448),
+       gr = or(5728);
```

#### 54. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1347-L1373` → after: `L903-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L903-L904) · [Before (L1347-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1347-L1373)

```diff
-       var ws;
-       let {
-         store: Gs
-       } = ss;
-       const ns = (0, ys.c)(Gs, "roundEnd"),
-         [cs, , , Es = ""] = null !== (ws = (0, ys.c)(Gs, "hud").wire) && void 0 !== ws ? ws : [],
-         Ks = (0, ks.f)("localPlayerAlive"),
-         bs = (0, Ds.k)(ns.lobbyAt),
-         os = (0, gs.n)(),
-         [Zs, Us] = (0, us.useState)(0),
-         {
-           isUiHidden: Ps
-         } = (0, xs.t)(["isUiHidden"]),
-         qs = !1 === (0, Hw.i)(),
-         Qs = "roundEnd" === ns.wire[0] && "ended" === cs && Ks && bs > 0 && !os && Zs !== ns.lobbyAt && !Ps && qs;
-       return (0, yw.p)(Qs), (0, zs.jsx)(hw.e, {
- ... (11 more removed lines; see GitHub link above)
+       const Wr = rr.getBoundingClientRect();
+       return Wr.width > 0 && Wr.height > 0 ? (0, Vr.g)(Wr) : null
```

#### 55. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1377-L1461` → after: `L908-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L908-L911) · [Before (L1377-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1377-L1461)

```diff
-       let {
-         wire: ws,
-         myTeam: Gs,
-         secondsLeft: ns,
-         close: cs
-       } = ss;
-       const {
-         t: Es
-       } = (0, Cs.B)(), Ks = (0, Tw.e)(), bs = (0, Bw.m)(), [Zs] = (0, us.useState)((() => performance.now())), Us = (0, yw.n)(Zs), [, Ps, , xs, qs, ks, Ms, ms, rs, Ds] = ws;
-       return (0, zs.jsx)(Sw.b, {
-         close: cs,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         className: "BedwarsResultsScreen MatchResultsScreen",
-         children: (0, zs.jsxs)("section", {
-           className: os()("BedwarsResults", "win" === Ps ? "Won" : "Lost"),
- ... (69 more removed lines; see GitHub link above)
+       if (rr.classList.contains("TouchInventoryKey") && rr.classList.contains("Hidden")) return null;
+       const Wr = rr.ownerDocument.documentElement.classList,
+         or = rr.classList.contains("ShopKey") ? "HudHide-shop" : rr.classList.contains("BagKey") ? "HudHide-bag" : null;
+       return null !== or && (Wr.contains(or) || Wr.contains("HudHide-inventory")) ? null : Xr(rr)
```

#### 56. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1465-L1467` → after: `L915-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L915-L917) · [Before (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1465-L1467)

```diff
-       let {
-         mvp: [ws, Gs, us, , , ns, cs]
-       } = ss;
+       const Wr = Xr(rr),
+         or = rr.firstElementChild;
+       if (null === Wr) return null;
```

#### 57. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1469-L1497` → after: `L919-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L919-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L919-L927) · [Before (L1469-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1469-L1497)

```diff
-         t: Es
-       } = (0, Cs.B)(), Ks = (0, gs.p)();
-       return (0, zs.jsxs)("div", {
-         className: "BedwarsResultsMvp",
-         style: (0, Fs.r)(us),
-         children: [(0, zs.jsx)("span", {
-           className: "BedwarsResultsCrown",
-           children: (0, zs.jsx)(Qs.e, {
-             name: "crown"
-           })
-         }), (0, zs.jsx)("div", {
-           className: "BedwarsResultsMvpHead",
-           children: (0, zs.jsx)(gs.c, {
-             playerId: ws
-           })
-         }), (0, zs.jsx)("div", {
- ... (13 more removed lines; see GitHub link above)
+         x: mr,
+         y: xr
+       } = (0, Vr.c)(Wr), Zr = or.offsetWidth / 2, dr = or.offsetHeight / 2;
+       return {
+         left: mr - Zr,
+         top: xr - dr,
+         right: mr + Zr,
+         bottom: xr + dr
+       }
```

#### 58. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1500-L1522` → after: `L931-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L931-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L931-L987) · [Before (L1500-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1500-L1522)

```diff
-     function Lw(ss) {
-       let {
-         entry: [ws, Gs],
-         mine: us
-       } = ss;
-       const {
-         t: ns
-       } = (0, Cs.B)();
-       return (0, zs.jsxs)("li", {
-         className: os()("BedwarsResultsPlace SmallTextBold", {
-           Mine: us
-         }),
-         style: (0, Fs.r)(ws),
-         children: [(0, zs.jsxs)("span", {
-           className: "BedwarsResultsPlaceNumber",
-           children: ["#", Gs]
- ... (7 more removed lines; see GitHub link above)
+     function Br(rr, Wr) {
+       const or = Wr.map((Wr => {
+         const or = rr.ownerDocument.createElement("div");
+         return or.className = `TouchSlotProbe TouchSlot${Wr}`, {
+           slot: Wr,
+           probe: or
+         }
+       }));
+       rr.append(...or.map((rr => {
+         let {
+           probe: Wr
+         } = rr;
+         return Wr
+       })));
+       try {
+         const mr = or.map((rr => {
+ ... (41 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1525-L1542` → after: `L990-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L990-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L990-L1007) · [Before (L1525-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1525-L1542)

```diff
-     function pw(ss) {
-       var ws, Gs;
-       let {
-         store: ns
-       } = ss;
-       const Es = "lobby" !== (null !== (ws = null === (Gs = (0, ys.c)(ns, "hud").wire) || void 0 === Gs ? void 0 : Gs[0]) && void 0 !== ws ? ws : "lobby");
-       return (0, Dw.c)(Es), (0, us.useEffect)((() => {
-         const ss = (0, cs.V)((ss => (0, zs.jsx)(zw, {
-             store: ns,
-             state: ss
-           })), {
-             closesOnRespawn: !0
-           }),
-           ws = (0, cs.K)(((ss, ws) => (0, zs.jsx)(Iw, {
-             store: ns,
-             actions: ss,
- ... (2 more removed lines; see GitHub link above)
+     function Nr(rr, Wr) {
+       const [or, Vr] = (0, mr.useState)((() => (0, dr.n)(rr)));
+       return (0, mr.useLayoutEffect)((() => {
+         var or;
+         const mr = Wr.current;
+         if (!mr) return;
+         const Rr = (0, dr.n)(rr),
+           Xr = () => {
+             const rr = Br(mr, Rr);
+             Vr((Wr => {
+               const or = null !== rr && void 0 !== rr ? rr : Wr.length === Rr.length ? Wr : Rr;
+               return or.join() === Wr.join() ? Wr : or
+             }))
+           };
+         Xr(), window.addEventListener("resize", Xr);
+         const nr = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Xr);
+ ... (2 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1544` → after: `L1009-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1009-L1010) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1544)

```diff
-           ss(), ws()
+           window.removeEventListener("resize", Xr), null === nr || void 0 === nr || nr.disconnect();
+           for (const rr of Sr) rr()
```

#### 61. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1546-L1560` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1012) · [Before (L1546-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1546-L1560)

```diff
-       }), [ns]), (0, zs.jsx)(Rw, {
-         store: ns
-       })
-     }
- 
-     function vw(ss) {
-       return (0, zs.jsxs)(zs.Fragment, {
-         children: [(0, zs.jsx)(rw, {
-           ...ss
-         }), (0, zs.jsx)(pw, {
-           ...ss
-         }), (0, zs.jsx)(Xs, {
-           ...ss
-         })]
-       })
+       }), [rr, Wr]), or.length === (0, dr.n)(rr).length ? or : (0, dr.n)(rr)
```

#### 62. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1604` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1015) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1604)

```diff
-   37381: (ss, ws, Gs) => {
+   11442: (rr, Wr, or) => {
```

#### 63. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1608-L1611` → after: `L1019-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1019-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1019-L1022) · [Before (L1608-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1608-L1611)

```diff
-       H: () => bs,
-       L: () => Zs,
-       O: () => Ms,
-       d: () => cs,
+       F: () => Br,
+       I: () => Vr,
+       c: () => xr,
+       f: () => dr,
```

#### 64. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1613` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1024) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1613)

```diff
-       k: () => Ks,
+       j: () => Nr,
```

#### 65. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1620-L1622` → after: `L1032-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1032-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1032-L1037) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1620-L1622)

```diff
-     var us = Gs(418);
-     const ns = "bedwarsHud:",
-       cs = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+     const mr = rr => ({
+       left: rr.left,
+       top: rr.top,
+       right: rr.right,
+       bottom: rr.bottom
+     });
```

#### 66. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1625-L1627` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1040-L1042) · [Before (L1625-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1625-L1627)

```diff
-       if ("" !== ss) return {
-         "--team": (0, us._)(ss),
-         "--teamText": (0, us.cb)(ss)
+       return {
+         x: (rr.left + rr.right) / 2,
+         y: (rr.top + rr.bottom) / 2
```

#### 67. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1632` → after: `L1047-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1047-L1052) · [Before (L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1632)

```diff
-       return `${(0,us.X)(ss)} Bed`
+       return 0 === rr.length ? null : rr.reduce(((rr, Wr) => ({
+         left: Math.min(rr.left, Wr.left),
+         top: Math.min(rr.top, Wr.top),
+         right: Math.max(rr.right, Wr.right),
+         bottom: Math.max(rr.bottom, Wr.bottom)
+       })))
```

#### 68. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1635-L1637` → after: `L1055-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1055-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1055-L1063) · [Before (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1635-L1637)

```diff
-     function bs(ss) {
-       const ws = /^_?(\w+) Bed$/.exec(ss);
-       return ws ? (0, us.Q)(ws[1]) : null
+     function Zr(rr, Wr) {
+       const or = Math.max(0, (Wr - (rr.right - rr.left)) / 2),
+         mr = Math.max(0, (Wr - (rr.bottom - rr.top)) / 2);
+       return {
+         left: rr.left - or,
+         top: rr.top - mr,
+         right: rr.right + or,
+         bottom: rr.bottom + mr
+       }
```

#### 69. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1641` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1067) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1641)

```diff
-       return ss(`${ns}team_${ws}`)
+       return Wr.x >= rr.left && Wr.x <= rr.right && Wr.y >= rr.top && Wr.y <= rr.bottom
```

#### 70. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1644-L1651` → after: `L1070-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1070-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1070-L1093) · [Before (L1644-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1644-L1651)

```diff
-     function Zs(ss, ws) {
-       return [...ss.filter((ss => {
-         let [Gs] = ss;
-         return Gs === ws
-       })), ...ss.filter((ss => {
-         let [Gs] = ss;
-         return Gs !== ws
-       }))]
+     function Rr(rr, Wr, or) {
+       let mr = null,
+         Vr = 1 / 0;
+       for (const {
+           id: xr,
+           box: Zr
+         }
+         of Wr) {
+         const Wr = (Zr.right - Zr.left) * (Zr.bottom - Zr.top);
+         dr(Zr, rr) && Wr < Vr && (Vr = Wr, mr = xr)
+       }
+       if (null !== mr) return mr;
+       let Rr = 1 / 0;
+       for (const {
+           id: gr,
+           box: Xr
+ ... (8 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1654-L1655` → after: `L1096-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1096-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1096-L1102) · [Before (L1654-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1654-L1655)

```diff
-     function Us(ss, ws) {
-       return ss(`${ns}phase_${ws}`)
+     function gr(rr, Wr, or) {
+       return {
+         left: or.left,
+         top: or.top,
+         right: rr - or.right,
+         bottom: Wr - or.bottom
+       }
```

#### 72. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1658-L1669` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1105-L1109) · [Before (L1658-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1658-L1669)

```diff
-     function Ps(ss) {
-       switch (ss) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-           return null
+     function Xr(rr, Wr, or, mr) {
+       const xr = (rr, Wr, or) => Math.max(Math.min(Wr, 0), Math.min(Math.max(or, 0), rr));
+       return {
+         x: xr(Wr, mr.left - rr.left, mr.right - rr.right),
+         y: xr(or, mr.top - rr.top, mr.bottom - rr.bottom)
```

#### 73. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1674-L1677` → after: `L1113-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1113-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1113-L1120) · [Before (L1674-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1674-L1677)

```diff
-     function qs(ss, ws, Gs) {
-       return xs.has(ws) ? ss(`${ns}upgrade_${ws}`, {
-         level: (0, us.S)(Gs)
-       }) : ss("alarm" === ws && Gs >= 2 ? `${ns}upgrade_recallAlarm` : `${ns}upgrade_${ws}`)
+     function nr(rr, Wr, or, mr, xr) {
+       const Vr = rr.dx * mr + Wr,
+         Zr = rr.dy * xr + or,
+         dr = rr => Math.max(-1, Math.min(1, rr));
+       return {
+         dx: dr(Vr / mr),
+         dy: dr(Zr / xr)
+       }
```

#### 74. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1680-L1688` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1123-L1124) · [Before (L1680-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1680-L1688)

```diff
-     function ks(ss) {
-       return ss.chest ? null : cs.map((ws => {
-         let Gs = 0;
-         for (const ns of ss.player) {
-           var us;
-           if ((null === ns || void 0 === ns ? void 0 : ns.name) === ws) Gs += null !== (us = ns.amount) && void 0 !== us ? us : 1
-         }
-         return Gs
-       })).join(",")
+     function Sr(rr, Wr, or, mr) {
+       return Wr <= 0 || or <= 0 ? 1 : Math.max(.05, Math.min(1, rr / Wr, mr / or))
```

#### 75. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1691-L1692` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1127-L1128) · [Before (L1691-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1691-L1692)

```diff
-     function Qs(ss) {
-       return ss.split(",").map(Number)
+     function Er(rr, Wr, or) {
+       return Math.min(rr.right, Wr.right) - Math.max(rr.left, Wr.left) > or && Math.min(rr.bottom, Wr.bottom) - Math.max(rr.top, Wr.top) > or
```

#### 76. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1696-L1703` → after: `L1132-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1132-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1132-L1145) · [Before (L1696-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1696-L1703)

```diff
-       const Gs = null === ws ? void 0 : Qs(ws);
-       return Object.fromEntries(cs.map(((ws, us) => {
-         var ns;
-         const cs = ss[ws],
-           Es = null !== (ns = null === cs || void 0 === cs ? void 0 : cs.amount) && void 0 !== ns ? ns : 0,
-           Ks = null === cs || void 0 === cs ? void 0 : cs.inventoryAmount;
-         return [ws, Gs && void 0 !== Ks ? Math.max(0, Es + Gs[us] - Ks) : Es]
-       })))
+       const or = (rr, Wr, or, mr) => Wr - rr > mr - or ? or - rr > Wr - mr ? mr - Wr : or - rr : rr < or ? or - rr : Wr > mr ? mr - Wr : 0;
+       return {
+         x: or(rr.left, rr.right, Wr.left, Wr.right),
+         y: or(rr.top, rr.bottom, Wr.top, Wr.bottom)
+       }
+     }
+ 
+     function Nr(rr, Wr, or) {
+       return Er(rr, {
+         left: 0,
+         top: 0,
+         right: Wr,
+         bottom: or
+       }, 0)
```

#### 77. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1707-L1711` → after: `L1149-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1149-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1149-L1158) · [Before (L1707-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1707-L1711)

```diff
-       const Gs = Qs(ws);
-       return cs.every(((ws, us) => {
-         var ns;
-         return (null === (ns = ss[ws]) || void 0 === ns ? void 0 : ns.inventoryAmount) === Gs[us]
-       }))
+       let {
+         avoid: or = null,
+         bounds: mr = null
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, xr = 0, Vr = 1 / 0;
+       return rr.forEach(((rr, Zr) => {
+         const dr = Wr.filter((Wr => Er(rr, Wr, 0))).length,
+           Rr = null !== mr && (rr.left < mr.left || rr.top < mr.top || rr.right > mr.right || rr.bottom > mr.bottom),
+           gr = dr + (or && Er(rr, or, 0) ? 1e3 : 0) + (Rr ? 1e6 : 0);
+         gr < Vr && (xr = Zr, Vr = gr)
+       })), xr
```

#### 78. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1714` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1161) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1714)

```diff
-   42013: (ss, ws, Gs) => {
+   11437: (rr, Wr, or) => {
```

#### 79. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1716` → after: `L1163-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1163-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1163-L1175) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1716)

```diff
-       d: () => Ks
+       A: () => gr,
+       D: () => Er,
+       H: () => Sr,
+       I: () => nr,
+       d: () => dr,
+       f: () => Kr,
+       h: () => pr,
+       l: () => Dr,
+       o: () => Rr,
+       s: () => Br,
+       v: () => Xr,
+       w: () => lr,
+       x: () => Lr
```

#### 80. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1718-L1721` → after: `L1177-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1177-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1177-L1243) · [Before (L1718-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1718-L1721)

```diff
-     var us = Gs(418),
-       ns = Gs(40936),
-       cs = Gs(6285);
-     const Es = ["Leaf Bed", "_Leaf Bed Head", ...us.Yc.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];
+     var mr = or(11442),
+       xr = or(4004);
+     const Vr = {
+         sprint: "joystick",
+         quickChat: "chat",
+         jump: "cluster",
+         crouch: "cluster",
+         attack: "cluster",
+         use: "cluster",
+         extra: "cluster",
+         game: "cluster",
+         zoom: "cluster",
+         drop: "cluster",
+         inventory: "hotbar",
+         shop: "inventory",
+         bag: "inventory",
+ ... (51 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1723-L1734` → after: `L1245-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1245-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1245-L1253) · [Before (L1723-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1723-L1734)

```diff
-     function Ks() {
-       let ss;
-       return {
-         onCreate(ws) {
-           ss = ws
-         },
-         altVetoBlocks: Es,
-         onPlayerAttemptAltAction(ws, Gs, us, Es, Ks, bs) {
-           var os;
-           if ((0, ns.e)(ss.getMetaInfo(Ks).rootName) && !ss.isEntityInteractable(bs) && (0, cs.d)(null === (os = ss.Lcs(ws)) || void 0 === os ? void 0 : os.typeObj.type)) return "preventAction"
-         }
-       }
+     function Lr(rr, Wr, or, mr) {
+       const xr = or(function(rr, Wr) {
+           return "attack" !== rr || Wr ? pr[rr].label : "hudLayout:attackContext"
+         }(rr, Wr)),
+         Vr = mr[rr];
+       return Vr ? or("hudLayout:slotWithKey", {
+         slot: xr,
+         key: Vr
+       }) : xr
```

#### 82. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1746-L1765` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1256-L1257) · [Before (L1746-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1746-L1765)

```diff
-     function Ks(ss) {
-       let {
-         place: ws,
-         hidden: Gs = !1,
-         children: us
-       } = ss;
-       return "OverHotbar" !== ws ? (0, Es.jsx)("div", {
-         className: ns()("ClientGameCentreSlot", ws, {
-           Hidden: Gs
-         }),
-         children: us
-       }) : (0, Es.jsx)(cs.h, {
-         children: (0, Es.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Es.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
- ... (4 more removed lines; see GitHub link above)
+     function lr(rr, Wr, or, mr) {
+       return rr.map((rr => Lr(rr, Wr, or, mr))).join(", ")
```

#### 83. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1768` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1260) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1768)

```diff
-   43354: (ss, ws, Gs) => {
+   11457: (rr, Wr, or) => {
```

#### 84. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1770` → after: `L1262-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1262-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1262-L1270) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1770)

```diff
-       e: () => Es
+       b: () => dr,
+       f: () => Vr,
+       j: () => xr,
+       n: () => Zr,
+       q: () => Sr,
+       s: () => gr,
+       t: () => nr,
+       u: () => Xr,
+       x: () => Rr
```

#### 85. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1772-L1774` → after: `L1272-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1272-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1272-L1284) · [Before (L1772-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1772-L1774)

```diff
-     var us = Gs(2365),
-       ns = Gs(43329),
-       cs = Gs(1481);
+     var mr = or(4004);
+     const xr = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
+       Vr = {
+         J: "jump",
+         C: "crouch",
+         A: "attack",
+         P: "attack",
+         U: "use",
+         X: "extra",
+         G: "game",
+         Z: "zoom",
+         D: "drop"
+       };
```

#### 86. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1777-L1784` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1287) · [Before (L1777-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1777-L1784)

```diff
-       let {
-         status: ws,
-         cards: Gs
-       } = ss;
-       const Es = (0, us.f)("localPlayerAlive");
-       return (0, ns.n)() ? null : (0, cs.jsxs)(cs.Fragment, {
-         children: [ws, Es && Gs]
-       })
+       return rr ? ["X"] : ["P", "X"]
```

#### 87. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1786-L1792` → after: `L1289-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1289-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1289-L1300) · [Before (L1786-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1786-L1792)

```diff
-   },
-   43357: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ks,
-       g: () => Ms,
-       j: () => xs,
-       n: () => Qs
+     const dr = Object.freeze({
+       faces: null,
+       names: Object.freeze({}),
+       shop: !0,
+       bag: !0,
+       sprint: !0,
+       items: null,
+       rowIcons: mr.E,
+       pinnedIcons: Object.freeze({
+         rightOfCamera: null,
+         leftEnd: null
+       })
```

#### 88. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1805-L1820` → after: `L1303-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1303-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1303-L1319) · [Before (L1805-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1805-L1820)

```diff
-     function xs(ss) {
-       let {
-         waiting: ws,
-         waitingFor: Gs,
-         startsAt: ns,
-         lead: cs,
-         children: Es
-       } = ss;
-       const [bs, os] = (0, us.useState)(null), [Zs, Ps] = (0, us.useState)(null), {
-         top: xs
-       } = (0, Ks.q)(bs, Zs);
-       return (0, Us.jsx)("div", {
-         ref: Ps,
-         className: "LobbyStatusContainer",
-         style: null === xs ? void 0 : {
-           top: xs
+     function Rr(rr, Wr, or) {
+       const mr = rr.querySelector(".InGameUi .TouchComponentsButtons");
+       if (!mr) return dr;
+       const Vr = {},
+         Zr = {};
+       for (const dr of xr) {
+         const rr = mr.querySelector(`.TouchSlot${dr} > .TouchKey`);
+         if (rr) {
+           var Rr, gr;
+           Vr[dr] = rr.cloneNode(!0);
+           const Wr = (null !== (Rr = null === (gr = rr.querySelector(".TouchKeyLabel")) || void 0 === gr ? void 0 : gr.textContent) && void 0 !== Rr ? Rr : "").split(/\s+/).filter((rr => !/[\d\xd7]/.test(rr))).join(" ");
+           Wr && (Zr[dr] = Wr)
+         }
+       }
+       const Xr = Wr => {
+           const or = rr.querySelector(`.InGameUi ${Wr}`);
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1822-L1835` → after: `L1321-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1321-L1331) · [Before (L1822-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1822-L1835)

```diff
-         children: (0, Us.jsxs)("div", {
-           ref: os,
-           className: "LobbyStatus",
-           children: [(0, Us.jsx)(qs, {
-             waiting: ws,
-             waitingFor: Gs,
-             startsAt: ns,
-             lead: cs
-           }), void 0 !== Es && (0, Us.jsx)("div", {
-             className: "LobbyStatusRow",
-             children: Es
-           })]
-         })
-       })
+         nr = [...rr.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((rr => rr.cloneNode(!0)));
+       return {
+         faces: Object.keys(Vr).length > 0 ? Vr : null,
+         names: Zr,
+         shop: Xr(".TouchInventoryKey.ShopKey"),
+         bag: Xr(".TouchInventoryKey.BagKey"),
+         sprint: Xr(".TouchSprintHit"),
+         items: nr.length > 0 ? nr : null,
+         rowIcons: Wr,
+         pinnedIcons: or
+       }
```

#### 90. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1838-L1844` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1334) · [Before (L1838-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1838-L1844)

```diff
-     function qs(ss) {
-       let {
-         waiting: ws,
-         waitingFor: Gs,
-         startsAt: us,
-         lead: ns
-       } = ss;
+     function gr(rr, Wr) {
```

#### 91. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1846-L1869` → after: `L1336-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1336-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1336-L1338) · [Before (L1846-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1846-L1869)

```diff
-         t: Es
-       } = (0, Zs.B)(), Ks = (0, bs.k)(ws ? 0 : us);
-       return (0, Us.jsxs)("div", {
-         className: "LobbyCountdown",
-         children: [void 0 !== ns && (0, Us.jsx)("span", {
-           className: "LobbyCountdownLead",
-           children: ns
-         }), ws && (0, Us.jsx)("span", {
-           className: "LobbyCountdownLabel",
-           children: void 0 === Gs ? Es("clientGameLobby:waiting") : Es(1 === Gs ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
-             count: Gs
-           })
-         }), !ws && (0, Us.jsxs)(Us.Fragment, {
-           children: [(0, Us.jsx)("span", {
-             className: "LobbyCountdownLabel",
-             children: Es("clientGameLobby:startingIn")
- ... (8 more removed lines; see GitHub link above)
+         faces: or
+       } = rr;
+       return null === or || xr.some((rr => Vr[rr] === Wr && void 0 !== or[rr]))
```

#### 92. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1872-L1899` → after: `L1341-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1341-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1341-L1347) · [Before (L1872-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1872-L1899)

```diff
-     function ks(ss) {
-       let {
-         count: ws,
-         cap: Gs,
-         mine: us,
-         style: ns,
-         label: Es,
-         className: Ks,
-         title: bs
-       } = ss;
-       const {
-         t: os
-       } = (0, Zs.B)();
-       return (0, Us.jsxs)("span", {
-         className: cs()("LobbyPad", Ks, {
-           Mine: us,
- ... (12 more removed lines; see GitHub link above)
+     function Xr(rr, Wr) {
+       const or = {};
+       for (const mr of [...Zr(Wr), "G"]) {
+         const Wr = rr.names[mr];
+         Wr && (or[Vr[mr]] = Wr)
+       }
+       return or
```

#### 93. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1902-L1905` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1350) · [Before (L1902-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1902-L1905)

```diff
-     function Qs(ss) {
-       let {
-         onPad: ws
-       } = ss;
+     function nr(rr, Wr) {
```

#### 94. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1907-L1914` → after: `L1352-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1352-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1352-L1356) · [Before (L1907-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1907-L1914)

```diff
-         t: Gs
-       } = (0, Zs.B)(), {
-         isTouchScreen: us
-       } = (0, os.t)(["isTouchScreen"]);
-       return (0, Us.jsx)("span", {
-         className: "LobbyTeamHint",
-         children: Gs(us ? "clientGameLobby:teamHintTouch" : ws ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
-       })
+         faces: or
+       } = rr;
+       if (null === or) return [];
+       const mr = new Set(Object.keys(or).map((rr => Vr[rr])));
+       return Zr(Wr).filter((rr => !mr.has(Vr[rr])))
```

#### 95. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1917-L1933` → after: `L1359-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1359-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1359-L1360) · [Before (L1917-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1917-L1933)

```diff
-     function Ms(ss) {
-       let {
-         count: ws,
-         max: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Zs.B)();
-       return (0, Us.jsxs)("span", {
-         className: "LobbyPlayers",
-         children: [(0, Us.jsx)(Es.e, {
-           name: "user-group"
-         }), us("clientGameLobby:players", {
-           count: ws,
-           max: Gs
-         })]
- ... (1 more removed lines; see GitHub link above)
+     function Sr(rr, Wr) {
+       rr.replaceChildren(...[...Wr.childNodes].map((rr => rr.cloneNode(!0))))
```

#### 96. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1936` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1363) · [Before (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1936)

```diff
-   43321: (ss, ws, Gs) => {
+   11448: (rr, Wr, or) => {
```

#### 97. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1938-L1939` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1365-L1366) · [Before (L1938-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1938-L1939)

```diff
-       d: () => Es,
-       e: () => bs
+       b: () => dr,
+       c: () => Xr
```

#### 98. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1941-L2010` → after: `L1368-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1368-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1368-L1382) · [Before (L1941-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L1941-L2010)

```diff
-     var us = Gs(43323),
-       ns = Gs(42455),
-       cs = Gs(25);
-     const Es = "clientGame:mapVote";
-     class Ks {
-       constructor(ss, ws) {
-         this.bo = ss, this.api = ws, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ss => {
-           this.unsent = !0, this.set({
-             hidden: !0,
-             pending: ss
-           }), this.flush()
-         }, this.addMap = (ss, ws) => {
-           this.api.sendMessageToServer(us.f, {
- ... (54 more removed lines; see GitHub link above)
+     var mr = or(11442),
+       xr = or(11437),
+       Vr = or(4004),
+       Zr = or(4061);
+     const dr = 2,
+       Rr = new Set(["effects"]),
+       gr = (rr, Wr, or) => {
+         const mr = (0, xr.v)(Wr).includes(rr) ? rr : (0, xr.v)(rr).includes(Wr) ? Wr : null;
+         if (null === mr || "joystick" === mr || "chat" === mr) return !1;
+         const dr = mr === rr ? Wr : rr;
+         if ("menu" === mr) return (0, Zr.y)(dr, or.hudElements[dr]);
+         if ("hotbar" !== mr || !(0, xr.A)(dr)) return !0;
+         if ((0, Vr.J)(or.hudElements[dr]) || (0, Vr.J)(or.hudElements.inventory)) return !1;
+         return !(or.hudLocked.includes(dr) || or.hudLocked.includes("inventory")) || (0, Vr.G)(or.hudElements.hotbar)
+       };
```

#### 99. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2012-L2015` → after: `L1384-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1384-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1384-L1406) · [Before (L2012-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2012-L2015)

```diff
-     function bs(ss) {
-       return new Ks((ss => {
-         cs.j.bo(Es, ss, !0)
-       }), ss)
+     function Xr(rr, Wr, or, Xr) {
+       const nr = rr => (0, xr.I)(rr).some((rr => (0, Vr.s)(or.hudElements, rr) || (0, Zr.w)(rr, or, Xr)));
+       if (nr(rr) || Rr.has(rr)) return [];
+       const Sr = rr => {
+           var Wr, mr;
+           return "shop" === rr && 1 !== (null !== (Wr = null === (mr = or.hudElements.bag) || void 0 === mr ? void 0 : mr[2]) && void 0 !== Wr ? Wr : 1) || (0, xr.I)(rr).some((rr => void 0 !== or.hudElements[rr]))
+         },
+         Er = xr.s.get(rr),
+         Br = Wr.filter((Wr => {
+           let {
+             id: or
+           } = Wr;
+           return Er ? Er.has(or) && !nr(or) : or === rr
+         })),
+         Nr = new Set;
+       for (const xr of Wr) xr.id === rr || null !== Er && void 0 !== Er && Er.has(xr.id) || Nr.has(xr.id) || nr(xr.id) || Rr.has(xr.id) || Br.some((rr => {
+ ... (7 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2018` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1409) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2018)

```diff
-   43359: (ss, ws, Gs) => {
+   11188: (rr, Wr, or) => {
```

#### 101. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2020` → after: `L1411-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1411-L1412) · [Before (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2020)

```diff
-       d: () => xw
+       b: () => xr,
+       f: () => mr
```

#### 102. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2022-L2146` → after: `L1414-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1414-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1414-L1457) · [Before (L2022-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2022-L2146)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
-       cs = Gs.n(ns),
-       Es = Gs(43323),
-       Ks = Gs(40631),
-       bs = Gs(1656),
-       os = Gs(37331),
-       Zs = Gs(2396),
-       Us = Gs(2384),
-       Ps = Gs(7185),
-       xs = Gs(3841),
-       qs = Gs(2280),
-       ks = Gs(6342),
-       Qs = Gs(4772),
-       Ms = Gs(1730),
-       ls = Gs(1490),
- ... (109 more removed lines; see GitHub link above)
+     const mr = "controllerOpenKeyboard",
+       xr = "controllerKeyboardVisible"
+   },
+   11305: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => zr,
+       g: () => Lr,
+       h: () => Kr,
+       i: () => pr,
+       m: () => lr,
+       q: () => Qr
+     });
+     var mr = or(423),
+       xr = or(68),
+       Vr = or(1725),
+       Zr = or(1329),
+ ... (28 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2148-L2356` → after: `L1459-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1459-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1459-L1482) · [Before (L2148-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2148-L2356)

```diff
-       }
-     }
- 
-     function as(ss) {
-       let {
-         name: ws,
-         src: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, rs.B)();
-       return (0, Ws.jsxs)("div", {
-         className: "MapAddConfirmCard",
-         children: [(0, Ws.jsx)("img", {
-           alt: "",
-           src: Gs
- ... (193 more removed lines; see GitHub link above)
+         return Wr
+       };
+     let Nr = Br(Rr.g.getItem(Xr));
+     const Ur = () => {
+       Nr = Br(Rr.g.getItem(Xr))
+     };
+     "undefined" !== typeof window && window.addEventListener("storage", (rr => {
+       rr.key !== Rr.g.userKeyToStorageKey(Xr) && null !== rr.key || (Ur(), dr.l.Un(nr, Nr))
+     }));
+     const zr = () => Nr,
+       Dr = rr => {
+         Nr = rr;
+         const Wr = (rr => gr.f.flatMap((Wr => {
+           const or = rr[Wr];
+           return void 0 === or ? [] : [
+             [Sr[Wr], or]
+ ... (8 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2358-L2360` → after: `L1484-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1484-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1484-L1489) · [Before (L2358-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2358-L2360)

```diff
-           let us = 0;
-           const cs = () => {
-             cancelAnimationFrame(us), us = requestAnimationFrame(Gs)
+         null === mr || mr === or ? delete xr[rr] : xr[rr] = mr, xr[rr] !== Nr[rr] && Dr(xr)
+       },
+       Kr = rr => {
+         if (void 0 !== Nr[rr]) {
+           const Wr = {
+             ...Nr
```

#### 105. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2362-L2408` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1491) · [Before (L2362-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2362-L2408)

```diff
-           Gs();
-           const Es = setInterval(Gs, Ew);
-           window.addEventListener("resize", cs);
-           const Ks = [(0, uw.n)(is.f, cs), (0, uw.n)(ww.d, cs)];
-           return () => {
-             clearInterval(Es), cancelAnimationFrame(us), window.removeEventListener("resize", cs);
-             for (const ss of Ks) ss()
-           }
-         }), [ss, ws]), Gs
-       }(Vs, As), Qw = function() {
-         const ss = !1,
-           [ws, Gs] = (0, us.useState)(!0 === ps);
-         return (0, us.useEffect)((() => {
-           let ss = !0;
-           return (0, Ss.m)(Fs.t, {
-             maxAgeMs: Ls
- ... (31 more removed lines; see GitHub link above)
+           delete Wr[rr], Dr(Wr)
```

#### 106. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2410-L2611` → after: `L1493-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1493-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1493-L1502) · [Before (L2410-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2410-L2611)

```diff
-       }), [Dw, zs]);
-       const yw = Rs && !xw;
-       (0, us.useEffect)((() => {
-         yw && (0, Us.e)()
-       }), [yw]);
-       const Fw = null !== (ws = null !== (Gs = fs.pending) && void 0 !== Gs ? Gs : null === (ns = ls.find((ss => ss[6]))) || void 0 === ns ? void 0 : ns[0]) && void 0 !== ws ? ws : null,
-         zw = null !== (Ps = null === (xs = ls.find((ss => ss[0] === Fw))) || void 0 === xs ? void 0 : xs[1]) && void 0 !== Ps ? Ps : null;
-       return xw ? null : fs.hidden ? (0, Ws.jsx)(Ks.h, {
-         children: (0, Ws.jsxs)("button", {
-           type: "button",
-           className: "MapVoteChip",
-           "data-over-keys": "",
-           ...(0, Ds.f)((() => {
-             zs.setHidden(!1)
-           }), "pointerup"),
-           children: [(0, Ws.jsx)("span", {
- ... (186 more removed lines; see GitHub link above)
+       },
+       Lr = () => {
+         Object.keys(Nr).length > 0 && Dr({})
+       },
+       lr = () => (0, Vr.i)(nr, Nr),
+       Qr = () => {
+         const {
+           t: rr
+         } = (0, Zr.v)(), Wr = lr();
+         return (0, xr.useMemo)((() => gr.f.map((or => {
```

#### 107. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2613-L2619` → after: `L1504-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1504-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1504-L1506) · [Before (L2613-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2613-L2619)

```diff
-           const us = null === (ws = Gs.byId[ss]) || void 0 === ws ? void 0 : ws.cosmetics;
-           return us && (0, Ws.jsx)(xs.e, {
-             cosmetics: us
-           }, ss)
-         }))
-       })
-     }
+           return null !== (mr = Wr[or]) && void 0 !== mr ? mr : rr(or)
+         }))), [rr, Wr])
+       }
```

#### 108. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2621` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1508) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2621)

```diff
-   43325: (ss, ws, Gs) => {
+   11300: (rr, Wr, or) => {
```

#### 109. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2625-L2744` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1511-L1512) · [Before (L2625-L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2625-L2744)

```diff
-       g: () => xs
-     });
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1656),
-       Es = Gs(1733),
-       Ks = Gs(6336),
-       bs = Gs(7190),
-       os = Gs(3925),
-       Zs = Gs(43329),
-       Us = Gs(1481);
- 
-     function Ps(ss) {
-       let {
-         titleId: ws,
-         title: Gs,
- ... (104 more removed lines; see GitHub link above)
+       f: () => mr,
+       i: () => xr
```

#### 110. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2746-L2785` → after: `L1514-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1514-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1514-L1534) · [Before (L2746-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2746-L2785)

```diff
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1656),
-       Es = Gs(1481);
-     const Ks = 19,
-       bs = 2 * Math.PI * Ks;
- 
-     function os(ss) {
-       let {
-         secondsLeft: ws,
-         totalSeconds: Gs,
-         done: us,
-         className: os
-       } = ss;
-       const Zs = Gs > 0 ? Math.min(1, ws / Gs) : 0;
-       return (0, Es.jsxs)("div", {
- ... (24 more removed lines; see GitHub link above)
+     const mr = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const xr = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
+         }
+         claim(rr) {
+           return !(rr - this.lastSendMs < 2e3) && (this.lastSendMs = rr, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
+         }
+       },
+       Vr = (rr, Wr, or) => {
+         if (!rr.startsWith("/")) return [];
+         const mr = [];
+         for (let xr = Wr.length - 1; xr >= 0 && mr.length < or; xr--) {
+ ... (5 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2787` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1536) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2787)

```diff
-   43393: (ss, ws, Gs) => {
+   11425: (rr, Wr, or) => {
```

#### 112. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2789` → after: `L1538-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1538-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1538-L1539) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2789)

```diff
-       c: () => Ks
+       b: () => dr,
+       f: () => Rr
```

#### 113. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2791-L2794` → after: `L1541-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1541-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1541-L1590) · [Before (L2791-L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2791-L2794)

```diff
-     var us = Gs(1656),
-       ns = Gs(43400),
-       cs = Gs(43329),
-       Es = Gs(1481);
+     var mr = or(20),
+       xr = or(1587),
+       Vr = or(103);
+     const Zr = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+ ... (34 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2796-L2833` → after: `L1592-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1592-L1593) · [Before (L2796-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2796-L2833)

```diff
-     function Ks(ss) {
-       let {
-         killerId: ws,
-         eyebrow: Gs,
-         title: Ks,
-         detail: bs,
-         state: os
-       } = ss;
-       return (0, Es.jsxs)("div", {
-         className: "MatchDeathKiller",
-         children: [null !== ws && (0, Es.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Es.jsx)(cs.c, {
-             playerId: ws
-           })
-         }), null === ws && (0, Es.jsx)("div", {
- ... (22 more removed lines; see GitHub link above)
+     function dr() {
+       return (0, Vr.isMobile)() && "function" === typeof navigator.vibrate
```

#### 115. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2836` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1616) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2836)

```diff
-   43329: (ss, ws, Gs) => {
+   11417: (rr, Wr, or) => {
```

#### 116. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2838` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1618) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2838)

```diff
-       c: () => Us,
+       d: () => xr,
```

#### 117. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2841-L2843` → after: `L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1621) · [Before (L2841-L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2841-L2843)

```diff
-       j: () => Ps,
-       n: () => xs,
-       p: () => Zs
+       l: () => Rr
```

#### 118. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2845-L2871` → after: `L1623-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1623-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1623-L1625) · [Before (L2845-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2845-L2871)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
-       cs = Gs.n(ns),
-       Es = Gs(2365),
-       Ks = Gs(3841),
-       bs = Gs(1449),
-       os = Gs(1481);
- 
-     function Zs() {
-       const ss = (0, Es.f)("hiddenPlayerNames");
-       return (0, us.useCallback)((ws => "" === ws ? "" : (0, bs.g)(ws, ss)), [ss])
-     }
- 
-     function Us(ss) {
-       var ws;
-       let {
- ... (11 more removed lines; see GitHub link above)
+     var mr = or(25);
+     const xr = "touchSprintChanged";
+     let Vr = !0;
```

#### 119. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2874` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1628) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2874)

```diff
-       return (0, Es.e)("connectedGame", (ss => ss.replay))
+       return Vr
```

#### 120. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2878-L2895` → after: `L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1632) · [Before (L2878-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2878-L2895)

```diff
-       let {
-         icon: ws,
-         value: Gs,
-         label: us,
-         gold: ns = !1
-       } = ss;
-       return (0, os.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, os.jsxs)("b", {
-           className: cs()("FullyFancyText", {
-             Gold: ns
-           }),
-           children: [ws, Gs]
-         }), (0, os.jsx)("span", {
-           className: "SmallTextBold",
-           children: us
- ... (2 more removed lines; see GitHub link above)
+       rr !== Vr && (Vr = rr, mr.l.Un(xr, rr))
```

#### 121. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2898-L2922` → after: `L1635-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1635-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1635-L1636) · [Before (L2898-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2898-L2922)

```diff
-     function ks(ss) {
-       let {
-         children: ws
-       } = ss;
-       return (0, os.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: ws
-       })
-     }
-   },
-   43386: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => cs
-     });
-     var us = Gs(67),
-       ns = Gs(3925);
- ... (9 more removed lines; see GitHub link above)
+     function Rr(rr, Wr) {
+       return null !== rr && null !== Wr && rr > Wr
```

#### 122. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2925-L2932` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1639) · [Before (L2925-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2925-L2932)

```diff
-   43377: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs,
-       e: () => Es
-     });
-     var us = Gs(67);
-     const ns = 3e3;
- 
+   11297: (rr, Wr, or) => {
```

#### 123. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2934` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1641) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2934)

```diff
-       return ss >= ws - ns
+       return !rr.hidden && (Wr || !rr.isRewardedAd)
```

#### 124. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2937-L2946` → after: `L1644-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1644-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1644-L1645) · [Before (L2937-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2937-L2946)

```diff
-     function Es(ss, ws) {
-       var Gs;
-       const ns = (0, us.useRef)(performance.now()),
-         Es = (0, us.useRef)(ws);
-       !ws && Es.current && (ns.current = performance.now()), Es.current = ws;
-       const Ks = (0, us.useRef)(null);
-       return ss && cs(ss.at, ns.current) && (Ks.current = {
-         diedAt: ns.current,
-         wire: ss.wire
-       }), (null === (Gs = Ks.current) || void 0 === Gs ? void 0 : Gs.diedAt) === ns.current ? Ks.current.wire : null
+     function xr(rr) {
+       return "object" === typeof rr ? rr.option : rr
```

#### 125. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2960-L2980` → after: `L1649-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1649-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1649-L1655) · [Before (L2960-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2960-L2980)

```diff
-       (0, us.useLayoutEffect)((() => {
-         if (!ss || null === ws) return;
-         let Gs = null;
-         const us = ss => {
-             Gs = ss, null === ss ? document.body.style.removeProperty(Es) : document.body.style.setProperty(Es, `${ss}px`)
-           },
-           bs = () => {
-             var ws;
-             const Es = document.querySelector(".InGameUi .Killfeed");
-             if (!Es) return void us(null);
-             const bs = Ks * (0, cs.getRemInPx)(),
-               os = Es.getBoundingClientRect().top - (null !== (ws = Gs) && void 0 !== ws ? ws : bs);
-             us(Math.max(Math.ceil(bs), Math.ceil(ss.getBoundingClientRect().bottom + ns.d - os)))
-           },
-           os = new ResizeObserver(bs);
-         os.observe(ss);
- ... (5 more removed lines; see GitHub link above)
+       var or;
+       if ("dropdown" === (null === (or = rr.userInput) || void 0 === or ? void 0 : or.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
+         for (const or of rr.userInput.dropdownOptions)
+           if (xr(or) === Wr) return "object" === typeof or ? or.cost : rr.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Wr)
+       }
+       return rr.cost
```

#### 126. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2989-L2998` → after: `L1658-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1658-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1658-L1661) · [Before (L2989-L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L2989-L2998)

```diff
-     function ns(ss) {
-       const [ws, Gs] = (0, us.useReducer)((ss => ss + 1), 0);
-       (0, us.useEffect)((() => {
-         const ws = ss - performance.now();
-         if (0 === ss || ws <= 0) return;
-         const us = window.setTimeout(Gs, Math.ceil(ws));
-         return () => {
-           window.clearTimeout(us)
-         }
-       }), [ss, ws])
+     function Zr(rr, Wr, or) {
+       var mr;
+       const xr = null !== (mr = or.excludedPlayers) && void 0 !== mr ? mr : [Wr];
+       return rr.filter((rr => !xr.includes(rr)))
```

#### 127. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L3004-L3017` → after: `L1666-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1666-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/192.js#L1666-L1668) · [Before (L3004-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/192.js#L3004-L3017)

```diff
-       f: () => cs,
-       j: () => Es,
-       n: () => us,
-       q: () => ns
-     });
-     const us = "lobbyMapVote";
- 
-     function ns(ss, ws) {
-       const Gs = ss.reduce(((ss, ws) => ss + ws[5]), 0);
-       return 0 === Gs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[ws][5] / Gs * 100)
-     }
-     const cs = "lobbyMapAdd",
-       Es = "lobbyMapAddShown",
-       Ks = "addMapToVote"
+       d: () => Zr,
+       e: () => mr
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193, 259];
+ export const ids = [193];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4-L20` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L4-L32) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L4-L20)

```diff
-   40096: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Qs,
-       g: () => xs,
-       j: () => ks
-     });
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(4079),
-       Es = Gs(40108),
-       Ks = Gs(40124),
-       bs = Gs(1389),
-       os = Gs(40099),
-       Zs = Gs(40120),
-       Us = Gs(1481);
- 
- ... (1 more removed lines; see GitHub link above)
+   40486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Ur,
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
+     });
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L22-L23` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L34) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L22-L23)

```diff
-         achievementKey: ws,
-         unlockedAt: Gs
+         show: or
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L25-L37` → after: `L36-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L36-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L36-L90) · [Before (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L25-L37)

```diff
-       const {
-         t: us,
-         selectedLanguage: ns
-       } = (0, bs.B)(), Ks = (0, cs.n)(ws), Ps = Es.g.getDefinition(ws);
-       if (!Ks || !Ps) return null;
-       const xs = null === Gs ? Ps.title : `${Ps.title}\n${us("achievements:unlockedOn",{date:(0,Zs.c)(ns.code,Gs)})}`;
-       return (0, Us.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: xs,
-         children: (0, Us.jsx)(os.e, {
-           scope: Ks.scope,
-           id: Ks.name,
-           locked: !1
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
+         var rr;
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
+       })
+     }
+     const Br = new Map;
+ 
+     function Nr(rr) {
+       let Wr = Br.get(rr);
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L41-L43` → after: `L94-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L94-L102) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L41-L43)

```diff
- 
-     function xs(ss) {
-       var ws;
+   },
+   37380: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr
+     });
+     var mr = or(6273),
+       xr = or(6278);
+ 
+     function Vr(rr) {
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L45-L46` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L104-L109) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L45-L46)

```diff
-         unlock: Gs,
-         onPick: us
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L48-L397` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L111-L118) · [Before (L48-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L48-L397)

```diff
-       const {
-         t: ns
-       } = (0, bs.B)(), cs = null === Gs.achKey ? null : Es.g.getDefinition(Gs.achKey);
-       if (null !== Gs.achKey && !cs) return null;
-       const Ks = null !== Gs.achKey ? (0, Us.jsx)(Ps, {
-         achievementKey: Gs.achKey,
-         unlockedAt: Gs.achUnlockedAt
-       }) : (0, Us.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: ns("achievements:secretTitle"),
-         children: (0, Us.jsx)(qs, {
-           scope: Gs.achScope
-         })
-       });
-       return us ? (0, Us.jsx)("button", {
-         type: "button",
- ... (334 more removed lines; see GitHub link above)
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
+     }
+   },
+   37595: (rr, Wr, or) => {
+     or.d(Wr, {
+       A: () => Lr,
+       E: () => Sr,
+       G: () => ar,
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L403-L410` → after: `L123-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L123-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L123-L171) · [Before (L403-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L403-L410)

```diff
-       q: () => Ks
-     });
-     var us = Gs(40108),
-       ns = Gs(4087),
-       cs = Gs(4079);
- 
-     function Es(ss) {
-       return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
+       p: () => Rr,
+       q: () => gr,
+       r: () => Xr,
+       u: () => nr,
+       x: () => pr,
+       z: () => Kr
+     });
+     var mr = or(68),
+       xr = or(4571),
+       Vr = or(4074),
+       Zr = or(25),
+       dr = or(5974);
+     const Rr = 8,
+       gr = "InGameHeaderContainer",
+       Xr = "TopRightElements",
+       nr = "TopRightAlerts";
+ ... (33 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L414-L450` → after: `L175-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L175-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L175-L266) · [Before (L414-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L414-L450)

```diff
-       var Gs;
-       return ws || (null !== (Gs = ss.achXp) && void 0 !== Gs ? Gs : 0) > 0 || Es(ss)
-     }
- 
-     function bs(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.g;
-       const Gs = [],
-         Es = [];
-       let Ks = 0;
-       for (const us of ss) {
-         const ss = ws.getDefinition(us);
-         ss && (ws.isClaimableIn(us, []) ? (Gs.push(us), Ks += (0, ns.Z)(ss)) : Es.push((0, cs.n)(us).scope))
-       }
-       if (0 === Gs.length && 0 === Es.length) return null;
-       const bs = new Set(Es);
-       return {
- ... (21 more removed lines; see GitHub link above)
+       return lr(rr).some((rr => Qr(rr, Wr)))
+     }
+ 
+     function Lr(rr, Wr) {
+       return lr(rr).some((rr => {
+         var or;
+         return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
+       }))
+     }
+ 
+     function lr(rr) {
+       return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
+     }
+ 
+     function Qr(rr, Wr) {
+       const or = rr.getBoundingClientRect(),
+ ... (76 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L453-L462` → after: `L269-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L269-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L269-L324) · [Before (L453-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L453-L462)

```diff
-       e: () => bs
-     });
-     var us = Gs(22),
-       ns = Gs(1593),
-       cs = Gs(100);
-     const Es = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+       g: () => xr,
+       i: () => Vr
+     });
+     var mr = or(68);
+ 
+     function xr(rr) {
+       return dr(rr, Rr)
+     }
+ 
+     function Vr(rr) {
+       return dr(rr, gr)
+     }
+ 
+     function Zr(rr) {
+       return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L464-L467` → after: `L326-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L326-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L326-L514) · [Before (L464-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L464-L467)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       Vr = () => {
+         var rr;
+         return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
+       }
+   },
+   63884: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr,
+       f: () => Vr
+     });
+     const mr = 1 / .6,
+       xr = {
+         kind: "smokePuff"
+       };
+     class Vr {
+       constructor(rr, Wr, or) {
+ ... (173 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L469-L534` → after: `L516-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L516-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/193.js#L516-L586) · [Before (L469-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/193.js#L469-L534)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
-       },
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
-       },
-       lockReady: {
- ... (50 more removed lines; see GitHub link above)
+       gr = [.9, 1.2],
+       Xr = [.04, .1],
+       nr = {
+         box: {
+           half: 16,
+           low: -2,
+           high: 14
+         },
+         desktop: {
+           capacity: 1200,
+           perS: 900
+         },
+         touch: {
+           capacity: 480,
+           perS: 360
+         },
+ ... (55 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L4)

```diff
-   43128: (ss, ws, Gs) => {
+   40486: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L6-L7)

```diff
-       e: () => cs,
-       g: () => Es
+       c: () => Ur,
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L9-L10` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L14-L22) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L9-L10)

```diff
-     var us = Gs(25);
-     let ns = !1;
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L13-L55` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L25-L28) · [Before (L13-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L13-L55)

```diff
-       return ns
-     }
- 
-     function Es(ss) {
-       ns !== ss && (ns = ss, us.j.bo("replayViewer|videoExportChanged"))
-     }
-   },
-   40160: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Zs,
-       f: () => Ks,
-       i: () => os,
-       k: () => bs,
-       o: () => Cs
-     });
-     var us = Gs(710),
- ... (27 more removed lines; see GitHub link above)
+       var rr;
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L93-L151` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L32-L38) · [Before (L93-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L93-L151)

```diff
-       return "js" === ss ? Zs.jsClient : Zs.wasmClient
-     }
-     class ls {
-       constructor() {
-         this.steps = new Es(Ks, Us), this.events = new Es(xs.length, Us), this.frames = new Es(qs.length, Us), this.cameraSets = new Es(cs.h, 256), this.changes = new Es(Qs.length, 256)
-       }
-     }
-     const Cs = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(xs.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(ss, ws) {
-         this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : ws && this.allocate()
- ... (43 more removed lines; see GitHub link above)
+       var Wr;
+       let {
+         show: or
+       } = rr;
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L153-L220` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L40-L45) · [Before (L153-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L153-L220)

```diff
-         const ns = ss - 6e4,
-           cs = this.rings,
-           Es = function(ss, ws) {
-             var Gs;
-             let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const cs = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.rows(us, ns)) && void 0 !== Gs ? Gs : [];
-             return {
-               columns: ws,
-               fromMs: 0 === cs.length ? null : cs[0][us],
-               rows: cs
-             }
-           };
-         return {
-           version: us.e,
-           client: null !== (Gs = this.startedClient) && void 0 !== Gs ? Gs : "not started",
-           savedAt: (new Date).toISOString(),
- ... (52 more removed lines; see GitHub link above)
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L222-L223` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L47) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L222-L223)

```diff
-     var os = Gs(40160);
-     const Zs = 2;
+     const Br = new Map;
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L226` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L50-L51) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L226)

```diff
-       return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
+       let Wr = Br.get(rr);
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
```

#### 9. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L230-L324` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L55-L63) · [Before (L230-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L230-L324)

```diff
-       return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
-     }
-     class xs {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.EY = 0, this.pastLimit = 0, this.lockSkips = 0, this.Lq = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.EY > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
- ... (79 more removed lines; see GitHub link above)
+       let {
+         placement: Wr = "bottom"
+       } = rr;
+       const or = (0, gr.useRef)(null);
+       return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
+         ref: or,
+         id: `clientGameHud-${Wr}`,
+         style: {
+           display: "contents"
```

#### 10. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L326-L370` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L65) · [Before (L326-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L326-L370)

```diff
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const ss of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ss, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
-           this.topicOn && !this.remote && (0, ns.i)("look", (() => os.o.dumpText()))
-         }
-       }
-       outlier(ss) {
-         const ws = this.tally;
-         ws.outliers >= 20 ? ws.suppressed++ : (ws.outliers++, (0, ns.l)("look", ss))
-       }
- ... (29 more removed lines; see GitHub link above)
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L375-L376` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L69) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L375-L376)

```diff
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return ks ??= new qs, ks.start(ss, ws), ks.record
+       return (0, Rr.h)(Nr(rr))
```

#### 12. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L379-L381` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L72-L78) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L379-L381)

```diff
-     function Ms() {
-       var ss;
-       null === (ss = ks) || void 0 === ss || ss.endTake()
+     function Dr(rr) {
+       let {
+         children: Wr,
+         placement: or = "bottom"
+       } = rr;
+       const mr = zr(or);
+       return mr ? (0, Xr.createPortal)(Wr, mr) : null
```

#### 13. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L385-L425` → after: `L83-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L83-L90) · [Before (L385-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L385-L425)

```diff
-       var ss;
-       null === (ss = ks) || void 0 === ss || ss.droppedCopy()
-     }
-     async function Cs(ss) {
-       var ws;
-       null === (ws = ks) || void 0 === ws || ws.takeRecords();
-       const {
-         clientHintsRead: us,
-         debugDeviceLines: ns
-       } = await Gs.e(38).then((() => Gs(37037)));
-       await us, os.o.save({
-         ...ss,
-         device: ns()
-       })
-     }
-   },
- ... (25 more removed lines; see GitHub link above)
+       const rr = (0, Rr.h)(pr);
+       return (0, nr.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === rr ? void 0 : {
+           "--top-hud-floor": `${rr}px`
+         },
+         children: (0, nr.jsx)(Ur, {
+           placement: "topCentre"
```

#### 14. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L427-L489` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L92) · [Before (L427-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L427-L489)

```diff
-       }
-       onInitialInfo(ss, ws) {
-         this.graceMs = ss, this.sessionBased = ws
-       }
-       canHoldSeat() {
-         return this.graceMs > 0 && !this.ended
-       }
-       isResuming() {
-         return "connected" !== this.controller.phase
-       }
-       onConnectionLost(ss) {
-         this.ended || this.controller.onConnectionLost(ss, this.graceMs)
-       }
-       onResuming() {
-         this.ended || this.controller.onResuming()
-       }
- ... (47 more removed lines; see GitHub link above)
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L492` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L95) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L492)

```diff
-   43114: (ss, ws, Gs) => {
+   37380: (rr, Wr, or) => {
```

#### 16. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L494-L495` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L97) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L494-L495)

```diff
-       c: () => Ps,
-       g: () => xs
+       b: () => Vr
```

#### 17. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L497-L546` → after: `L99-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L99-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L99-L111) · [Before (L497-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L497-L546)

```diff
-     var us = Gs(2066),
-       ns = Gs(838),
-       cs = Gs(2045),
-       Es = Gs(2170),
-       Ks = Gs(1396),
-       bs = Gs(763),
-       os = Gs(1315);
-     async function Zs(ss, ws) {
-       const {
-         "3PSIDMCPP": Gs
-       } = await (0, os.postJsonWithMetricsCookiesAndJsonResponse)(`${Ks.clientSideServerUrls.indexUrl}/index/app-attestation`, ws, {
-         retries: 0
-       }, ss.getMetricsCookies());
-       ss.setAppAttestedAuthJwt(Gs)
-     }
-     async function Us(ss) {
- ... (34 more removed lines; see GitHub link above)
+     var mr = or(6273),
+       xr = or(6278);
+ 
+     function Vr(rr) {
+       let {
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
+       } = rr;
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 18. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L549` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L114) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L549)

```diff
-   43108: (ss, ws, Gs) => {
+   37595: (rr, Wr, or) => {
```

#### 19. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L552` → after: `L120-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L120-L128) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L552)

```diff
-       f: () => Zs
+       h: () => zr,
+       k: () => Nr,
+       o: () => Ur,
+       p: () => Rr,
+       q: () => gr,
+       r: () => Xr,
+       u: () => nr,
+       x: () => pr,
+       z: () => Kr
```

#### 20. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L554-L559` → after: `L130-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L130-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L130-L138) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L554-L559)

```diff
-     var us = Gs(838),
-       ns = Gs(2193),
-       cs = Gs(1412),
-       Es = Gs(11514);
-     const Ks = [250, 500, 1e3, 2e3, 1250],
-       bs = 406;
+     var mr = or(68),
+       xr = or(4571),
+       Vr = or(4074),
+       Zr = or(25),
+       dr = or(5974);
+     const Rr = 8,
+       gr = "InGameHeaderContainer",
+       Xr = "TopRightElements",
+       nr = "TopRightAlerts";
```

#### 21. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L562-L577` → after: `L141-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L141-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L141-L157) · [Before (L562-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L562-L577)

```diff
-       if ("object" !== typeof ss || null === ss) return !1;
-       const {
-         code: ws,
-         message: Gs
-       } = ss, ns = us.e.duplicateLobbyNameError;
-       return (ws === ns.code || ws === bs) && (Gs === ns.text || Gs === ns.text + us.n)
-     }
-     async function Zs(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns.d;
-       for (let ns = 0;; ns++) {
-         let Es;
-         (0, cs.u)(ws);
-         try {
-           return await ss()
-         } catch (us) {
-           if (Es = Ks[ns], void 0 === Es || !os(us)) throw us
+       const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const Wr = document.querySelector(`.${gr}`),
+           or = document.querySelector(`.${Xr}`),
+           mr = () => {
+             const mr = rr.getBoundingClientRect(),
+               xr = Wr ? Wr.getBoundingClientRect().right : 0,
+               Zr = or ? or.getBoundingClientRect().left : window.innerWidth,
+               dr = mr.left < xr + Rr,
+               gr = mr.right > Zr - Rr;
+             Vr(dr || gr)
+           };
+         mr();
+         const xr = new ResizeObserver(mr);
+         return xr.observe(rr), Wr && xr.observe(Wr), or && xr.observe(or), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L579-L580` → after: `L159-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L159-L171) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L579-L580)

```diff
-         await Gs(Es, ws)
-       }
+       }), [rr, Wr]), or
+     }
+     const Er = `.InGameUi .${gr}`,
+       Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       Nr = `.InGameUi .${Xr}`,
+       Ur = `${Nr} .${dr.c}`,
+       zr = "cornerPushed",
+       Dr = 1e3;
+ 
+     function pr(rr, Wr, or) {
+       for (const mr of or) Wr.includes(mr) || rr.observe(mr);
+       for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
+       return or
```

#### 23. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L584-L587` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L174-L175) · [Before (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L584-L587)

```diff
-     function Ps(ss) {
-       if (os(ss)) return !0;
-       const ws = (0, Es.i)(ss);
-       return "number" === typeof ws && Us.has(ws)
+     function Kr(rr, Wr) {
+       return lr(rr).some((rr => Qr(rr, Wr)))
```

#### 24. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L597-L611` → after: `L178-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L178-L182) · [Before (L597-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L597-L611)

```diff
-     function ns(ss) {
-       if (!ss.startsWith("{")) return ss;
-       let ws;
-       try {
-         ws = JSON.parse(ss)
-       } catch {
-         return ss
-       }
-       return function(ss) {
-         if (null === (0, us.We)(ss)) return !1;
-         const {
-           params: ws
-         } = ss;
-         return void 0 === ws || "object" === typeof ws && null !== ws && Object.values(ws).every((ss => "string" === typeof ss))
-       }(ws) ? ws : ss
+     function Lr(rr, Wr) {
+       return lr(rr).some((rr => {
+         var or;
+         return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L617` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L186) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L617)

```diff
-       return (0, cs.z)(Es.f.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
+       return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
```

#### 26. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L620-L622` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L189-L192) · [Before (L620-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L620-L622)

```diff
-     function bs(ss) {
-       const ws = ns(ss);
-       return "string" === typeof ws ? ws : Ks(ws)
+     function Qr(rr, Wr) {
+       const or = rr.getBoundingClientRect(),
+         mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
+       return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
```

#### 27. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L626-L630` → after: `L201-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L201-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L201-L219) · [Before (L626-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L626-L630)

```diff
-       const ws = ns(ss);
-       return "string" === typeof ws ? ws : Ks({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: Ks(ws)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
+         or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const mr = new ResizeObserver((() => {
+           lr()
+         }));
+         mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
+         let dr = [],
+           Sr = null;
+ 
+         function zr(rr, Wr, or) {
+           gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
+             top: rr,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L632` → after: `L221-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L221-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L221-L263) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L632)

```diff
-       })
+ 
+         function Lr(rr) {
+           var or, mr;
+           const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
+           return Math.ceil(rr + Rr / 2) - Math.round(xr)
+         }
+ 
+         function lr() {
+           var Wr;
+           const Vr = rr.getBoundingClientRect(),
+             Zr = Math.ceil(Vr.bottom),
+             gr = function() {
+               var rr, Wr;
+               const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
+               Sr = xr ? document.querySelector(Ur) : null;
+               const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L635` → after: `L266-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L266-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L266-L286) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L635)

```diff
-   40365: (ss, ws, Gs) => {
+   11231: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr,
+       f: () => xr
+     });
+     let mr = null;
+     const xr = function(rr) {
+         const Wr = {
+           cycle: rr,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return mr = Wr, () => {
+           mr === Wr && (mr = null)
+         }
+       },
+       Vr = () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L640` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L293-L294) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L640)

```diff
-       j: () => Us
+       j: () => Sr,
+       m: () => Xr
```

#### 31. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L642-L652` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L296-L298) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L642-L652)

```diff
-     var us = Gs(418),
-       ns = Gs(997),
-       cs = Gs(1009),
-       Es = Gs(41);
-     const Ks = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       bs = "playSessionGameNameWithVariation",
-       os = "wasMatchmakePlayer";
+     const mr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       xr = [0, 1, 2, 0, 2, 3],
+       Vr = [4, 5];
```

#### 32. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L654-L656` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L300-L301) · [Before (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L654-L656)

```diff
-     function Zs() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
-       (0, cs.k)(ss, Ks)
+     function Zr(rr, Wr, or, mr, xr) {
+       for (let Zr = 0; Zr < 6; Zr++) Vr.includes(Zr) === xr && Er(rr, Wr, or, mr, Zr)
```

#### 33. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L659-L660` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L304-L305) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L659-L660)

```diff
-     function Us() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).setItem(os, !0)
+     function dr(rr, Wr, or, mr) {
+       for (let xr = 0; xr < 6; xr++) Er(rr, Wr, or, mr, xr)
```

#### 34. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L663-L665` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L308-L318) · [Before (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L663-L665)

```diff
-     function Ps() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
-       return (0, cs.e)(ss, Ks)
+     function Rr(rr, Wr, or, mr, xr) {
+       for (let Vr = 0; Vr < 3; Vr++) {
+         const [Zr, Rr] = [(Vr + 1) % 3, (Vr + 2) % 3];
+         for (const gr of [-1, 1])
+           for (const Xr of [-1, 1]) {
+             const nr = [or[0], or[1], or[2]];
+             nr[Zr] += gr * mr[Zr] / 2, nr[Rr] += Xr * mr[Rr] / 2;
+             const Sr = [xr, xr, xr];
+             Sr[Vr] = mr[Vr] + xr, dr(rr, Wr, nr, Sr)
+           }
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L668-L688` → after: `L321-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L321-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L321-L337) · [Before (L668-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L668-L688)

```diff
-     function xs(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.h;
-       const Gs = (0, cs.e)(ws, Ks),
-         Zs = function(ss) {
-           const ws = ss.getItem(bs);
-           return "string" !== typeof ws ? null : ws
-         }(ws),
-         Us = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).getItem(os)
-         }(ws);
-       let Ps;
-       return Ps = null !== Gs && null !== Zs && (0, cs.g)(ws, Ks) && function(ss, ws, Gs) {
-           const ns = (0, us.ac)(ss),
-             cs = (0, us.ac)(ws),
-             Es = (0, us.Wb)(ss),
-             Ks = (0, us.Wb)(ws);
- ... (5 more removed lines; see GitHub link above)
+     function gr(rr, Wr, or, Vr, Zr) {
+       for (let dr = 0; dr < 6; dr++)
+         for (const Rr of [0, 1]) {
+           const [gr, Xr, nr] = [Rr + 2, Rr + 1, (Rr + 3) % 4], Sr = rr.length / 3;
+           for (const [Wr, xr] of [
+               [Rr, Xr],
+               [gr, Xr],
+               [gr, nr],
+               [Rr, nr]
+             ])
+             for (let Rr = 0; Rr < 3; Rr++) {
+               const gr = mr[3 * (4 * dr + Wr) + Rr],
+                 Xr = mr[3 * (4 * dr + xr) + Rr];
+               rr.push((gr + (Xr - gr) * Zr) * Vr / 2 + or[Rr])
+             }
+           for (const rr of xr) Wr.push(Sr + rr)
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L717-L719` → after: `L340-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L340-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L340-L375) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L717-L719)

```diff
-     function Ds() {
-       var ss, ws;
-       return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (ws = navigator.language) && void 0 !== ws ? ws : "none"], "EN-gb"]
+     function Xr(rr, Wr, or) {
+       const mr = [Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2]],
+         xr = [(rr[0] + Wr[0]) / 2, (rr[1] + Wr[1]) / 2, (rr[2] + Wr[2]) / 2],
+         Vr = [];
+       for (let Zr = 0; Zr < 3; Zr++) {
+         const dr = (Zr + 1) % 3,
+           Rr = (Zr + 2) % 3;
+         for (const gr of [rr[dr], Wr[dr]])
+           for (const Xr of [rr[Rr], Wr[Rr]]) {
+             const rr = [0, 0, 0],
+               Wr = [or, or, or];
+             rr[Zr] = xr[Zr], Wr[Zr] = mr[Zr] + or, rr[dr] = gr, rr[Rr] = Xr, Vr.push([rr, Wr])
+           }
+       }
+       return Vr
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L723-L774` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L379-L382) · [Before (L723-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L723-L774)

```diff
-       const zs = (0, us.l)(ws) ? (0, us.o)(ws) : null,
-         Os = ss.isLoggedIn() && void 0 !== (0, ns.b)(cs.j, qs.siteUsed) ? (0, ms.h)() : null,
-         {
-           review: Is
-         } = (0, rs.b)(),
-         es = {
-           cookies: (0, ks.getAllCookiesForGameNameWithVariation)(ws),
-           isMobile: (0, xs.isMobile)(),
-           isUsingCustomGameTexturePack: null !== zs && Fs(zs),
-           generalCookies: {
-             joinDiscord: !!ls.f.getItem("DiscordPressed"),
-             newGo: Ps.e,
-             ...ss.getMetricsCookies(),
-             trafficCode: ys,
-             compliance: xs.compliance
-           },
- ... (36 more removed lines; see GitHub link above)
+       let [dr, Rr, gr] = or, [Xr, nr, Sr] = Vr;
+       const Er = rr.length / 3;
+       for (let xr = 4 * Zr; xr < 4 * Zr + 4; xr++) rr.push(mr[3 * xr] * Xr / 2 + dr, mr[3 * xr + 1] * nr / 2 + Rr, mr[3 * xr + 2] * Sr / 2 + gr);
+       for (const mr of xr) Wr.push(Er + mr)
```

#### 38. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L777` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L385) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L777)

```diff
-   43121: (ss, ws, Gs) => {
+   64069: (rr, Wr, or) => {
```

#### 39. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L779-L780` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L387) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L779-L780)

```diff
-       e: () => xs,
-       i: () => Ps
+       e: () => dr
```

#### 40. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L782-L787` → after: `L389-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L389-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L389-L396) · [Before (L782-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L782-L787)

```diff
-     const us = "ue:",
-       ns = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
-       cs = "[A-Za-z0-9]{1,24}",
-       Es = 15,
-       Ks = new RegExp(`^${cs}$`);
-     new RegExp(`^${us}(${[...ns,"other"].join("|")}):(?:n|k(${cs})|b(0|[1-9][0-9]?)):([01])([01])$`);
+     var mr = or(64064);
+     const xr = 5,
+       Vr = [0, 0, 0],
+       Zr = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
```

#### 41. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L789-L792` → after: `L398-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L398-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L398-L435) · [Before (L789-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L789-L792)

```diff
-     function bs(ss, ws, Gs, cs, bs) {
-       const os = "string" === typeof ss && ns.includes(ss) ? ss : "other";
-       let Zs = "n";
-       return "string" === typeof ws ? Zs = Ks.test(ws) ? `k${ws}` : "n" : "number" === typeof Gs && Number.isInteger(Gs) && Gs >= 0 && Gs <= Es && (Zs = `b${Gs}`), `${us}${os}:${Zs}:${cs?1:0}${bs?1:0}`
+     function dr(rr, Wr, or, dr, Rr, gr) {
+       let [Xr, nr, Sr] = dr;
+       const Er = (Xr + .5 - or[0]) ** 2 + (nr - or[1]) ** 2 + (Sr + .5 - or[2]) ** 2;
+       let Br = null;
+       Er <= gr ** 2 && (Vr[0] = Xr + .5, Vr[1] = nr + Rr, Vr[2] = Sr + .5, Br = Wr.projectWorldPosToViewport(Vr));
+       const Nr = null !== Br && Br.x > -xr && Br.x < 100 + xr && Br.y > -xr && Br.y < 100 + xr;
+       return (0, mr.h)(rr, !Nr), Nr ? (Zr.x = Br.x, Zr.y = Br.y, Zr.distSq = Er, Zr) : null
+     }
+   },
+   40055: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       h: () => Vr
+     });
+     var mr = or(68);
+     class xr {
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L799-L803` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L439-L442) · [Before (L799-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L799-L803)

```diff
-       const ws = ss instanceof Element && ss !== document.body && ss !== document.documentElement && !(0, os.p)(ss) && !ss.closest("#root");
-       return {
-         editable: (0, Zs.e)(ss),
-         outsideView: ws
-       }
+       const [Wr, or] = (0, mr.useState)((() => rr.get()));
+       return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
+         or(rr.get())
+       })))), [rr]), Wr
```

#### 43. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L807-L817` → after: `L453-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L453-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/194.js#L453-L468) · [Before (L807-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/194.js#L807-L817)

```diff
-       return Us ??= function(ss) {
-         try {
-           const {
-             editable: ws,
-             outsideView: Gs
-           } = Ps(ss.target), us = ss;
-           return bs(ss.type, us.code, us.button, ws, Gs)
-         } catch {
-           return bs(null, null, null, !1, !1)
-         }
-       }(ss), Us
+       let Wr = mr.get(rr);
+       return Wr || (Wr = {
+         hidden: rr.hidden,
+         x: NaN,
+         y: NaN
+       }, mr.set(rr, Wr)), Wr
+     }
+ 
+     function Vr(rr, Wr) {
+       const or = xr(rr);
+       or.hidden !== Wr && (or.hidden = Wr, rr.hidden = Wr)
+     }
+ 
+     function Zr(rr, Wr, or) {
+       const mr = xr(rr);
+       mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L3536` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4-L3536)

```diff
-   43153: (ss, ws, Gs) => {
-     function us(ss) {
-       return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
-     }
-     Gs.d(ws, {
-       c: () => us
-     })
-   },
-   43091: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
-     });
-     var us = Gs(25),
-       ns = Gs(2335);
- 
-     function cs(ss) {
- ... (3517 more removed lines; see GitHub link above)
+   40486: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3539` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L7-L12) · [Before (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3539)

```diff
-       f: () => Es
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3541-L3542` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L14-L22) · [Before (L3541-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3541-L3542)

```diff
-     var us = Gs(42395);
-     let ns = !1;
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3545` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L25-L28) · [Before (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3545)

```diff
-       return ns
+       var rr;
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3549-L3652` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L32-L38) · [Before (L3549-L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3549-L3652)

```diff
-       ns = ss, ss ? us.d.setMultiplierType("emoteWheel", 0) : us.d.removeMultiplier("emoteWheel")
-     }
-   },
-   43150: (ss, ws, Gs) => {
-     function us(ss) {
-       return Boolean(ss.Um.useInventory && ss.Um.useFullInventory && ss.JF.Qcs(ss.FY))
-     }
-     Gs.d(ws, {
-       e: () => us
-     })
-   },
-   43062: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => cs,
-       f: () => ns
-     });
- ... (88 more removed lines; see GitHub link above)
+       var Wr;
+       let {
+         show: or
+       } = rr;
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3654-L3734` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L40-L45) · [Before (L3654-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3654-L3734)

```diff
-         null === (ss = Zs.running) || void 0 === ss || ss.stop()
-       }
-       stop() {
-         clearTimeout(this.timer), this.timer = null, Zs.running === this && (Zs.running = null)
-       }
-       schedule() {
-         const ss = Date.now(),
-           ws = this.tries.spacedBy(Es(), ss).nextDueMs() - ss;
-         this.timer = setTimeout(this.check, Math.min(ws, 100))
-       }
-     }
-     Zs.running = null
-   },
-   43065: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => qs,
- ... (65 more removed lines; see GitHub link above)
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3738-L3820` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L50-L51) · [Before (L3738-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3738-L3820)

```diff
-       return ss === (0, bs.i)().mY || (0, bs.e)().client.hasEntity(ss)
-     }(0, cs.onGameReset)(Us)
-   },
-   42062: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => zs,
-       h: () => rs,
-       i: () => ys,
-       m: () => Fs,
-       n: () => Os
-     });
-     var us = Gs(41090),
-       ns = Gs(42067),
-       cs = Gs(431),
-       Es = Gs.n(cs),
-       Ks = Gs(5731);
- ... (67 more removed lines; see GitHub link above)
+       let Wr = Br.get(rr);
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3824-L3908` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L55-L63) · [Before (L3824-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3824-L3908)

```diff
-       var ws, Gs;
-       return 1 / (null !== (ws = null === (Gs = ss.Vo.IEs()) || void 0 === Gs ? void 0 : Gs.projectionMatrix[0]) && void 0 !== ws ? ws : ss.Vo.RY().activeCamera.getProjectionMatrix().m[0])
-     }
- 
-     function Os(ss, ws, Gs) {
-       const us = ss.Vo.IEs(),
-         ns = us ? us.worldMatrix : ss.Vo.RY().activeCamera.getWorldMatrix().m,
-         cs = ss.KU;
-       for (let Es = 0; Es < 3; Es++) ws[Es] = ns[12 + Es] + cs[Es], Gs[Es] = ns[8 + Es];
-       Es().normalize(Gs, Gs)
-     }
- 
-     function Is(ss, ws) {
-       const Gs = ss.KU,
-         us = ss.Vo.IEs(),
-         ns = us ? ms.Hus(us.eye[0], us.eye[1], us.eye[2]) : ss.Vo.camera.globalPosition;
- ... (69 more removed lines; see GitHub link above)
+       let {
+         placement: Wr = "bottom"
+       } = rr;
+       const or = (0, gr.useRef)(null);
+       return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
+         ref: or,
+         id: `clientGameHud-${Wr}`,
+         style: {
+           display: "contents"
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3910-L3960` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L65) · [Before (L3910-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3910-L3960)

```diff
-       }
-   },
-   39975: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => bs
-     });
-     var us = Gs(11514),
-       ns = Gs(8727),
-       cs = Gs(39982);
-     const Es = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       Ks = {
-         seat: "seat_lost",
- ... (35 more removed lines; see GitHub link above)
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3964` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L69) · [Before (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3964)

```diff
-       return "object" === typeof ss && null !== ss ? ss.code : void 0
+       return (0, Rr.h)(Nr(rr))
```

#### 11. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3969` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L73-L78) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3969)

```diff
-       return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Ks.has(ss.code)
+       let {
+         children: Wr,
+         placement: or = "bottom"
+       } = rr;
+       const mr = zr(or);
+       return mr ? (0, Xr.createPortal)(Wr, mr) : null
```

#### 12. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3971` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L80) · [Before (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3971)

```diff
-     let os = 0;
+     const pr = new Rr.d;
```

#### 13. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3974-L3989` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L83-L92) · [Before (L3974-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3974-L3989)

```diff
-       return os++, 1 === os ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
-     }
- 
-     function Us(ss) {
-       var ws;
-       return null !== (ws = Object.keys(ns.b).find((ws => ns.b[ws] === ss))) && void 0 !== ws ? ws : null
-     }
- 
-     function Ps(ss) {
-       return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const xs = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       const rr = (0, Rr.h)(pr);
+       return (0, nr.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === rr ? void 0 : {
+           "--top-hud-floor": `${rr}px`
+         },
+         children: (0, nr.jsx)(Ur, {
+           placement: "topCentre"
+         })
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3992` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L95) · [Before (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3992)

```diff
-   43080: (ss, ws, Gs) => {
+   37380: (rr, Wr, or) => {
```

#### 15. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3994` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L97) · [Before (L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3994)

```diff
-       d: () => Zs
+       b: () => Vr
```

#### 16. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3996-L4002` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L99-L100) · [Before (L3996-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L3996-L4002)

```diff
-     var us = Gs(394),
-       ns = Gs(119),
-       cs = Gs(22),
-       Es = Gs(1583),
-       Ks = Gs(1593),
-       bs = Gs(1817),
-       os = Gs(40365);
+     var mr = or(6273),
+       xr = or(6278);
```

#### 17. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4006-L4007` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L104-L109) · [Before (L4006-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4006-L4007)

```diff
-         Xs: ws,
-         ds: Gs
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
```

#### 18. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4009-L4012` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L111) · [Before (L4009-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4009-L4012)

```diff
-       const Zs = null !== ws && void 0 !== ws ? ws : (0, Ks.b)().gameNameWithVariation;
-       (0, us.B)(Zs) && ((0, os.j)(), (0, Es.Z)((() => {
-         console.log("Received matchmaking order from game server to game", ws), (0, cs.p)("inGameReplay"), (0, bs.navigatePreserveSearch)((0, ns.b)(Zs, null !== Gs && void 0 !== Gs ? Gs : void 0))
-       }), "video_start"))
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 19. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4015` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L114) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4015)

```diff
-   43073: (ss, ws, Gs) => {
+   11231: (rr, Wr, or) => {
```

#### 20. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4017-L4020` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L116-L117) · [Before (L4017-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4017-L4020)

```diff
-       e: () => Zs,
-       g: () => bs,
-       k: () => os,
-       n: () => Us
+       c: () => Vr,
+       f: () => xr
```

#### 21. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4022-L4064` → after: `L119-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L119-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L119-L132) · [Before (L4022-L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4022-L4064)

```diff
-     var us = Gs(2309),
-       ns = Gs(25),
-       cs = Gs(1618),
-       Es = Gs(1449);
-     const Ks = new Map;
- 
-     function bs(ss, ws) {
-       ns.j.bo("newUiRequest", {
-         id: ss,
-         clientParameters: ws
-       }, !0)
-     }
- 
-     function os(ss) {
-       ns.j.bo("removeUiRequest", ss, !0);
-       const ws = Ks.get(ss);
- ... (27 more removed lines; see GitHub link above)
+     let mr = null;
+     const xr = function(rr) {
+         const Wr = {
+           cycle: rr,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return mr = Wr, () => {
+           mr === Wr && (mr = null)
+         }
+       },
+       Vr = () => {
+         var rr;
+         return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4066-L4071` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L134-L136) · [Before (L4066-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4066-L4071)

```diff
-   39982: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Es,
-       d: () => os,
-       h: () => Ks,
-       l: () => cs
+   66473: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       Smp2OnboardingUi: () => Nr
```

#### 23. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4073-L4074` → after: `L138-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L138-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L138-L149) · [Before (L4073-L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4073-L4074)

```diff
-     var us = Gs(838),
-       ns = Gs(3084);
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(64103),
+       dr = or(25),
+       Rr = or(40486),
+       gr = or(3732),
+       Xr = or(2439),
+       nr = or(4869),
+       Sr = or(20),
+       Er = or(64100),
+       Br = or(1425);
```

#### 24. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4077-L4087` → after: `L152-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L152-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L152-L208) · [Before (L4077-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4077-L4087)

```diff
-       const ws = ss.endsWith(us.n);
-       return {
-         text: (ws ? ss.slice(0, -us.n.length) : ss) || null,
-         dropsCache: ws
-       }
-     }
-     const Es = "Either your internet isn't working or this is a bug.";
- 
-     function Ks(ss, ws) {
-       const Gs = os(ss);
-       return null !== Gs.name && "" === us.e[Gs.name].text && null !== ws ? ws : Gs.reason
+       let {
+         store: Wr
+       } = rr;
+       const or = function(rr) {
+           const [Wr, or] = (0, mr.useState)((() => rr.get()));
+           return (0, mr.useEffect)((() => {
+             const Wr = dr.l.subscribe(Er.d, (rr => {
+               or(rr)
+             }));
+             return or(rr.get()), () => {
+               dr.l.unsubscribe(Wr)
+             }
+           }), [rr]), Wr
+         }(Wr),
+         xr = (0, nr.d)(),
+         {
+ ... (41 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4092-L4114` → after: `L212-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L212-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L212-L247) · [Before (L4092-L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4092-L4114)

```diff
-       var ws;
-       let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const cs = null !== (ws = Object.keys(us.e).find((ws => us.e[ws].code === ss))) && void 0 !== ws ? ws : null;
-       if (null === cs) return {
-         code: ss,
-         name: cs,
-         reason: null !== Gs && void 0 !== Gs ? Gs : `${Es}\nCode: ${ss}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: Ks,
-         canReconnect: os = !1
-       } = us.e[cs], Zs = ss === us.e.outdatedVersion.code || ss === us.e.loadRecaptchaError.code;
-       return {
- ... (7 more removed lines; see GitHub link above)
+       let {
+         path: Wr
+       } = rr;
+       const or = Wr.steps[Wr.step],
+         mr = (0, Zr.h)(or);
+       return (0, Br.jsxs)("div", {
+         className: "Smp2PathCard",
+         children: [(0, Br.jsx)("span", {
+           className: "Smp2PathTitle",
+           children: Wr.title
+         }), (0, Br.jsx)("div", {
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: Wr.steps.map(((rr, or) => (0, Br.jsx)("span", {
+             className: Vr()("Smp2PathSegment", {
+               Filled: or < Wr.step,
+ ... (20 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4117` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L250) · [Before (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4117)

```diff
-   43068: (ss, ws, Gs) => {
+   40055: (rr, Wr, or) => {
```

#### 27. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4119` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L252-L253) · [Before (L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4119)

```diff
-       b: () => us
+       d: () => xr,
+       h: () => Vr
```

#### 28. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4123` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L258) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4123)

```diff
-         this.members = new Map
+         this.value = null, this.listeners = new Set
```

#### 29. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4125-L4152` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L260-L263) · [Before (L4125-L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4125-L4152)

```diff
-       apply(ss) {
-         const ws = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const us of ss.dc) {
-           let ss = this.members.get(us.sE);
-           if (ss || (ss = {
-               name: null,
-               settings: {}
-             }, this.members.set(us.sE, ss), ws.added.push(us.sE)), null !== us.wE && (ss.name = us.wE), null !== us.GE || us.uE.length > 0) {
-             const Gs = null === us.GE ? {} : JSON.parse(us.GE);
-             Object.assign(ss.settings, Gs);
-             for (const ws of us.uE) delete ss.settings[ws], Gs[ws] = void 0;
-             ws.settingChanges.push({
- ... (12 more removed lines; see GitHub link above)
+       set(rr) {
+         if (rr !== this.value) {
+           this.value = rr;
+           for (const rr of this.listeners) rr()
```

#### 30. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4156-L4168` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L266-L269) · [Before (L4156-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4156-L4168)

```diff
-       has(ss) {
-         return this.members.has(ss)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(ss) {
-         var ws, Gs;
-         return null !== (ws = null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : void 0
-       }
-       getSettings(ss) {
-         var ws;
-         return null === (ws = this.members.get(ss)) || void 0 === ws ? void 0 : ws.settings
+       claim(rr) {
+         return this.set(rr), () => {
+           this.value === rr && this.set(null)
+         }
```

#### 31. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4170-L4172` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L271-L272) · [Before (L4170-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4170-L4172)

```diff
-       getSetting(ss, ws) {
-         var Gs;
-         return null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.settings[ws]
+       get() {
+         return this.value
```

#### 32. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4174-L4175` → after: `L274-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L274-L277) · [Before (L4174-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4174-L4175)

```diff
-       clear() {
-         this.members.clear()
+       subscribe(rr) {
+         return this.listeners.add(rr), () => {
+           this.listeners.delete(rr)
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4187-L4191` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/195.js#L282-L285) · [Before (L4187-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/195.js#L4187-L4191)

```diff
-       const ws = ss.type;
-       return {
-         type: ws,
-         params: ss[ws]
-       }
+       const [Wr, or] = (0, mr.useState)((() => rr.get()));
+       return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
+         or(rr.get())
+       })))), [rr]), Wr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   37462: (ss, ws, Gs) => {
+   11290: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L6-L9)

```diff
-       e: () => hs,
-       i: () => Ss,
-       l: () => Rs,
-       m: () => ts
+       c: () => Zr
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L11-L107` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L8-L10) · [Before (L11-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L11-L107)

```diff
-     var us = Gs(67),
-       ns = Gs(405),
-       cs = Gs(3882),
-       Es = Gs(1733),
-       Ks = Gs(1656),
-       bs = Gs(1389),
-       os = Gs(22),
-       Zs = Gs(37471),
-       Us = Gs(37480),
-       Ps = Gs(37516);
-     const xs = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function qs(ss, ws) {
-       const Gs = 0 === ss.kills ? null : ws(1 === ss.kills && ss.finalKill ? "postMatch:potgFinalKill" : xs[Math.min(ss.kills, xs.length - 1)]);
-       if (0 === ss.beds) return null !== Gs && void 0 !== Gs ? Gs : "";
-       if (null === Gs) return 1 === ss.beds ? ws("postMatch:potgBedBreak") : ws("postMatch:potgBedBreaks", {
- ... (81 more removed lines; see GitHub link above)
+     var mr = or(11297),
+       xr = or(699),
+       Vr = or(773);
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L110-L111` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L13-L22) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L110-L111)

```diff
-       Is = ss;
-       for (const ws of es) ws()
+       var Wr, or;
+       if ((0, xr.E)(rr)) return !0;
+       const Zr = null !== (Wr = null === (or = Vr.siteUsedData[Vr.siteUsed]) || void 0 === or ? void 0 : or.adConfig.showRewardedAds) && void 0 !== Wr && Wr;
+       for (const xr in rr) {
+         const Wr = rr[xr];
+         if (null !== Wr && void 0 !== Wr && Wr.items)
+           for (const rr in Wr.items)
+             if ((0, mr.e)(Wr.items[rr], Zr)) return !1
+       }
+       return !0
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L113-L179` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L24-L36) · [Before (L113-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L113-L179)

```diff
- 
-     function Hs() {
-       const ss = ts(),
-         ws = function() {
-           const [ss, ws] = (0, us.useState)(Is);
-           return (0, us.useEffect)((() => {
-             const ss = () => {
-               ws(Is)
-             };
-             return es.add(ss), ss(), () => {
-               es.delete(ss)
-             }
-           }), []), ss
-         }(),
-         Gs = (0, ks.j)(),
-         ns = (0, Zs.b)(),
- ... (51 more removed lines; see GitHub link above)
+   },
+   63730: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       getClientGameLeaderboardKey: () => mr.r,
+       getClientGameMapKey: () => mr.s,
+       shopIsEmpty: () => xr.c
+     });
+     var mr = or(3976),
+       xr = or(11290)
+   },
+   11297: (rr, Wr, or) => {
+     function mr(rr, Wr) {
+       return !rr.hidden && (Wr || !rr.isRewardedAd)
```

#### 6. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L183-L292` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L40) · [Before (L183-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L183-L292)

```diff
-       let {
-         offer: ws,
-         close: Gs,
-         escHint: us = !1
-       } = ss;
-       const {
-         t: ns
-       } = (0, bs.B)(), cs = (0, Qs.k)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
-         isTouchScreen: Zs
-       } = (0, os.t)(["isTouchScreen"]);
-       return (0, Os.jsxs)("div", {
-         className: "MatchReplayCard",
-         children: [null !== ws.play && (0, Os.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, Os.jsx)("div", {
-             className: "MatchReplayCardTitle SmallTextBold",
- ... (94 more removed lines; see GitHub link above)
+       return "object" === typeof rr ? rr.option : rr
```

#### 7. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L296-L302` → after: `L44-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L44-L50) · [Before (L296-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L296-L302)

```diff
-       Us = ss, Ps = ws, cs.e.set({
-         isUiHiddenByPostMatch: ss > 0
-       });
-       const Gs = ss + ws > 0;
-       Gs !== Es && (Es = Gs, Ks.forEach((ss => {
-         ss(Gs)
-       })))
+       var or;
+       if ("dropdown" === (null === (or = rr.userInput) || void 0 === or ? void 0 : or.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
+         for (const or of rr.userInput.dropdownOptions)
+           if (xr(or) === Wr) return "object" === typeof or ? or.cost : rr.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Wr)
+       }
+       return rr.cost
```

#### 8. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L327-L331` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L55-L56) · [Before (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L327-L331)

```diff
-       console.error(ws), us.NotificationProvider.showAlertPopup({
-         title: ss,
-         subtitle: null !== (cs = (0, ns.n)(ws)) && void 0 !== cs ? cs : Gs,
-         confirmText: "OK"
-       })
+       const xr = null !== (mr = or.excludedPlayers) && void 0 !== mr ? mr : [Wr];
+       return rr.filter((rr => !xr.includes(rr)))
```

#### 9. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L341-L696` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L60-L61) · [Before (L341-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L341-L696)

```diff
-       f: () => Us,
-       i: () => xs
-     });
-     var us = Gs(67),
-       ns = Gs(2309),
-       cs = Gs(37492),
-       Es = Gs(418);
-     const Ks = "Someone";
-     class bs {
-       constructor(ss, ws) {
-         this.found = ss, this.scope = ws, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ss.me, this.myTeam = null === ss.me ? void 0 : ss.teams.get(ss.me), this.subject = ss.ownRecording || "me" === ws ? ss.me : null
-       }
-       shows(ss) {
-         const {
-           me: ws,
-           myTeam: Gs
- ... (340 more removed lines; see GitHub link above)
+       c: () => xr,
+       d: () => Zr,
```

#### 10. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L698-L949` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/196.js#L63) · [Before (L698-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/196.js#L698-L949)

```diff
-     });
-     var us = Gs(6339),
-       ns = Gs(6342);
- 
-     function cs(ss) {
-       let {
-         children: ws,
-         showing: Gs,
-         globallyUniqueKey: cs,
-         alwaysMountChildren: Es = !1,
-         doGameplayStartStopOnShow: Ks = !0,
-         keepsMovement: bs = !1
-       } = ss;
-       return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
-     }
-   },
- ... (236 more removed lines; see GitHub link above)
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L2)

```diff
- export const ids = [197, 259];
+ export const ids = [197];
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L14090` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L4-L18) · [Before (L4-L14090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L4-L14090)

```diff
-   37139: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       EverythingMenu: () => eU
-     });
-     var us = Gs(67),
-       ns = Gs(81),
-       cs = Gs(1294),
-       Es = Gs.n(cs),
-       Ks = Gs(1656),
-       bs = Gs(1389),
-       os = Gs(2516),
-       Zs = Gs(1733),
-       Us = Gs(1307),
-       Ps = Gs(1481);
- 
-     function xs(ss) {
- ... (14071 more removed lines; see GitHub link above)
+   43462: (rr, Wr, or) => {
+     var mr = {
+       "./cape_cow_cream.png": 30550,
+       "./cape_cow_normal.png": 30557,
+       "./cape_creator_level1.png": 30560,
+       "./cape_creator_level2.png": 30564,
+       "./cape_creator_level3.png": 30569,
+       "./cape_gift.png": 30576,
+       "./cape_none.png": 30580,
+       "./cape_pig.png": 30585,
+       "./cape_sheep.png": 30587,
+       "./cape_super.png": 30594,
+       "./cape_super_inverted.png": 30596,
+       "./cape_youtuber.png": 30604
+     };
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14093-L14097` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L21-L22) · [Before (L14093-L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14093-L14097)

```diff
-       for (const ws of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${os}})`, "gi"))) {
-         const ss = Ms(qs(ws[1], bs));
-         if (ss) return ss
-       }
-       return null
+       var Wr = Vr(rr);
+       return or(Wr)
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14101-L14228` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L26-L28) · [Before (L14101-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14101-L14228)

```diff
-       if (!ss || ss.length !== bs || Us(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
-       const ws = ss[0],
-         Gs = {
-           ...us.g,
-           style: 1 & ws ? "shapes" : "classic"
-         };
-       cs.forEach(((ss, us) => {
-         Gs[ss] = 0 !== (ws & 1 << us + 1)
-       }));
-       let ns = 1;
-       for (const us of Ks) Gs[us] = ss[ns] << 16 | ss[ns + 1] << 8 | ss[ns + 2], ns += 3;
-       for (const cs of Es) {
-         const {
-           min: ws,
-           step: Es
-         } = us.e[cs];
- ... (112 more removed lines; see GitHub link above)
+       if (!or.o(mr, rr)) {
+         var Wr = new Error("Cannot find module '" + rr + "'");
+         throw Wr.code = "MODULE_NOT_FOUND", Wr
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14231-L14248` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L32-L34) · [Before (L14231-L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14231-L14248)

```diff
- 
-     function Ks(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(ns).every((us => Gs.includes(us) || ss[us] === ws[us]))
-     }
- 
-     function bs(ss) {
-       return Ks(ss, ns)
-     }
- 
-     function os(ss) {
-       return `#${ss.toString(16).padStart(6,"0")}`
-     }
- 
-     function Zs(ss) {
-       const ws = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
- ... (2 more removed lines; see GitHub link above)
+     xr.keys = function() {
+       return Object.keys(mr)
+     }, xr.resolve = Vr, rr.exports = xr, xr.id = 43462
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14250-L14273` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L36) · [Before (L14250-L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14250-L14273)

```diff
-   37271: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Zs,
-       g: () => Us,
-       i: () => Ps,
-       m: () => xs
-     });
-     var us = Gs(67),
-       ns = Gs(41),
-       cs = Gs(37267),
-       Es = Gs(37246);
-     const Ks = "crosshairCode";
-     let bs = null;
-     const os = new Set;
- 
-     function Zs() {
- ... (8 more removed lines; see GitHub link above)
+   43450: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14275-L14276` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L38) · [Before (L14275-L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14275-L14276)

```diff
-       bs = ss, (0, Es.q)(ss) ? ns.f.removeItem(Ks) : ns.f.setItem(Ks, (0, cs.g)(ss));
-       for (const ws of os) ws()
+       return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14280-L14281` → after: `L42-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L42-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L42-L60) · [Before (L14280-L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14280-L14281)

```diff
-       return os.add(ss), () => {
-         os.delete(ss)
+       const Wr = rr.particles;
+       return {
+         opts: {
+           texture: Wr.texture,
+           capacity: Wr.capacity,
+           minLifeTime: Wr.minLifeTime,
+           maxLifeTime: Wr.maxLifeTime,
+           minSize: Wr.minSize,
+           maxSize: Wr.maxSize,
+           minEmitPower: Wr.minEmitPower,
+           maxEmitPower: Wr.maxEmitPower,
+           emitRate: Wr.emitRate,
+           gravity: mr(Wr.gravity),
+           dir1: mr(Wr.dir1),
+           dir2: mr(Wr.dir2),
+           colorGradients: Wr.colorGradients,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14297-L14353` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L64-L65) · [Before (L14297-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14297-L14353)

```diff
-       d: () => ns,
-       h: () => Es,
-       k: () => cs
-     });
-     var us = Gs(67);
-     const ns = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(ss) {
-         var ws;
-         return null !== (ws = this.inFlight.get(ss)) && void 0 !== ws ? ws : 0
-       }
-       setInFlight(ss, ws) {
-         this.getInFlight(ss) !== ws && (this.inFlight.set(ss, ws), this.notify())
-       }
- ... (41 more removed lines; see GitHub link above)
+       c: () => xr
+     })
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14355` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/197.js#L67) · [Before (L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/197.js#L14355)

```diff
-   37283: (ss, ws, Gs) => {
+   43442: (rr, Wr, or) => {
```
