# Changed — Bundle Modifications Report (Part 004 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `4 / 73` (**269** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (426 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 232. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7041-L7056` → after: `L21378-L21394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21378-L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21378-L21394) · [Before (L7041-L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7041-L7056)

```diff
-     async function Kc(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const rx = await Oc(xx, Hx, Ox),
-         Kx = RK(xx);
-       if ("unsafe" !== rx || Kx === xx) return {
-         safety: rx,
-         request: xx
-       };
-       const hx = await Oc(Kx, Hx, !0);
-       return "unchecked" === hx ? {
-         safety: rx,
-         request: xx
-       } : {
-         safety: hx,
-         request: Kx
-       }
+ 
+     function ke(ee) {
+       let {
+         ownedSchematics: Me,
+         currentWorldSchematicId: Pe,
+         onClose: Be
+       } = ee;
+       fe.NotificationProvider.showCustomPopup({
+         body: ee => (0, ge.jsx)(Ke, {
+           ownedSchematics: Me,
+           currentWorldSchematicId: Pe,
+           onClose: ee
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Be,
+         unlockPointerKey: "schematicListPopup"
+ ... (1 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7058-L7060` → after: `L21396-L21419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21396-L21419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21396-L21419) · [Before (L7058-L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7058-L7060)

```diff
-     var hc = Ox(29),
-       cc = Ox(39199);
-     const Jc = "aiHelperDataSharing";
+   },
+   39398: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => re,
+       i: () => Se
+     });
+     var Be = Pe(3285),
+       fe = Pe(1697),
+       Ee = Pe(59),
+       Ne = Pe(7631),
+       Qe = Pe(3138),
+       Fe = Pe(1465),
+       ge = Pe(2269),
+       Ue = Pe(2242),
+       Ke = Pe(1702),
+       ke = Pe(1355),
+ ... (8 more added lines; see GitHub link above)
```

#### 234. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7063-L7099` → after: `L21422-L21428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21422-L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21422-L21428) · [Before (L7063-L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7063-L7099)

```diff
-       const xx = hc.g.getItem(Jc);
-       return null !== xx && "object" === typeof xx ? xx : {}
-     }
-     const Sc = new class {
-       constructor() {
-         this.player = null, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = xx => (this.listen(), this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
-         })
-       }
-       get() {
-         var xx, Hx;
-         return null === this.player ? null : null !== (xx = null !== (Hx = this.unsaved.get(this.player)) && void 0 !== Hx ? Hx : tc()[this.player]) && void 0 !== xx ? xx : null
-       }
-       getPlayer() {
-         return this.player
-       }
- ... (21 more removed lines; see GitHub link above)
+       const {
+         t: ee
+       } = (0, ke.A)(), [Me, Pe] = (0, Ee.useState)(!1), [de, re] = (0, Ee.useState)(null), [De, be] = (0, Ee.useState)(1), [ve, ne] = (0, Ee.useState)(!1), [Ae, ae] = (0, Ee.useState)(!1), oe = (0, Ee.useRef)(0), we = (0, Ee.useRef)(!1), Je = (0, Ee.useRef)(!1), Xe = (0, Ee.useRe … [truncated]
+ 
+       function Ge() {
+         const ee = null !== de && void 0 !== de ? de : "Rested Speed";
+         ge.gameBridge.send("wakeUp", Ae ? ee : null), le.current = null, Pe(!1), re(null), be(1), ne(!1), ae(!1)
```

#### 235. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7101-L7102` → after: `L21430-L21432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21430-L21432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21430-L21432) · [Before (L7101-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7101-L7102)

```diff
-       notify() {
-         for (const xx of this.listeners) xx()
+ 
+       function Ve() {
+         return !ve && (Ge(), !0)
```

#### 236. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7104` → after: `L21434-L21582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21434-L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21434-L21582) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7104)

```diff
-     };
+       return (0, fe.h)("PlayerPhysicsTypeUpdate", (ee => {
+         ee !== le.current && (le.current = ee, ee === Ne.o.SLEEPING ? (Je.current || (oe.current = ge.gameBridge.lookup("cameraZoom", null), Je.current = !0), we.current = !0, ge.gameBridge.send("setCameraZoom", 3), Pe(!0), be(function() {
+           for (const ee of ge.gameBridge.lookup("blocksStandingOn", null)) {
+             if (ie.b.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
+             if (ie.b.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
+             if (ie.b.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
+           }
+           return 1
+         }())) : (Je.current = !1, Pe(!1), re(null), be(1)))
+       })), (0, Ee.useEffect)((() => () => {
+         (0, Fe.v)(Se)
+       }), []), (0, Ee.useEffect)((() => {
+         Me ? (0, Fe.y)(Se) : ((0, Fe.v)(Se), we.current && (ge.gameBridge.send("setCameraZoom", oe.current), we.current = !1))
+       }), [Me]), (0, ue.y)("overlay", Xe, Ve, Me), (0, Ze.jsx)(Be.d, {
+         className: "SleepingOverlay",
+         "data-camera-keeper": "",
+ ... (133 more added lines; see GitHub link above)
```

#### 237. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7106-L7110` → after: `L21584-L21586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21584-L21586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21584-L21586) · [Before (L7106-L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7106-L7110)

```diff
-       oc = !1;
-     const ic = 4e5,
-       Xc = 6e4,
-       Ic = 12,
-       jc = 9e5;
+       Re = null,
+       ue = [];
+     const Ze = 2;
```

#### 238. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7112-L7117` → after: `L21588-L21603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21588-L21603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21588-L21603) · [Before (L7112-L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7112-L7117)

```diff
-     function Nc(xx, Hx) {
-       if (xx.length <= Hx) return xx;
-       const Ox = `\n[... ${xx.length-Hx} more characters cut]`;
-       let rx = Math.max(0, Hx - Ox.length);
-       const Kx = xx.charCodeAt(rx - 1);
-       return Kx >= 55296 && Kx <= 56319 && rx--, xx.slice(0, rx) + Ox
+     function Se(ee) {
+       const Me = "combat" === ee.kind || "explosion" === ee.kind,
+         Pe = null !== Re && null !== ee.writtenAngle && function(ee, Me, Pe, Be) {
+           const fe = Me.width / 3.8,
+             Ee = (Be ? .7 : .35) * fe + 1,
+             Ne = (Be ? .175 : .1) * fe + 1,
+             Qe = Me.width / 2 - Ne,
+             Fe = Math.sin(ee),
+             ge = Math.cos(ee),
+             Ue = Me.left + Me.width / 2 + Fe * Qe,
+             Ke = Me.top + Me.height / 2 - ge * Qe,
+             ke = Math.abs(ge) * Ee + Math.abs(Fe) * Ne,
+             ie = Math.abs(Fe) * Ee + Math.abs(ge) * Ne;
+           return Pe.some((ee => Ue + ke > ee.left - Ze && Ue - ke < ee.right + Ze && Ke + ie > ee.top - Ze && Ke - ie < ee.bottom + Ze))
+         }(ee.writtenAngle, Re, ue, Me);
+       Pe !== ee.away && ee.ZH && (ee.away = Pe, ee.ZH.classList.toggle("SoundCueAway", Pe))
```

#### 239. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7119-L7120` → after: `L21605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21605) · [Before (L7119-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7119-L7120)

```diff
-     var Ac = Ox(737),
-       fc = Ox(5438);
+     let re = 0;
```

#### 240. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7124-L7128` → after: `L21609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21609) · [Before (L7124-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7124-L7128)

```diff
-       return "system" === (null === (Hx = xx[0]) || void 0 === Hx ? void 0 : Hx.role) ? function(xx) {
-         let Hx = 2166136261;
-         for (let Ox = 0; Ox < xx.length; Ox++) Hx ^= xx.charCodeAt(Ox), Hx = Math.imul(Hx, 16777619);
-         return (Hx >>> 0).toString(16).padStart(8, "0")
-       }(xx[0].content.split("\n\n## ")[0]) : ""
+       clearTimeout(ee.timeout), null === (Me = ee.fade) || void 0 === Me || Me.cancel(), ee.fade = null, ee.kind = null, ee.writtenAngle = null, ee.away = !1, ee.ZH && (ee.ZH.className = "SoundCue SoundCueIdle", ee.ZH.style.rotate = "")
```

#### 241. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7131-L7145` → after: `L21612-L21635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21612-L21635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21612-L21635) · [Before (L7131-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7131-L7145)

```diff
-     function ac(xx, Hx, Ox) {
-       const rx = (Kx = Hx.input, JSON.stringify({
-         ...Kx,
-         prefabs: void 0
-       }));
-       var Kx;
-       return rx.length > ic ? null : {
-         sentAt: Date.now(),
-         chatId: xx,
-         responder: Hx.responder,
-         promptVersion: Hx.promptVersion,
-         clientVersion: String(Ac.c),
-         request: rx,
-         responses: [Pc(Ox)]
-       }
+     function De(ee, Me) {
+       var Pe, Be, fe;
+       const Ee = performance.now();
+       if (Math.abs((0, Ne.D)(re, Me)) < ke || Ee - (null !== (Pe = ie.get(ee)) && void 0 !== Pe ? Pe : -1 / 0) < 250) return;
+       ie.set(ee, Ee), null === (Be = Oe) || void 0 === Be || Be();
+       const Qe = function(ee, Me) {
+           const Pe = me.find((Pe => Pe.kind === ee && Math.abs((0, Ne.D)(Pe.direction, Me)) < de));
+           if (Pe) return Pe;
+           return me.find((ee => null === ee.kind)) || me.reduce(((ee, Me) => Me.shownAt < ee.shownAt ? Me : ee))
+         }(ee, Me),
+         Fe = Qe.ZH;
+       Fe && (clearTimeout(Qe.timeout), null === (fe = Qe.fade) || void 0 === fe || fe.cancel(), Qe.kind = ee, Qe.direction = Me, Qe.shownAt = Ee, Fe.className = `SoundCue SoundCue-${ee}`, Qe.away = !1, be(Qe, re), Se(Qe), Qe.fade = Fe.animate([{
+         opacity: 1
+       }, {
+         opacity: 1,
+         offset: .5
+ ... (8 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7148-L7186` → after: `L21638-L21640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21638-L21640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21638-L21640) · [Before (L7148-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7148-L7186)

```diff
-     function Pc(xx) {
-       return {
-         model: xx.model,
-         text: Nc(xx.text, Xc)
-       }
-     }
-     class zc {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uc;
-         this.bo = xx, this.chatId = (0, fc.d)(12), this.open = new Map
-       }
-       requestStarted(xx, Hx) {
-         const Ox = this.open.get(xx);
-         Ox && (clearTimeout(Ox.timer), Hx || (this.open.delete(xx), this.send(Ox.bo)))
-       }
-       answered(xx, Hx, Ox) {
- ... (23 more removed lines; see GitHub link above)
+     function be(ee, Me) {
+       const Pe = ee.direction - Me;
+       Pe !== ee.writtenAngle && ee.ZH && (ee.writtenAngle = Pe, ee.ZH.style.rotate = `${Pe}rad`, Se(ee))
```

#### 243. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7193-L7211` → after: `L21644-L21645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21644-L21645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21644-L21645) · [Before (L7193-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7193-L7211)

```diff
-       (async () => {
-         const Hx = await Sc.refresh(),
-           Ox = Sc.getPlayer();
-         "yes" === Hx ? await Gc([xx]) : null === Hx && null !== Ox && function(xx, Hx) {
-           Fc || (Fc = !0, Sc.subscribe(dc));
-           Wc.push({
-             player: xx,
-             bo: Hx
-           }), Wc.length > Yc && Wc.shift()
-         }(Ox, xx)
-       })()
-     }
- 
-     function dc() {
-       const xx = Sc.get();
-       if (null === xx) return;
- ... (3 more removed lines; see GitHub link above)
+       re = ee;
+       for (const Me of me) null !== Me.kind && be(Me, ee)
```

#### 244. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7213-L7215` → after: `L21647-L21688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21647-L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21647-L21688) · [Before (L7213-L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7213-L7215)

```diff
-     async function Gc(xx) {
-       const Hx = Promise.resolve().then((() => Ox(54862)));
-       for (const Ox of xx) try {
+     const ne = (0, Be.memo)((function() {
+         const ee = (0, Be.useRef)(null);
+         return (0, Be.useEffect)((() => {
+           const Me = ee.current,
+             Pe = () => {
+               const {
+                 anywhere: ee,
+                 boxes: Pe
+               } = (0, Fe.e)();
+               Me.classList.toggle("SoundDirectionsHidden", ee), Re = Me.getBoundingClientRect(), ue = Pe;
+               for (const Me of me) Se(Me)
+             };
+           let Be = 0;
+           const fe = () => {
+             cancelAnimationFrame(Be), Be = requestAnimationFrame((() => {
+               Be = requestAnimationFrame(Pe)
+ ... (26 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7217-L7268` → after: `L21690-L21711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21690-L21711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21690-L21711) · [Before (L7217-L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7217-L7268)

```diff
-           postToGameServer: xx
-         } = await Hx;
-         await xx("/ai-helper/turn", Ox)
-       } catch (rx) {
-         console.warn("AI Helper: couldn't share a turn", rx)
-       }
-     }
-     var bc = Ox(409),
-       Mc = Ox(170);
-     const Qc = {
-         openrouter: {
-           id: "openrouter",
-           name: "OpenRouter",
-           shortName: "OpenRouter",
-           baseUrl: "https://openrouter.ai/api/v1",
-           keyPage: "https://openrouter.ai/settings/keys"
- ... (36 more removed lines; see GitHub link above)
+           clientEscMenuOptions: ee
+         } = (0, fe.o)(["clientEscMenuOptions"]);
+         return ee.showSoundDirections ? (0, Ke.jsxs)(Ke.Fragment, {
+           children: [(0, Ke.jsx)(ne, {}), (0, Ke.jsx)(ae, {})]
+         }) : null
+       })),
+       ae = (0, Be.memo)((function() {
+         const [ee, Me] = (0, Be.useState)((() => {
+           var ee;
+           return null === (ee = ge.gameBridge.latest("localPlayerAlive")) || void 0 === ee || ee
+         }));
+         return (0, Ue.b)("localPlayerAliveSet", Me), (0, Fe.f)(!ee), null
+       }))
+   },
+   6061: (ee, Me, Pe) => {
+     Pe.d(Me, {
+ ... (6 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7271` → after: `L21714-L21734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21714-L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21714-L21734) · [Before (L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7271)

```diff
-       return xx.startsWith("sk-or-") ? "openrouter" : xx.startsWith("sk-ant-") ? "anthropic" : xx.startsWith("AIza") ? "gemini" : xx.startsWith("sk-") ? "openai" : null
+       let {
+         columns: Me,
+         rows: Pe,
+         getRowKey: fe,
+         renderRow: Qe,
+         className: Fe
+       } = ee;
+       return (0, Ne.jsxs)("table", {
+         className: Ee()("Table", Fe),
+         children: [(0, Ne.jsx)("thead", {
+           children: (0, Ne.jsx)("tr", {
+             children: Me.map((ee => (0, Ne.jsx)("th", {
+               children: ee.header
+             }, ee.key)))
+           })
+         }), (0, Ne.jsx)("tbody", {
+ ... (5 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7275-L7282` → after: `L21757-L21760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21757-L21760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21757-L21760) · [Before (L7275-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7275-L7282)

```diff
-       let Hx;
-       try {
-         Hx = new URL(xx.trim())
-       } catch {
-         return null
-       }
-       const Ox = "localhost" === Hx.hostname || "127.0.0.1" === Hx.hostname;
-       return "https:" !== Hx.protocol && ("http:" !== Hx.protocol || !Ox) || Hx.username || Hx.password || Hx.search ? null : `${Hx.origin}${Hx.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+       const [Me, Pe] = (0, Ee.useState)((() => (0, ke.o)(ee)));
+       return (0, Ee.useEffect)((() => (Pe((0, ke.o)(ee)), (0, ke.O)((() => {
+         Pe((0, ke.o)(ee))
+       })))), [ee]), Me
```

#### 248. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7286-L7292` → after: `L21764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21764) · [Before (L7286-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7286-L7292)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       return "custom" === xx && Hx ? new URL(Hx).host : Ox ? Qc[xx].shortName : Qc[xx].name
-     }
-     class Ec extends Error {
-       constructor(xx, Hx, Ox, rx) {
-         super(`AI key request: ${xx}`), this.problem = xx, this.retryAfterMs = Hx, this.status = Ox, this.detail = rx
-       }
+       "function" === typeof ee ? ee(Me) : ee && (ee.current = Me)
```

#### 249. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7295-L7296` → after: `L21767-L21774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21767-L21774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21767-L21774) · [Before (L7295-L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7295-L7296)

```diff
-     function Rc(xx, Hx) {
-       return ("" === Hx ? xx : xx.split(Hx).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+     function Oe(ee) {
+       let {
+         tutorial: Me,
+         step: Pe,
+         enabled: Be = !0
+       } = ee;
+       const fe = de(Me);
+       return Be && fe === Pe
```

#### 250. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7300-L7318` → after: `L21778-L21780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21778-L21780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21778-L21780) · [Before (L7300-L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7300-L7318)

```diff
-       const Ox = "custom" === Hx ? "That server" : Qc[Hx].shortName;
-       switch (xx) {
-         case "badKey":
-           return `${Ox} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-         case "busy":
-           return "Too many requests right now. Wait a minute and try again.";
-         case "noModel":
-           return `${Ox} can't find that model. Check its name.`;
-         case "unreachable":
-           return "anthropic" === Hx ? "Claude didn't accept your key: check it, or make a new one." : "custom" === Hx ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollam … [truncated]
-         case "noCredit":
-           return "custom" === Hx ? "That server stopped your key for now: it has used all it can." : `${Ox} stopped your key for now: it has used all it can. Check it on ${Ox}'s website.`;
-         case "blocked":
-           return `${Ox} doesn't work from where you are.`;
-         case "timeout":
-           return "That took too long. Try again.";
- ... (3 more removed lines; see GitHub link above)
+       const Pe = (0, ke.r)(ee),
+         Be = Pe.indexOf(Me);
+       return !Pe.slice(Be + 1).some((Me => (0, ke.A)(ee, Me)))
```

#### 251. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7321-L7388` → after: `L21783-L21798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21783-L21798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21783-L21798) · [Before (L7321-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7321-L7388)

```diff
-     function qc(xx) {
-       var Hx;
-       const Ox = xx.at(-1);
-       if (!Ox || null !== iO(Ox.name, Ox.args) || function(xx) {
-           try {
-             return JSON.parse(xx), !0
-           } catch {
-             return !1
-           }
-         }(Ox.args)) return;
-       const rx = null === (Hx = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(Ox.args)) || void 0 === Hx ? void 0 : Hx[1];
-       return {
-         name: Ox.name || "write_file",
-         path: rx
-       }
-     }
- ... (52 more removed lines; see GitHub link above)
+     function ue(ee, Me, Pe, Be) {
+       let {
+         tutorial: fe,
+         step: Ee,
+         waitForClick: Ne = !1,
+         onPrevious: Qe
+       } = ee;
+       const Fe = Me && (0, ke.x)(fe, Ee),
+         ge = Me && !Re(fe, Ee),
+         Ke = Ne ? Be : Pe;
+       let ie = null;
+       Fe ? ie = () => {
+         null === Qe || void 0 === Qe || Qe(), (0, ke.t)(fe, Ee)
+       } : ge && (ie = () => {
+         (0, ke.n)(fe)
+       }), (0, Ue.y)("popup", null !== Ke && void 0 !== Ke ? Ke : Pe, ie, Me && null !== Ke, null, Fe ? void 0 : "controller:menusSkipTutorial")
```

#### 252. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7392-L7411` → after: `L21802-L21808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21802-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21802-L21808) · [Before (L7392-L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7392-L7411)

```diff
-       let Hx = xx.length;
-       const Ox = xx.lastIndexOf("<tool_call"); - 1 === Ox || xx.includes("</tool_call>", Ox) || (Hx = Ox);
-       const rx = [...xx.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((Hx => null === function(xx, Hx) {
-         let Ox = 0,
-           rx = !1;
-         for (let Kx = Hx; Kx < xx.length; Kx++) {
-           const Hx = xx[Kx];
-           if (rx) "\\" === Hx ? Kx++ : '"' === Hx && (rx = !1);
-           else if ('"' === Hx) rx = !0;
-           else if ("{" === Hx) Ox++;
-           else if ("}" === Hx && (Ox--, 0 === Ox)) return Kx + 1
-         }
-         return null
-       }(xx, Hx.index)));
-       return rx && rx.index < Hx && (Hx = rx.index), xx.slice(0, Hx).replace(/```[\w-]*\s*$/, "").trim()
-     }
- ... (4 more removed lines; see GitHub link above)
+       let {
+         tutorial: Me,
+         step: Pe,
+         text: Be,
+         waitForClick: fe = !1,
+         onPrevious: Ee
+       } = ee;
```

#### 253. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7413-L7438` → after: `L21810-L21839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21810-L21839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21810-L21839) · [Before (L7413-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7413-L7438)

```diff
-         answer: Kx,
-         reasoning: hx,
-         LJx: cx,
-         isCutShort: Jx,
-         nativeCalls: tx = []
-       } = Hx, Sx = Kx.replace(/<think>[\s\S]*?<\/think>/g, ""), Dx = "" === rx ? Sx.trim() : function(xx, Hx) {
-         var Ox, rx;
-         const Kx = Hx.trimStart(),
-           hx = xx.trimStart();
-         if (hx.length >= 16 && Kx.startsWith(hx.slice(0, 240))) return Kx;
-         const cx = null !== (Ox = null === (rx = xx.match(/```/g)) || void 0 === rx ? void 0 : rx.length) && void 0 !== Ox ? Ox : 0,
-           Jx = gc(xx) !== xx.trim() || cx % 2 === 1 ? 48 : 16;
-         for (let tx = Math.min(xx.length, Kx.length, 4e3); tx >= Jx; tx--)
-           if (xx.endsWith(Kx.slice(0, tx))) return xx + Kx.slice(tx);
-         return xx + Hx
-       }(rx, Sx).trim(), ox = eh(Dx, "", tx, Ox), ix = eh(Jx ? gc(Dx) : Dx, hx, tx, Ox, Jx), Xx = Jx ? qc(tx) : void 0;
- ... (10 more removed lines; see GitHub link above)
+         t: Ne
+       } = (0, Ke.A)(), Qe = Re(Me, Pe);
+       return (0, ie.jsxs)(ie.Fragment, {
+         children: [(0, ie.jsx)("div", {
+           className: "TutorialStepText",
+           children: Be
+         }), (0, ie.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, ke.x)(Me, Pe) && (0, ie.jsx)(Fe.k, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === Ee || void 0 === Ee || Ee(), (0, ke.t)(Me, Pe)
+             },
+             children: Ne("tutorial:back")
+           }), !fe && (0, ie.jsx)(Fe.h, {
+             className: "TutorialStepButton",
+ ... (14 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7442-L7443` → after: `L21844-L21886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21844-L21886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21844-L21886) · [Before (L7442-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7442-L7443)

```diff
-       const Hx = xx.findIndex((xx => "user" === xx.role));
-       return -1 === Hx ? [] : xx.slice(Hx)
+       let {
+         rect: Me,
+         margin: Pe
+       } = ee;
+       const Be = Math.max(0, Me.top - Pe),
+         fe = Me.bottom + Pe,
+         Ee = Math.max(0, Me.left - Pe),
+         Ne = Me.right + Pe;
+       return (0, ie.jsxs)(ie.Fragment, {
+         children: [(0, ie.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: Be
+ ... (27 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7446-L7461` → after: `L21889-L21924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21889-L21924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21889-L21924) · [Before (L7446-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7446-L7461)

```diff
-     function yc(xx, Hx) {
-       var Ox;
-       const rx = null !== (Ox = Hx.tools) && void 0 !== Ox ? Ox : [];
-       if (0 === rx.length) return {};
-       switch (xx) {
-         case "openai":
-           return {
-             tools: Rh(rx)
-           };
-         case "anthropic":
-           return {
-             tools: rx.map((xx => ({
-               name: xx.name,
-               description: xx.description,
-               input_schema: xx.inputSchema
-             })))
+     function Ie(ee) {
+       let {
+         target: Me,
+         placement: Pe,
+         boxRef: Be,
+         className: Fe,
+         spotlight: Ue = !0,
+         spotlightMargin: Ke = Se,
+         children: ke
+       } = ee;
+       const {
+         getArrowProps: de,
+         getTooltipProps: me,
+         setTooltipRef: Oe,
+         setTriggerRef: Re,
+         update: ue
+ ... (20 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7463-L7502` → after: `L21926-L21927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21926-L21927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21926-L21927) · [Before (L7463-L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7463-L7502)

```diff
-         case "gemini":
-           return {
-             tools: [{
-               functionDeclarations: rx.map((xx => {
-                 return {
-                   name: xx.name,
-                   description: xx.description,
-                   parameters: (Hx = xx.inputSchema, {
-                     type: "OBJECT",
-                     properties: Object.fromEntries(Object.entries(Hx.properties).map((xx => {
-                       let [Hx, Ox] = xx;
-                       return [Hx, {
-                         type: "STRING",
-                         description: Ox.description
-                       }]
-                     }))),
- ... (24 more removed lines; see GitHub link above)
+           return Ee(), () => {
+             cancelAnimationFrame(Pe)
```

#### 257. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7505-L7540` → after: `L21946-L21961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21946-L21961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21946-L21961) · [Before (L7505-L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7505-L7540)

```diff
-       }
-       async ask(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         return Zc(Vc, Ox.signal, (async rx => {
-           var Kx;
-           const hx = await Bc(this.provider, `${this.baseUrl}/chat/completions`, {
-             method: "POST",
-             headers: this.headers(),
-             body: JSON.stringify({
-               model: xx,
-               messages: Hx,
-               ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: wc,
-               stream: !0,
-               ...yc("openai", Ox)
-             })
-           }, rx);
- ... (20 more removed lines; see GitHub link above)
+       }), [Me, Ue]);
+       const Ie = (0, Ee.useCallback)((ee => {
+         Oe(ee), Be && (Be.current = ee)
+       }), [Oe, Be]);
+       return (0, Ne.createPortal)((0, ie.jsxs)(ie.Fragment, {
+         children: [Ze && (0, ie.jsx)(re, {
+           rect: Ze,
+           margin: Ke
+         }), (0, ie.jsxs)("div", {
+           ref: Ie,
+           ...me({
+             className: fe()("tooltip-container SmallTextLight TutorialStep", Fe)
+           }),
+           children: [ke, (0, ie.jsx)("div", {
+             ...de({
+               className: "tooltip-arrow"
```

#### 258. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7542-L7558` → after: `L21963-L21965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21963-L21965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21963-L21965) · [Before (L7542-L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7542-L7558)

```diff
-           })), Cc(xx, {
-             answer: cx,
-             reasoning: Jx,
-             LJx: tx,
-             isCutShort: Sx,
-             nativeCalls: Dx
-           }, Ox.callFormat, Ox.continueFrom)
-         }))
-       }
-       headers() {
-         return "" === this.key ? {
-           "Content-Type": "application/json"
-         } : {
-           Authorization: `Bearer ${this.key}`,
-           "Content-Type": "application/json"
-         }
- ... (1 more removed lines; see GitHub link above)
+           })]
+         })]
+       }), (0, ge.j)())
```

#### 259. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7560-L7573` → after: `L21967-L22006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21967-L22006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21967-L22006) · [Before (L7560-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7560-L7573)

```diff
-     class xJ {
-       constructor(xx) {
-         this.key = xx, this.chat = void 0, this.chat = new vc("openrouter", Qc.openrouter.baseUrl, xx)
-       }
-       async check(xx) {
-         return await Zc(Lc, xx, (async xx => Bc("openrouter", `${Qc.openrouter.baseUrl}/key`, {
-           headers: {
-             Authorization: `Bearer ${this.key}`
-           }
-         }, xx))), this.chat.check(xx)
-       }
-       ask(xx, Hx, Ox) {
-         return this.chat.ask(xx, Hx, Ox)
-       }
+     const De = (0, Ee.forwardRef)((function(ee, Me) {
+       let {
+         placement: Pe = "right",
+         children: Be,
+         ...fe
+       } = ee;
+       const Ne = Oe(fe),
+         Qe = (0, Ee.useRef)(null),
+         Fe = (0, Ee.useRef)(null);
+       ue(fe, Ne, Qe, Fe);
+       const [ge, Ue] = (0, Ee.useState)(null), Ke = Be.ref, ke = (0, Ee.useCallback)((ee => {
+         Fe.current = ee, Ue(ee), me(Me, ee), me(Ke, ee)
+       }), [Me, Ke]);
+       return (0, ie.jsxs)(ie.Fragment, {
+         children: [(0, Ee.cloneElement)(Be, {
+           ref: ke
+ ... (24 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7575-L7660` → after: `L22008-L22032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22008-L22032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22008-L22032) · [Before (L7575-L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7575-L7660)

```diff
-     class HJ {
-       constructor(xx) {
-         this.key = xx, this.baseUrl = Qc.anthropic.baseUrl
-       }
-       async check(xx) {
-         return Zc(Lc, xx, (async xx => {
-           var Hx;
-           const Ox = await Bc("anthropic", `${this.baseUrl}/models?limit=1000`, {
-             headers: this.headers()
-           }, xx);
-           return {
-             models: (null !== (Hx = (await Ox.json()).data) && void 0 !== Hx ? Hx : []).map((xx => ({
-               id: xx.id,
-               name: xx.display_name
-             })))
-           }
- ... (70 more removed lines; see GitHub link above)
+   },
+   5913: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe
+     });
+     var Be = Pe(59);
+     const fe = {
+         open: 0,
+         interrupting: 0
+       },
+       Ee = new Set;
+ 
+     function Ne() {
+       for (const ee of Ee) ee()
+     }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7662` → after: `L22034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22034) · [Before (L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7662)

```diff
-       }
+       }), [ee, Me])
```

#### 262. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7664-L7753` → after: `L22036-L22069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22036-L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22036-L22069) · [Before (L7664-L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7664-L7753)

```diff
-     class OJ {
-       constructor(xx) {
-         this.key = xx, this.baseUrl = Qc.gemini.baseUrl
-       }
-       async check(xx) {
-         return Zc(Lc, xx, (async xx => {
-           var Hx;
-           const Ox = await Bc("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-             headers: this.headers()
-           }, xx);
-           return {
-             models: (null !== (Hx = (await Ox.json()).models) && void 0 !== Hx ? Hx : []).filter((xx => {
-               var Hx, Ox;
-               return null === (Hx = null === (Ox = xx.supportedGenerationMethods) || void 0 === Ox ? void 0 : Ox.includes("generateContent")) || void 0 === Hx || Hx
-             })).map((xx => ({
-               id: xx.name.replace(/^models\//, ""),
- ... (74 more removed lines; see GitHub link above)
+   },
+   39044: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Fe,
+       f: () => Qe,
+       g: () => ge
+     });
+     var Be = Pe(59);
+     const fe = new Set,
+       Ee = new Set;
+ 
+     function Ne() {
+       for (const ee of Ee) ee()
+     }
+ 
+     function Qe(ee) {
+ ... (18 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7758-L7769` → after: `L22086-L22088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22086-L22088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22086-L22088) · [Before (L7758-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7758-L7769)

```diff
-     function rJ(xx, Hx, Ox) {
-       switch (xx) {
-         case "openrouter":
-           return new xJ(Hx);
-         case "anthropic":
-           return new HJ(Hx);
-         case "gemini":
-           return new OJ(Hx);
-         case "openai":
-           return new vc("openai", Qc.openai.baseUrl, Hx);
-         case "custom":
-           return new vc("custom", null !== Ox && void 0 !== Ox ? Ox : "", Hx)
+     function ge(ee) {
+       return Ee.add(ee), () => {
+         Ee.delete(ee)
```

#### 264. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7772-L7882` → after: `L22091-L22098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22091-L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22091-L22098) · [Before (L7772-L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7772-L7882)

```diff
-     const KJ = {
-         fast: "Fast",
-         smart: "Smart",
-         smartest: "Smartest"
-       },
-       hJ = {
-         anthropic: {
-           fast: [{
-             id: "claude-haiku-5-5",
-             name: "Claude Haiku 5.5"
-           }, {
-             id: "claude-haiku-4-5",
-             name: "Claude Haiku 4.5"
-           }],
-           smart: [{
-             id: "claude-sonnet-5-5",
- ... (95 more removed lines; see GitHub link above)
+   },
+   39165: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne,
+       e: () => fe,
+       g: () => Ee
+     });
+     var Be = Pe(59);
```

#### 265. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7885` → after: `L22101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22101) · [Before (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7885)

```diff
-       return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(xx) ? "mcp" : "simple"
+       return Qe(ee, Fe)
```

#### 266. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7888-L7889` → after: `L22104-L22105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22104-L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22104-L22105) · [Before (L7888-L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7888-L7889)

```diff
-     function JJ(xx, Hx) {
-       return "custom" !== xx && /claude-|gpt-|gemini-/.test(Hx)
+     function Ee(ee) {
+       return Qe(ee, ge)
```

#### 267. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7892-L7900` → after: `L22108-L22109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22108-L22109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22108-L22109) · [Before (L7892-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7892-L7900)

```diff
-     function tJ(xx, Hx, Ox) {
-       var rx;
-       const Kx = Ox.find((xx => xx.id === Hx));
-       return {
-         id: Hx,
-         name: null !== (rx = null === Kx || void 0 === Kx ? void 0 : Kx.name) && void 0 !== rx ? rx : Hx,
-         callFormat: cJ(Hx),
-         nativeTools: JJ(xx, Hx)
-       }
+     function Ne(ee) {
+       return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
```

#### 268. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7904-L7916` → after: `L22113-L22126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22113-L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22113-L22126) · [Before (L7904-L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7904-L7916)

```diff
-       return "custom" !== xx ? function(xx, Hx) {
-         if ("custom" === xx) return [];
-         const Ox = new Set(Hx.map((xx => xx.id))),
-           rx = hJ[xx];
-         return Object.keys(rx).flatMap((Kx => {
-           const hx = rx[Kx].find((xx => Ox.has(xx.id)));
-           return hx ? [{
-             ...tJ(xx, hx.id, Hx),
-             name: hx.name,
-             tier: Kx
-           }] : []
-         }))
-       }(xx, Hx) : Hx.slice(0, 20).map((Ox => tJ(xx, Ox.id, Hx)))
+       const [, Pe] = (0, Be.useState)(null);
+       return (0, Be.useEffect)((() => {
+         if (0 === ee) return;
+         const Be = window.setInterval((() => {
+           const Be = Me(ee);
+           Pe((Me => (null === Me || void 0 === Me ? void 0 : Me.endsAt) === ee && Me.value === Be ? Me : {
+             endsAt: ee,
+             value: Be
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(Be)
+         }
+       }), [ee, Me]), Me(ee)
```

#### 269. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7920-L7921` → after: `L22130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22130) · [Before (L7920-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7920-L7921)

```diff
-       var Hx;
-       return null !== (Hx = xx.find((xx => "smart" === xx.tier))) && void 0 !== Hx ? Hx : xx[0]
+       return (ee - performance.now()) / 1e3
```

#### 270. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7925-L7927` → after: `L22134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22134) · [Before (L7925-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7925-L7927)

```diff
-       var Hx;
-       let Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       return null !== (Hx = xx.name) && void 0 !== Hx ? Hx : pc(xx.provider, xx.baseUrl, Ox)
+       return Math.max(0, Math.ceil(Fe(ee)))
```

#### 271. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7929-L7934` → after: `L22136-L22148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22136-L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22136-L22148) · [Before (L7929-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7929-L7934)

```diff
-     const iJ = "bloxdAiHelperKeys",
-       XJ = {
-         keys: [],
-         selected: null,
-         remember: !1
-       };
+   },
+   39252: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ke
+     });
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(1951),
+       Qe = Pe(1702),
+       Fe = Pe(1576),
+       ge = Pe(1585),
+       Ue = Pe(1456);
```

#### 272. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7936-L7937` → after: `L22150-L22208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22150-L22208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22150-L22208) · [Before (L7936-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7936-L7937)

```diff
-     function IJ(xx, Hx) {
-       return xx.id === Hx.id || "custom" === xx.provider && "custom" === Hx.provider && xx.baseUrl === Hx.baseUrl
+     function Ke(ee) {
+       let {
+         label: Me,
+         icon: Pe,
+         placeholder: fe,
+         onSubmit: Ke
+       } = ee;
+       const ke = (0, Be.useRef)(null),
+         [ie, de] = (0, Be.useState)(""),
+         [me, Oe] = (0, Be.useState)("Enter"),
+         [Re, ue] = (0, Be.useState)(null);
+       (0, Be.useEffect)((() => {
+         if ("Success" !== me && "Error" !== me) return;
+         const ee = setTimeout((() => {
+           "Success" === me && ke.current && (ke.current.value = "", de("")), Oe("Enter")
+         }), "Success" === me ? 1e3 : 4e3);
+ ... (43 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7941-L7947` → after: `L22230-L22280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22230-L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22230-L22280) · [Before (L7941-L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7941-L7947)

```diff
-       if ("custom" !== xx.provider) return !0;
-       try {
-         var Hx;
-         return new URL(null !== (Hx = xx.baseUrl) && void 0 !== Hx ? Hx : "").protocol.startsWith("http")
-       } catch {
-         return !1
-       }
+       let {
+         visibility: Me,
+         onPick: Pe
+       } = ee;
+       const {
+         t: fe
+       } = (0, Ne.A)(), Ke = (0, Be.useRef)([]);
+       return (0, Fe.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": fe("worldSocial:whoCanJoin"),
+         children: Ue.map(((ee, Be) => {
+           const Ne = ee === Me;
+           return (0, Fe.jsxs)("button", {
+             ref: ee => {
+               Ke.current[Be] = ee
+ ... (35 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7951-L7978` → after: `L22293-L22306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22293-L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22293-L22306) · [Before (L7951-L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7951-L7978)

```diff
-       try {
-         return "undefined" === typeof window ? null : window[xx]
-       } catch (Hx) {
-         return console.warn(`AI Helper: no ${xx}`, Hx), null
-       }
-     }
-     const AJ = new class {
-       constructor(xx, Hx) {
-         var Ox;
-         this.session = xx, this.local = Hx, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = xx => (this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
-         });
-         for (const hx of [xx, Hx]) null !== hx && void 0 !== hx && hx.getItem(iJ) && !this.read(hx) && hx.removeItem(iJ);
-         const rx = this.read(xx),
-           Kx = this.read(Hx);
-         this.state = null !== rx && void 0 !== rx && rx.remember ? null !== Kx && void 0 !== Kx && Kx.remember ? Kx : {
- ... (12 more removed lines; see GitHub link above)
+       let {
+         IK: Me,
+         children: Pe,
+         ...Qe
+       } = ee;
+       const {
+         t: Fe
+       } = (0, Be.A)();
+       return (0, Ne.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           Me.onChange(!Me.on)
+         },
+         children: (0, Ne.jsx)(fe.e, {
```

#### 275. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7980-L8106` → after: `L22308-L22326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22308-L22326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22308-L22326) · [Before (L7980-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7980-L8106)

```diff
-           model: Ox
-         } : null
-       }
-       addKey(xx, Hx, Ox) {
-         var rx, Kx, hx;
-         const cx = this.state.keys.find((Hx => "custom" === Hx.provider && Hx.baseUrl === xx.baseUrl)),
-           Jx = "custom" !== xx.provider ? xx.provider : null !== (rx = null === cx || void 0 === cx ? void 0 : cx.id) && void 0 !== rx ? rx : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-           tx = void 0 === Hx ? DJ(xx.models) : null !== (Kx = xx.models.find((xx => xx.id === Hx))) && void 0 !== Kx ? Kx : xx.models[0],
-           Sx = this.state.keys.find((xx => xx.id === Jx)),
-           Dx = {
-             ...xx,
-             id: Jx,
-             usedAt: this.nextUsedAt(),
-             ...tx ? {
-               usedModelId: tx.id
-             } : {},
- ... (111 more removed lines; see GitHub link above)
+           opensProfileCard: !1,
+           children: (0, Ne.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             onClick: ee => {
+               ee.stopPropagation()
+             },
+             children: [Pe, (0, Ne.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, Ne.jsx)(Ee.b, {
+                 checked: Me.on,
+                 disabled: !1,
+                 ariaLabel: Fe("worldSocial:letJoin", {
+                   playerName: Qe.playerSocialPreview.name
+                 }),
+                 onChange: ee => {
+                   Me.onChange(ee.target.checked)
+ ... (3 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8121-L8165` → after: `L22329-L22422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22329-L22422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22329-L22422) · [Before (L8121-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8121-L8165)

```diff
-       }
-       otherTabChanged(xx) {
-         var Hx;
-         if (!this.state.remember) return;
-         const Ox = xx ? this.parse(xx) : null;
-         Ox ? (this.state = Ox, this.ownsRemembered = Ox.remember) : (this.ownsRemembered = !1, this.state = {
-           ...this.state,
-           remember: !1
-         }), null === (Hx = this.session) || void 0 === Hx || Hx.setItem(iJ, JSON.stringify(this.state)), this.notify()
-       }
-       notify() {
-         for (const xx of this.listeners) xx()
-       }
-       update(xx) {
-         var Hx;
-         this.state = {
- ... (29 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   39228: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => de
+     });
+     var Be = Pe(59),
+       fe = Pe(1355),
+       Ee = Pe(2193),
+       Ne = Pe(105),
+       Qe = Pe(24),
+       Fe = Pe(1729),
+       ge = Pe(3913),
+       Ue = Pe(35996),
+       Ke = Pe(1702),
+ ... (78 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8167-L8174` → after: `L22424-L22425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22424-L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22424-L22425) · [Before (L8167-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8167-L8174)

```diff
-     function fJ() {
-       const xx = function() {
-           const [xx, Hx] = (0, rx.useState)(AJ.getState);
-           return (0, rx.useEffect)((() => (Hx(AJ.getState()), AJ.subscribe((() => {
-             Hx(AJ.getState())
-           })))), []), xx
-         }(),
-         Hx = AJ.activeKey();
+     function Ke(ee, Me) {
+       var Pe;
```

#### 278. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8176-L8190` → after: `L22427-L22433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22427-L22433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22427-L22433) · [Before (L8176-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8176-L8190)

```diff
-         ...xx,
-         active: Hx,
-         isSelected: Ox => {
-           return (rx = Hx ? xx.selected : null) === (Kx = Ox) || null !== rx && null !== Kx && rx.keyId === Kx.keyId && rx.modelId === Kx.modelId;
-           var rx, Kx
-         },
-         select: xx => {
-           AJ.select(xx)
-         },
-         removeKey: xx => AJ.removeKey(xx),
-         renameKey: (xx, Hx) => {
-           AJ.renameKey(xx, Hx)
-         },
-         setRemember: xx => {
-           AJ.setRemember(xx)
+         isError: !1,
+         name: ee,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== Me && void 0 !== Me ? Me : {},
+         nameColour: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.nameColour) && void 0 !== Pe ? Pe : Be.c,
+         location: {
+           status: "offline"
```

#### 279. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8194-L8195` → after: `L22437-L22438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22437-L22438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22437-L22438) · [Before (L8194-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8194-L8195)

```diff
-     async function TJ(xx, Hx) {
-       var Ox;
+ 
+     function ke(ee) {
```

#### 280. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8197-L8200` → after: `L22440-L22447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22440-L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22440-L22447) · [Before (L8197-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8197-L8200)

```diff
-         provider: rx,
-         key: Kx,
-         baseUrl: hx,
-         modelName: cx
+         player: Me,
+         isFriend: Pe = !1,
+         status: Be,
+         showLocation: Fe = void 0 === Be,
+         IK: Ke,
+         onSendFriendRequest: ke,
+         actions: ie,
+         zIndex: de
```

#### 281. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8202-L8240` → after: `L22449-L22471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22449-L22471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22449-L22471) · [Before (L8202-L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8202-L8240)

```diff
-       const Jx = null !== (Ox = null === cx || void 0 === cx ? void 0 : cx.trim()) && void 0 !== Ox ? Ox : "";
-       let tx = [];
-       try {
-         tx = (await rJ(rx, Kx, hx).check(Hx)).models
-       } catch (Sx) {
-         if (!("custom" === rx && Sx instanceof Ec && ("failed" === Sx.problem || "noModel" === Sx.problem))) throw Sx
-       }
-       if (null !== Hx && void 0 !== Hx && Hx.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
-       return "" !== Jx ? [{
-         ...tJ(rx, Jx, tx),
-         typed: !0
-       }] : SJ(rx, tx)
-     }
-     "undefined" !== typeof window && window.addEventListener("storage", (xx => {
-       xx.storageArea === NJ("localStorage") && xx.key === iJ && AJ.otherTabChanged(xx.newValue)
-     }));
- ... (23 more removed lines; see GitHub link above)
+       const {
+         t: me
+       } = (0, fe.A)();
+       let Oe = Be;
+       null !== Ke && void 0 !== Ke && Ke.on && (Oe = (0, Ue.jsxs)(Ue.Fragment, {
+         children: [null !== Be && void 0 !== Be ? Be : (0, Ue.jsx)(Qe.d, {
+           socialPreview: Me
+         }), (0, Ue.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", me("worldSocial:canJoin")]
+         })]
+       }));
+       const Re = {
+         playerSocialPreview: Me,
+         isFriend: Pe,
+         hideFriendBadge: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8242-L8257` → after: `L22473-L22481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22473-L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22473-L22481) · [Before (L8242-L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8242-L8257)

```diff
-       try {
-         return await hx()
-       } catch (ox) {
-         var cx, Jx;
-         if (!((Dx = ox) instanceof Ec && void 0 !== Dx.status && "noCredit" !== Dx.problem && (429 === Dx.status || 408 === Dx.status || Dx.status >= 500))) throw ox;
-         return await (tx = Math.min(null !== (cx = null !== (Jx = ox.retryAfterMs) && void 0 !== Jx ? Jx : Ox.retryWaitMs) && void 0 !== cx ? cx : 3e3, 2e4), Sx = Ox.signal, new Promise(((xx, Hx) => {
-           if (null !== Sx && void 0 !== Sx && Sx.aborted) return void Hx(new DOMException("The AI key request was stopped", "AbortError"));
-           const Ox = setTimeout(xx, tx);
-           null === Sx || void 0 === Sx || Sx.addEventListener("abort", (() => {
-             clearTimeout(Ox), Hx(new DOMException("The AI key request was stopped", "AbortError"))
-           }), {
-             once: !0
-           })
-         }))), hx()
-       }
-       var tx, Sx, Dx
+       return Ke ? (0, Ue.jsx)(ge.d, {
+         ...Re,
+         IK: Ke,
+         children: ie
+       }) : (0, Ue.jsx)(Ne.e, {
+         ...Re,
+         opensProfileCard: !1,
+         children: ie || void 0
+       })
```

#### 283. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8279-L8335` → after: `L22485-L22508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22485-L22508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22485-L22508) · [Before (L8279-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8279-L8335)

```diff
-       if ("deepseek" !== xx) return !0;
-       try {
-         return "undefined" !== typeof window && "1" === window.localStorage.getItem(FJ)
-       } catch {
-         return !1
-       }
-     }
- 
-     function dJ() {
-       try {
-         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(YJ)
-       } catch {
-         return !1
-       }
-     }
-     const GJ = new class {
- ... (41 more removed lines; see GitHub link above)
+       let {
+         row: Me,
+         IK: Pe,
+         canInvite: Be,
+         invited: Ee,
+         onInvite: Ne,
+         zIndex: Qe
+       } = ee;
+       const {
+         t: ge
+       } = (0, fe.A)(), Ke = "online" === Me.place ? Fe.h : Fe.k;
+       return (0, Ue.jsx)(ke, {
+         player: Me.friend,
+         isFriend: !0,
+         status: "here" === Me.place ? ge("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 284. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8337-L8357` → after: `L22510-L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22510-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22510-L22521) · [Before (L8337-L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8337-L8357)

```diff
-       }
-       async refresh() {
-         return this.refreshing ??= (0, Oh.postToGameServer)("/ai-helper/super-bot-xd/status", {}).then((xx => {
-           this.setStatus(xx)
-         })).catch((xx => {
-           console.warn("AI Helper: Super Bot.xd's usage couldn't be checked", xx)
-         })).finally((() => {
-           this.refreshing = null
-         })), this.refreshing
-       }
-       update(xx) {
-         this.state = {
-           ...this.state,
-           ...xx
-         };
-         try {
- ... (5 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   39215: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Fe,
+       h: () => Ne,
+       k: () => ge
+     });
+     var Be = Pe(59),
+       fe = Pe(5564),
+       Ee = Pe(2193);
```

#### 285. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8359-L8363` → after: `L22523-L22531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22523-L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22523-L22531) · [Before (L8359-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8359-L8363)

```diff
-     function bJ() {
-       const [xx, Hx] = (0, rx.useState)(GJ.getState);
-       return (0, rx.useEffect)((() => (Hx(GJ.getState()), GJ.subscribe((() => {
-         Hx(GJ.getState())
-       })))), []), xx
+     function Ne(ee) {
+       const Me = {
+         lobbyName: ee,
+         answer: null,
+         response: fe.c.getSocialSettings(ee)
+       };
+       return Me.response.then((ee => {
+         Me.answer = ee
+       })), Me
```

#### 286. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8367-L8381` → after: `L22536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22536) · [Before (L8367-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8367-L8381)

```diff
-       var Hx;
-       let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       if (null === xx) return "Checking whether Super Bot.xd can answer for you\u2026";
-       switch (xx.availability) {
-         case "ok":
-           return null;
-         case "guest":
-           return "Log in to use Super Bot.xd.";
-         case "tooNew":
-           return `Super Bot.xd opens once your account is a week old: ${EJ((null!==(Hx=xx.availableFrom)&&void 0!==Hx?Hx:Ox)-Ox)} to go.`;
-         case "noUsageLeft":
-           return xx.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(xx,Hx){const Ox=Math.ceil((xx-Hx)/36e5);if(Ox<=24)return Ox<=1?"within the hour":`in ${Ox} hours`;return`in ${EJ(xx-Hx)}`}(xx.resetsAt,Ox)}.` : "0 usage remaining - upgrade to Supe … [truncated]
-         case "unavailable":
-           return "Super Bot.xd can't answer right now. Try again later."
-       }
+       Qe.set(ee.lobbyName, ee)
```

#### 287. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8385` → after: `L22540-L22600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22540-L22600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22540-L22600) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8385)

```diff
-       return null !== xx && !xx.isSuper && "noUsageLeft" === xx.availability
+       const [Me] = (0, Be.useState)((() => function(ee) {
+         var Me;
+         const Pe = null !== (Me = Qe.get(ee)) && void 0 !== Me ? Me : null;
+         return null !== Pe && void 0 !== Pe && Pe.answer && "error" in Pe.answer ? null : Pe
+       }(ee))), [Pe, Ne] = (0, Be.useState)((() => null !== Me && void 0 !== Me && Me.answer && "settings" in Me.answer ? Me.answer.settings : null)), [Fe, ge] = (0, Be.useState)(!0), [Ue, Ke] = (0, Be.useState)(null !== Pe), ke = (0, Be.useRef)(Pe);
+       ke.current = Pe;
+       const ie = (0, Be.useRef)(0),
+         de = (0, Be.useRef)(0),
+         me = (0, Be.useRef)(!1),
+         Oe = (0, Be.useRef)(!0),
+         Re = (0, Be.useCallback)((async Me => {
+           const Pe = ++ie.current,
+             Be = await (null !== Me && void 0 !== Me ? Me : fe.c.getSocialSettings(ee));
+           Oe.current && Pe === ie.current && (Ke(!0), ge(!1), "error" in Be || Ne(Be.settings))
+         }), [ee]),
+         ue = (0, Be.useCallback)((() => {
+ ... (45 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8389` → after: `L22612-L22614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22612-L22614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22612-L22614) · [Before (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8389)

```diff
-       return "ok" === xx.availability || !1 !== Hx && QJ(xx)
+       var Pe;
+       const Be = null !== (Pe = fe.get(ee)) && void 0 !== Pe ? Pe : new Map;
+       Be.set(Me, Date.now()), fe.set(ee, Be)
```

#### 289. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8393` → after: `L22618-L22622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22618-L22622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22618-L22622) · [Before (L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8393)

```diff
-       return !0 === xx.canBuySuperRank && QJ(xx.status)
+       const Me = fe.get(ee);
+       if (!Me) return [];
+       const Pe = Date.now();
+       for (const [fe, Ee] of Me) Pe - Ee >= Be.u && Me.delete(fe);
+       return [...Me.keys()]
```

#### 290. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8395-L8397` → after: `L22624-L22630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22624-L22630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22624-L22630) · [Before (L8395-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8395-L8397)

```diff
- 
-     function nJ(xx) {
-       return sJ(xx) ? null : MJ(xx.status)
+   },
+   39221: (ee, Me, Pe) => {
+     function Be(ee, Me) {
+       const Pe = Me.toLowerCase();
+       for (const Be of ee)
+         if (Be.toLowerCase() === Pe) return !0;
+       return !1
```

#### 291. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8400-L8401` → after: `L22633-L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22633-L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22633-L22647) · [Before (L8400-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8400-L8401)

```diff
-     function lJ(xx) {
-       return xx.picked && null === nJ(xx)
+     function fe(ee, Me, Pe) {
+       const fe = [],
+         Ee = [],
+         Ne = [];
+       for (const Qe of ee) !Qe.isError && Qe.name && ("inGame" === Qe.location.status && Qe.location.inLobbyName === Me || Be(Pe, Qe.name) ? Ee.push({
+         friend: Qe,
+         place: "here"
+       }) : "offline" === Qe.location.status ? Ne.push({
+         friend: Qe,
+         place: "offline"
+       }) : fe.push({
+         friend: Qe,
+         place: "online"
+       }));
+       return [...fe, ...Ee, ...Ne]
```

#### 292. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8404-L8405` → after: `L22650-L22654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22650-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22650-L22654) · [Before (L8404-L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8404-L8405)

```diff
-     function eJ(xx) {
-       return xx.picked && sJ(xx)
+     function Ee(ee, Me, Pe) {
+       const fe = [],
+         Ee = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
+       for (const Ne of [...Ee, ...Me]) Be(fe, Ne) || Be(Pe, Ne) || fe.push(Ne);
+       return fe
```

#### 293. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8408-L8409` → after: `L22657-L22658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22657-L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22657-L22658) · [Before (L8408-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8408-L8409)

```diff
-     function pJ(xx) {
-       return `Usage left: ${xx.left}`
+     function Ne(ee, Me) {
+       return null === ee || void 0 === ee || !ee.canManage || Be(ee.whitelist, Me) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
```

#### 294. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8413-L8414` → after: `L22662-L22666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22662-L22666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22662-L22666) · [Before (L8413-L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8413-L8414)

```diff
-       const Hx = Math.max(1, Math.ceil(xx / bc.i));
-       return 1 === Hx ? "1 day" : `${Hx} days`
+       if (null === ee) return !0;
+       const {
+         visibility: Me
+       } = ee;
+       return "public" === Me || "unlisted" === Me || "whitelist" === Me && ee.canManage
```

#### 295. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8417-L8432` → after: `L22669-L22675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22669-L22675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22669-L22675) · [Before (L8417-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8417-L8432)

```diff
-     function RJ(xx, Hx) {
-       const Ox = "unavailable" === xx ? MJ(Hx) : null;
-       if (Ox) return `${Ox} Bot.xd is answering instead.`;
-       switch (xx) {
-         case "busy":
-           return "Super Bot.xd is busy, so Bot.xd is answering this one.";
-         case "tooLong":
-           return "That message is too big for your Super Bot.xd usage, so Bot.xd is answering this one.";
-         case "tooLarge":
-           return "That request is too large for Super Bot.xd, so Bot.xd is answering this one.";
-         case "unchecked":
-           return "Super Bot.xd's safety check is busy, so Bot.xd is answering this one.";
-         case "contextRefused":
-           return "Something in your code didn't pass Super Bot.xd's safety check, so Bot.xd is answering this one.";
-         default:
-           return "Super Bot.xd couldn't answer, so Bot.xd is answering this one."
+     function Fe(ee, Me, Pe) {
+       if (Pe) {
+         const Pe = Me.filter((Me => !Be(ee.whitelist, Me)));
+         return {
+           ...ee,
+           whitelist: [...ee.whitelist, ...Pe]
+         }
```

#### 296. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8434-L8448` → after: `L22677-L22679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22677-L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22677-L22679) · [Before (L8434-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8434-L8448)

```diff
-     }
-     async function UJ(xx) {
-       if (function(xx) {
-           var Hx, Ox, rx, Kx, hx, cx, Jx;
-           return xx.messages.length > 12 || xx.messages.some((xx => xx.content.length > Hh)) || (null !== (Hx = null === (Ox = xx.toolsJson) || void 0 === Ox ? void 0 : Ox.length) && void 0 !== Hx ? Hx : 0) > 1e5 || (null !== (rx = null === (Kx = xx.request) || void 0 === Kx ? vo … [truncated]
-         }(xx)) return {
-         outcome: "tooLarge"
-       };
-       try {
-         return await (0, Oh.postToGameServer)("/ai-helper/super-bot-xd/ask", xx)
-       } catch (Hx) {
-         if (Hx instanceof Mc.c && 413 === Hx.httpCode) return {
-           outcome: "tooLarge"
-         };
-         throw Hx
+       return {
+         ...ee,
+         whitelist: ee.whitelist.filter((ee => !Be(Me, ee)))
```

#### 297. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8451-L8461` → after: `L22682-L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22682-L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22682-L22686) · [Before (L8451-L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8451-L8461)

```diff
-     async function qJ(xx, Hx) {
-       return Hx ? await new Promise(((Ox, rx) => {
-         const Kx = () => {
-           rx(new DOMException("The Super Bot.xd request was stopped", "AbortError"))
-         };
-         Hx.aborted ? Kx() : (Hx.addEventListener("abort", Kx, {
-           once: !0
-         }), xx.then(Ox, rx).finally((() => {
-           Hx.removeEventListener("abort", Kx)
-         })))
-       })) : await xx
+ 
+     function ge(ee, Me) {
+       const Pe = [];
+       for (let Be = 0; Be < ee.length; Be += Me) Pe.push(ee.slice(Be, Be + Me));
+       return Pe
```

#### 298. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8463-L8466` → after: `L22688-L22712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22688-L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22688-L22712) · [Before (L8463-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8463-L8466)

```diff
-     var LJ = Ox(21),
-       VJ = Ox(17),
-       wJ = Ox(3355);
-     let BJ = null;
+     Pe.d(Me, {
+       c: () => Qe,
+       f: () => Ee,
+       g: () => fe,
+       i: () => Be,
+       l: () => ge,
+       n: () => Ne,
+       p: () => Fe
+     })
+   },
+   10183: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne,
+       d: () => Ee
+     });
+     var Be = Pe(2341);
+ ... (9 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8469-L8518` → after: `L22715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22715) · [Before (L8469-L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8469-L8518)

```diff
-       BJ ??= Promise.resolve().then((() => Ox(3260))), BJ.then((xx => {
-         let {
-           purchasesAllowed: Hx
-         } = xx;
-         GJ.setCanBuySuperRank(Hx())
-       }), (xx => {
-         BJ = null, console.warn("AI Helper: couldn't find out whether Super rank is sold here", xx)
-       }))
-     }
-     let gJ = !1,
-       CJ = null;
-     async function kJ() {
-       if (gJ) return !0;
-       gJ = !0;
-       try {
-         var xx;
- ... (34 more removed lines; see GitHub link above)
+       return !Be.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 300. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8520-L8679` → after: `L22717-L22743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22717-L22743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22717-L22743) · [Before (L8520-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8520-L8679)

```diff
-     const yJ = {
-         wood: ["Maple Log"],
-         log: ["Maple Log"],
-         logs: ["Maple Log"],
-         "wood log": ["Maple Log"],
-         "wood block": ["Maple Log"],
-         "wooden block": ["Maple Log"],
-         "tree log": ["Maple Log"],
-         "oak wood": ["Maple Log"],
-         planks: ["Maple Wood Planks"],
-         plank: ["Maple Wood Planks"],
-         "wood planks": ["Maple Wood Planks"],
-         "wood plank": ["Maple Wood Planks"],
-         "wooden planks": ["Maple Wood Planks"],
-         "oak planks": ["Maple Wood Planks"],
-         leaves: ["Maple Leaves"],
- ... (144 more removed lines; see GitHub link above)
+   },
+   10250: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       A: () => ie,
+       c: () => Ee,
+       e: () => Qe,
+       f: () => ge,
+       i: () => Fe,
+       j: () => Ne,
+       n: () => fe,
+       o: () => Be,
+       r: () => de,
+       t: () => Ke,
+       v: () => Ue,
+       w: () => ke
+     });
+ ... (11 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8681-L8694` → after: `L22745-L22761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22745-L22761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22745-L22761) · [Before (L8681-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8681-L8694)

```diff
-       Ot = new Set("a an and are as at be but by can do does for from get got give go has have he her his how i if in into is it its make me my no not of on or our please so that the their them then there they this to u up us was we what when where which who will with you your wa … [truncated]
- 
-     function rt(xx) {
-       return xx.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z0-9]+/).filter((xx => xx.length > 1))
-     }
- 
-     function Kt(xx) {
-       return xx.length > 4 && xx.endsWith("ies") ? `${xx.slice(0,-3)}y` : xx.length > 3 && xx.endsWith("s") && !xx.endsWith("ss") ? xx.slice(0, -1) : xx
-     }
- 
-     function ht(xx) {
-       return new Set(rt(xx).map((xx => Kt(xx))))
-     }
-     const ct = /^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)/gm;
+       ke = .5,
+       ie = (ee, Me, Pe) => Math.hypot(ee.x, ee.y) < ke ? Pe : Ke(ee.x, ee.y, Me),
+       de = (ee, Me, Pe, Be, fe) => {
+         const Ee = Math.PI / Me,
+           Ne = Ue(ee, Me),
+           Qe = Ne - Ee,
+           Fe = Ne + Ee,
+           ge = (ee, Me) => `${Pe+ee*Math.cos(Me)} ${Pe+ee*Math.sin(Me)}`;
+         return [`M ${ge(Be,Qe)}`, `L ${ge(fe,Qe)}`, `A ${fe} ${fe} 0 0 1 ${ge(fe,Fe)}`, `L ${ge(Be,Fe)}`, `A ${Be} ${Be} 0 0 0 ${ge(Be,Qe)}`, "Z"].join(" ")
+       }
+   },
+   39386: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee
+     });
+     var Be = Pe(24),
+ ... (1 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8696-L8697` → after: `L22763-L22767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22763-L22767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22763-L22767) · [Before (L8696-L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8696-L8697)

```diff
-     function Jt(xx) {
-       return xx.split("\n").map((xx => xx.replace(/\/\/.*$/, "").replace(/(["'`])(?:\\.|(?!\1).)*\1/g, '""'))).join("\n").replace(/\/\*[^]*?\*\//g, (xx => xx.replace(/[^\n]/g, ""))).split("\n")
+     function Ee() {
+       const {
+         clientEscMenuOptions: ee
+       } = (0, Be.o)(["clientEscMenuOptions"]);
+       return (0, fe.y)() && ee.showChat
```

#### 303. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8700-L8708` → after: `L22778-L22783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22778-L22783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22778-L22783) · [Before (L8700-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8700-L8708)

```diff
-     function tt(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Ox = [],
-         rx = new Set,
-         Kx = Jt(Hx ? xx : (0, jH.u)(xx, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, jH.m, (() => "projectRequire"))),
-         hx = new Set([...Kx.join("\n").matchAll(/\b(?:function\s+|(?:const|let|var)\s+)([\w$]+)/g)].map((xx => xx[1])));
-       return Kx.forEach(((xx, Hx) => {
-         for (const Kx of (0, jH.g)(xx, /(global|window|document|process|require)\b\s*[.([]/g, jH.m)) rx.has(Kx[1]) || hx.has(Kx[1]) || (rx.add(Kx[1]), Ox.push(`Line ${Hx+1} uses "${Kx[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
-       })), Ox
+     function Ne() {
+       const ee = (0, Ee.k)("shopInfo"),
+         [, Me] = (0, Be.useState)((() => (0, fe.b)(ee)));
+       return (0, Ee.i)("shopInfo", (ee => {
+         Me((0, fe.b)(ee))
+       })), !(0, fe.b)(ee)
```

#### 304. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8711-L8726` → after: `L22793-L22806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22793-L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22793-L22806) · [Before (L8711-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8711-L8726)

```diff
-     function St(xx) {
-       const Hx = xx.split("\n"),
-         Ox = [];
-       return Hx.forEach(((xx, rx) => {
-         var Kx, hx, cx, Jx, tx;
-         const Sx = xx.indexOf("api.setCurrency(");
-         if (-1 === Sx) return;
-         const Dx = Hx.slice(rx, rx + 3).join(" ").slice(Sx),
-           ox = Dx.slice(0, Dx.indexOf("}") + 1 || void 0),
-           ix = null === (Kx = /amount\s*:\s*(\d+)/.exec(ox)) || void 0 === Kx ? void 0 : Kx[1];
-         if (!/persistent\s*:\s*true/.test(ox) || void 0 === ix) return;
-         const Xx = [null !== (hx = Hx[rx - 2]) && void 0 !== hx ? hx : "", null !== (cx = Hx[rx - 1]) && void 0 !== cx ? cx : "", xx.slice(0, Sx)].join(" ");
-         if (/\bif\s*\(|\belse\b|\?\s*$|&&\s*$/.test(Xx)) return;
-         const Ix = null !== (Jx = null === (tx = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(ox)) || void 0 === tx ? void 0 : tx[1]) && void 0 !== Jx ? Jx : "coins";
-         Ox.push(`Line ${rx+1} sets the saved "${Ix}" back to ${ix} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${Ix}") is null.`)
-       })), Ox
+     function Ee() {
+       const ee = (0, fe.k)("lobbyLeaderboardInfo");
+       return (0, Be.useMemo)((() => function(ee) {
+         if (null === ee) return null;
+         const Me = Object.entries(ee),
+           Pe = Me.filter((ee => {
+             let [, Me] = ee;
+             return void 0 !== Me
+           }));
+         if (Pe.length === Me.length) return ee;
+         const Be = Object.fromEntries(Pe),
+           fe = Object.keys(ee).filter((ee => !Object.hasOwn(Be, ee)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${fe.join(", ")}`), Be
+       }(ee)), [ee])
```

#### 305. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8729-L8738` → after: `L22819-L22827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22819-L22827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22819-L22827) · [Before (L8729-L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8729-L8738)

```diff
-     function Dt(xx) {
-       var Hx, Ox;
-       const rx = null !== (Hx = null === (Ox = xx.split("### Parameters:")[1]) || void 0 === Ox ? void 0 : Ox.split("###")[0]) && void 0 !== Hx ? Hx : "",
-         Kx = [];
-       for (const hx of rx.split("\n")) {
-         const xx = /^\|\s*([A-Za-z_$][\w$]*)\s*\|(?:\s*`([^`]*)`)?/.exec(hx);
-         xx && "Parameter" !== xx[1] && Kx.push({
-           name: xx[1],
-           type: xx[2]
-         })
+     function Fe() {
+       const ee = (0, Qe.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: Me
+         } = (0, Ee.h)("connectedGame");
+       return () => {
+         (0, Ne.X)((() => {
+           (0, fe.k)("inGameReplay"), ee((0, Be.e)(Me))
+         }), "video_start")
```

#### 306. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8743-L8744` → after: `L22840-L22841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22840-L22841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22840-L22841) · [Before (L8743-L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8743-L8744)

```diff
-     function ot(xx) {
-       return Dt(xx).map((xx => xx.name))
+     function Ne() {
+       Ee && window.gtag("config", fe)
```

#### 307. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8748-L8772` → after: `L22844-L22847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22844-L22847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22844-L22847) · [Before (L8748-L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8748-L8772)

```diff
-     function Xt(xx, Hx) {
-       const Ox = [];
-       let rx = 0,
-         Kx = "",
-         hx = "",
-         cx = Hx;
-       for (let Jx = Hx; Jx < xx.length; Jx++) {
-         const Hx = xx[Jx];
-         if (Kx) "\\" === Hx ? Jx++ : Hx === Kx && (Kx = "");
-         else if ("/" === Hx && "/" === xx[Jx + 1]) {
-           hx += xx.slice(cx, Jx);
-           const Hx = xx.indexOf("\n", Jx);
-           Jx = -1 === Hx ? xx.length : Hx, cx = Jx
-         } else if ('"' === Hx || "'" === Hx || "`" === Hx) Kx = Hx;
-         else if ("[" === Hx || "{" === Hx || "(" === Hx) rx++;
-         else if (("]" === Hx || "}" === Hx || ")" === Hx) && rx > 0) rx--;
- ... (9 more removed lines; see GitHub link above)
+     function Qe() {
+       Ee && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${fe}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 308. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8776-L8781` → after: `L22861-L22903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22861-L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22861-L22903) · [Before (L8776-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8776-L8781)

```diff
-       var Ox;
-       if (!/^[A-Za-z_$][\w$]*$/.test(Hx)) return;
-       const rx = Hx.replaceAll("$", "\\$"),
-         Kx = `\\((?:[^()]*[\\s,])?${rx}(?![\\w$])[^()]*\\)`,
-         hx = new RegExp(`(?:const|let|var)\\s+${rx}(?![\\w$])|${rx}\\s*(?:\\+?=(?![=>])|=>)|${Kx}\\s*=>|function\\s*[\\w$]*\\s*${Kx}`, "g");
-       return 1 === (0, jH.g)(xx, hx, jH.m).length ? null === (Ox = new RegExp(`\\b(?:const|let|var)\\s+${rx}\\s*=\\s*${it}\\s*(?:;|//|$)`, "m").exec(xx)) || void 0 === Ox ? void 0 : Ox[1] : void 0
+       const Pe = new Date;
+       console.error(`${Pe.getUTCHours()}:${Pe.getUTCMinutes()}:${Pe.getUTCSeconds()}`, ee, Me, null === Me || void 0 === Me ? void 0 : Me.stack), Ne.includes(null === Me || void 0 === Me ? void 0 : Me.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0,  … [truncated]
+         reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${Me.message}\n\nPlease refresh the page.`,
+         requiresRefresh: !0,
+         canReconnect: !1,
+         automaticallyReconnect: !1
+       })), (0, Ee.logError)("warning", `${ee}\n ${Me} "\n" ${null===Me||void 0===Me?void 0:Me.stack}`);
+       const fe = ee + Me + (null === Me || void 0 === Me ? void 0 : Me.stack);
+       fe in Qe || ((0, Ee.logError)("error", `${ee}\n ${Me} "\n" ${null===Me||void 0===Me?void 0:Me.stack}`), Qe[fe] = !0)
+     }(0, fe.onGameReset)((() => {
+       Qe = {}
+     }))
+   },
+   6e3: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => le,
+ ... (27 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8784-L8861` → after: `L22906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22906) · [Before (L8784-L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8784-L8861)

```diff
-     function jt(xx, Hx, Ox) {
-       let rx;
-       const Kx = function(xx) {
-         const Hx = xx.split("\n").slice(1).map((xx => xx.trim())).find((xx => "" !== xx && !xx.startsWith("#") && !xx.startsWith("|") && !xx.startsWith("**") && !xx.startsWith("```")));
-         if (!Hx) return "";
-         const Ox = Hx.search(/\.\s/),
-           rx = -1 === Ox ? Hx : Hx.slice(0, Ox + 1);
-         return rx.length > 110 ? `${rx.slice(0,107)}...` : rx
-       }(Ox);
-       return rx = "api" === xx ? `api.${Hx}(${ot(Ox).join(", ")})${Kx?` \u2014 ${Kx}`:""}` : "callback" === xx ? `${Hx}(${ot(Ox).join(", ")})${Kx?` \u2014 ${Kx}`:""}` : "clientOption" === xx ? `${Hx}: ${function(xx){var Hx,Ox;return null!==(Hx=null===(Ox=/\*\*Type:\*\*\s*`([^`]+) … [truncated]
-       Did you mean $ {
-         Hx.map((xx => `"${xx}"`)).join(" or ")
-       } ? `:`
-       The closest name is "${Hx[0]}", which may be something
-       else.
-       `}function Tt(xx){return xx.split("\n").slice(1).map((xx=>xx.replace(/\s*\[[A-Z]+(?:,[A-Z]+)*\]\s*$/,"").trim())).filter((xx=>""!==xx&&!xx.startsWith("#")))}class Pt{constructor(xx){this.sections=void 0,this.mobTypes=void 0,this.byName=new Map,this.itemAndBlockNames=void 0, … [truncated]
- ... (62 more removed lines; see GitHub link above)
+     function be(ee) {
```

#### 310. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8863-L8994` → after: `L22908-L22916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22908-L22916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22908-L22916) · [Before (L8863-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8863-L8994)

```diff
-       const cx = Kx[1],
-         Jx = /^\s*(?:async\s+)?$/.test(xx.slice(0, Kx.index)) && /^[\w$]+\s*\([^()]*\)\s*\{/.test(xx.slice(Kx.index));
-       hx.has(cx) || rx.has(cx) || Jx || "api" !== (null === (Ox = this.byName.get(cx)) || void 0 === Ox ? void 0 : Ox.kind) || hx.set(cx, `Line ${Hx+1} calls ${cx} without "api.", so it throws there. Did you mean api.${cx}?`)
-     }
-   })), [...hx.values()]
- }
- unknownApiMethods(xx) {
-   return [...new Set([...xx.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)].map((xx => xx[1])))].filter((xx => {
-     var Hx;
-     return "api" !== (null === (Hx = this.byName.get(xx)) || void 0 === Hx ? void 0 : Hx.kind)
-   })).map((xx => {
-     const Hx = this.find(xx.replace(/([a-z])([A-Z])/g, "$1 $2"), "", 20).filter((xx => "api" === xx.kind)).slice(0, 2).map((xx => `api.${xx.name}`));
-     return `api.${xx} doesn't exist.${Hx.length?` Did you mean ${Hx.join(" or ")}?`:""}`
-   }))
- }
- unknownItemNames(xx) {
- ... (116 more removed lines; see GitHub link above)
+       if (Se.test(ee)) return 1;
+       const Pe = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         Be = Pe.replace(/[^0-9]/g, "");
+       if (Be.length > 0 && !/\p{L}/u.test(Pe)) return Math.min(Be.length, 4);
+       const fe = null !== (Me = Pe.match(Ie)) && void 0 !== Me ? Me : [];
+       if (0 === fe.length) {
+         var Ee, Ne;
+         const ee = null !== (Ee = null === (Ne = Pe.match(/\p{L}/gu)) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Ee ? Ee : 0;
+         return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), ie)
```

#### 311. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8996-L9016` → after: `L22918-L22920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22918-L22920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22918-L22920) · [Before (L8996-L9016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L8996-L9016)

```diff
-   }
-   return [...Hx]
- }
- codeWarnings(xx) {
-   let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-   const Ox = this.unknownItemNames(xx);
-   return [...this.unknownApiMethods(xx), ...this.unprefixedApiCalls(xx), ...Ox, ...this.aliasedItemNames(xx).filter((xx => {
-     const Hx = xx.slice(0, xx.indexOf('" ') + 1);
-     return !Ox.some((xx => xx.startsWith(`${Hx} `)))
-   })), ...this.reorderedComparedNames(xx), ...this.unknownComparedBlockNames(xx), ...this.madeUpStopValues(xx), ...St(xx), ...tt(xx, Hx)]
- }
- suggestNames(xx) {
-   var Hx;
-   const Ox = xx.trim().toLowerCase().replace(/\s+/g, " "),
-     rx = Object.hasOwn(yJ, Ox) ? yJ[Ox] : void 0;
-   if (rx) {
- ... (5 more removed lines; see GitHub link above)
+       const Qe = Pe.replace(/[^\p{L}]/gu, ""),
+         Fe = fe.length > 1 && "e" === fe.at(-1) && Qe.endsWith("e") && !Qe.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
+       return Math.min(fe.length - (Fe ? 1 : 0), ie)
```

#### 312. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9018-L9072` → after: `L22922-L22924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22922-L22924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22922-L22924) · [Before (L9018-L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L9018-L9072)

```diff
-   }
-   const Kx = xx.trim().replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/\s+/).map((xx => Object.hasOwn(vJ, xx) ? vJ[xx] : xx)).filter(Boolean).join(" "),
-     hx = null !== (Hx = this.namesByLowerCase.get(Ox)) && void 0 !== Hx ? Hx : this.namesByLowerCase.get(Kx);
-   if (hx) return {
-     names: [hx],
-     isSure: !0,
-     isDecided: !0
-   };
-   const cx = this.closestItemAndBlockNames(Kx),
-     Jx = xx => rt(xx).filter((xx => !Ot.has(xx) && !At.has(xx))).map(Kt),
-     tx = 1 === cx.length ? Jx(cx[0]) : [];
-   return {
-     names: cx,
-     isSure: 1 === cx.length && Jx(Kx).every((xx => tx.includes(xx))),
-     isDecided: !1
-   }
- ... (39 more removed lines; see GitHub link above)
+ 
+     function ve(ee) {
+       return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 313. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9184-L9586` → after: `L22927-L22929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22927-L22929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22927-L22929) · [Before (L9184-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L9184-L9586)

```diff
- function Yt(xx, Hx) {
-   const Ox = [],
-     rx = Kx => {
-       Fx().isCallExpression(Kx) && Kx.expression.getText(xx) === Hx && Ox.push(Kx), Fx().forEachChild(Kx, rx)
-     };
-   return rx(xx), Ox
- }
- const Ft = /^"([^"]+)" isn't an item or block name\b.*Did you mean "([^"]+)"\?$/,
-   ut = /^"([^"]+)" isn't a block or item name, so comparing with it\b.*Did you mean "([^"]+)"\?$/,
-   dt = /^"([^"]+)" (?:is an item, not a block|isn't a block or item name, so comparing a block with it)\b.*Did you mean "([^"]+)"\?$/,
-   Gt = /^([\w$]+) can't use "([^"]+)" to stop anything\. Did you mean "([^"]+)"\?$/,
-   bt = /^Line \d+ calls ([\w$]+) without "api\.", so it throws there\. Did you mean (api\.[\w$]+)\?$/,
-   Mt = /^Line \d+ uses "([\w$]+)", which is never set, so it throws there\. Did you mean "([\w$]+)"\?$/,
-   Qt = /^Line \d+ uses "global", which World Code doesn't have\b/,
-   mt = /^([\w$.]+) has no setting called "([^"]+)"\. Did you mean "([^"]+)"\?$/,
-   st = /^([\w$.]+) can't take null as [\w$]+ \(value (\d+)\): leave it out,/,
- ... (387 more removed lines; see GitHub link above)
+     function ne(ee) {
+       const Me = ee.replace(/[^\p{L}]/gu, "");
+       return Me.length >= 2 && Me === Me.toUpperCase() && Me !== Me.toLowerCase()
```

#### 314. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9598-L9800` → after: `L22932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22932) · [Before (L9598-L9800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L9598-L9800)

```diff
- function KS(xx, Hx) {
-   const Ox = Array.from(xx.querySelectorAll(".WorldCodeAiModelGroup")),
-     rx = Ox.findIndex((xx => xx.contains(Hx)));
-   if (rx < 0) return !1;
-   const Kx = xx.getBoundingClientRect(),
-     hx = Hx => xx.scrollTop + Hx.top - Kx.top,
-     cx = hx(Hx.getBoundingClientRect()) + Hx.getBoundingClientRect().height,
-     Jx = xx.scrollHeight - xx.clientHeight,
-     tx = Ox.slice(0, rx + 1).map((xx => hx(xx.getBoundingClientRect()))).filter((xx => cx - xx <= Kx.height + 1));
-   if (0 === tx.length) return !1;
-   const Sx = tx.filter((xx => xx <= Jx + 1)),
-     Dx = Sx.length > 0 ? Math.max(...Sx) : Math.min(...tx);
-   return Dx > Jx && (xx.style.paddingBottom = (parseFloat(getComputedStyle(xx).paddingBottom) || 0) + Dx - Jx + "px"), xx.scrollTop = Dx, !0
- }
- 
- function hS(xx) {
- ... (187 more removed lines; see GitHub link above)
+     function Ae(ee, Me) {
```

#### 315. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9802-L10161` → after: `L22934-L22973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22934-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22934-L22973) · [Before (L9802-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L9802-L10161)

```diff
-       return (0, cx.jsx)(JS, {
-         name: xx,
-         hint: Hx,
-         choice: rx,
-         selected: ix(rx) && !(null === rx && jx.picked && null === Nx),
-         radioName: Gx,
-         onSelect: () => {
-           Xx(rx), GJ.unpick()
-         },
-         onChosen: Ox
-       }, null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.modelId) && void 0 !== Kx ? Kx : "botxd")
-     };
-   return (0, cx.jsxs)("div", {
-     className: "WorldCodeAiModelList",
-     role: "radiogroup",
-     "aria-labelledby": Hx,
- ... (344 more removed lines; see GitHub link above)
+       const ie = Me && (0, Be.l)(Me),
+         de = null !== (Pe = null === ie || void 0 === ie ? void 0 : ie.syllableMs) && void 0 !== Pe ? Pe : Be.e,
+         Ze = function(ee) {
+           const Me = [];
+           for (const Be of (0, fe.xc)(ee))
+             if ("string" === typeof Be)
+               for (const ee of Be.split(/(\s+)/)) {
+                 if ("" === ee) continue;
+                 if (/^\s+$/.test(ee)) {
+                   Me.push({
+                     kind: "space",
+                     text: ee
+                   });
+                   continue
+                 }
+                 if (!Se.test(ee)) {
+ ... (24 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10163-L10195` → after: `L22975-L23011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22975-L23011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L22975-L23011) · [Before (L10163-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10163-L10195)

```diff
-               0 === Ox.length ? Px({
-                 keyId: xx.id,
-                 text: `${Hx} listed no models, so your models stay as they were.`
-               }) : AJ.refreshModels(xx.id, Ox, {
-                 key: xx.key,
-                 baseUrl: xx.baseUrl
-               }) && Px({
-                 keyId: xx.id,
-                 text: `${Hx}'s models are up to date.`
-               })
-             } catch (Ox) {
-               Px({
-                 keyId: xx.id,
-                 text: Uc(Ox instanceof Ec ? Ox.problem : "failed", xx.provider)
-               })
-             }
- ... (17 more removed lines; see GitHub link above)
+           return Me
+         }(ee),
+         Ie = [];
+       let Ae = [];
+       for (const Be of Ze) "space" !== Be.kind && (Ae.push(Be), me.test(Be.text) && (Ie.push(Ae), Ae = []));
+       Ie.push(Ae);
+       const ae = [];
+       let oe = 0;
+       for (const Be of Ie) {
+         var we, Je;
+         const ee = null !== (we = null === (Je = Be.at(-1)) || void 0 === Je ? void 0 : Je.text) && void 0 !== we ? we : "",
+           Me = Oe.test(ee),
+           Pe = Re.test(ee),
+           fe = Be.map((ee => "word" === ee.kind ? be(ee.text) : 1)),
+           Ze = fe.findLastIndex((ee => ee > 0));
+         for (const [Oe, Re] of Be.entries()) {
+ ... (21 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10245-L10354` → after: `L23014-L23049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23014-L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23014-L23049) · [Before (L10245-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10245-L10354)

```diff
-     }), [Kx]), "custom" === Ox) return (0, cx.jsx)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: (0, cx.jsx)("p", {
-       className: "WorldCodeAiAiSettingsNote",
-       children: "Paste the key for that server, or leave it empty if it doesn't need one. It goes only to that server, never to Bloxd."
-     })
-   });
-   const tx = Ox ? Qc[Ox] : null;
-   return (0, cx.jsxs)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: [(0, cx.jsxs)("ul", {
-       ref: Jx,
-       id: "WorldCodeAiKeyExplainerLines",
-       className: "WorldCodeAiKeyExplainerLines",
-       children: [(0, cx.jsx)("li", {
-         children: tx ? `An API key works like a password for ${tx.shortName}'s AI (it isn't your ${tx.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
- ... (94 more removed lines; see GitHub link above)
+       return {
+         pieces: Ze.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
+           kind: "icon",
+           icon: ee.text,
+           delayMs: ee.delayMs
+         } : {
+           kind: "word",
+           text: ee.text,
+           delayMs: ee.delayMs
+         })),
+         blips: ae
+       }
+     }
+     var ae = Pe(1355),
+       oe = Pe(1415),
+       we = Pe(2273);
+ ... (20 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10356-L10607` → after: `L23051-L23053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23051-L23053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23051-L23053) · [Before (L10356-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10356-L10607)

```diff
-         if (!ix || !mx) return;
-         const Hx = AJ.addKey({
-           provider: ix,
-           key: Fx(ix),
-           baseUrl: "custom" === ix && null !== (xx = ec(Px)) && void 0 !== xx ? xx : void 0,
-           models: mx
-         }, nx, null === tx || void 0 === tx ? void 0 : tx.id);
-         ("" !== Gx.trim() || tx) && AJ.renameKey(Hx, Gx), Sx()
-       })() : (async () => {
-         const Hx = nc(Nx);
-         Ax(Hx), qx(null);
-         const Ox = null !== ix && void 0 !== ix ? ix : lc(Hx),
-           rx = Fx(Ox, Hx);
-         if ("" === rx && "custom" !== Ox) return void Rx("Paste your key first.");
-         if (!Ox) return void Rx("Pick the company your key is from.");
-         const Kx = "custom" === Ox ? ec(Px) : null;
- ... (236 more removed lines; see GitHub link above)
+         "space" === Ee.kind && (" " !== Ee.text || "icon" !== (null === (Be = ee[fe + 1]) || void 0 === Be ? void 0 : Be.kind)) ? (Pe.length > 0 && Me.push(Pe), Me.push([Ee]), Pe = []) : Pe.push(Ee)
+       }
+       return Pe.length > 0 && Me.push(Pe), Me
```

#### 319. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10609-L10653` → after: `L23055-L23058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23055-L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23055-L23058) · [Before (L10609-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10609-L10653)

```diff
-     uS(xx)
-   }
- }
- 
- function uS(xx) {
-   const Hx = xx.getBoundingClientRect().top;
-   for (const Ox of Array.from(xx.querySelectorAll(".WorldCodeAiModelGroup"))) {
-     const xx = Ox.querySelector(".WorldCodeAiModelGroupHeader");
-     if (!xx) continue;
-     const rx = Hx + xx.offsetHeight,
-       Kx = Array.from(Ox.querySelectorAll(".WorldCodeAiModelRow")).some((xx => xx.getBoundingClientRect().bottom > rx + 2));
-     xx.classList.toggle("Unpinned", !Kx)
-   }
- }
- 
- function dS(xx) {
- ... (29 more removed lines; see GitHub link above)
+   },
+   39206: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => fe
```

#### 320. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10655-L10662` → after: `L23060-L23088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23060-L23088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23060-L23088) · [Before (L10655-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10655-L10662)

```diff
-     const rx = null === (Hx = Nx.current) || void 0 === Hx ? void 0 : Hx.querySelector(".WorldCodeAiModelMenuList"),
-       Kx = null === Ox || void 0 === Ox ? void 0 : Ox.closest(".WorldCodeAiModelRow");
-     rx && Kx && FS(rx, Kx);
-     const hx = () => {
-       rx && uS(rx)
-     };
-     null === rx || void 0 === rx || rx.addEventListener("scroll", hx, {
-       passive: !0
+     const Be = [{
+       maxDist: 30,
+       timeBetweenSoftChecks: 1e3,
+       softUpdateDist: 2,
+       hardUpdateDist: 10
+     }, {
+       maxDist: 200,
+       timeBetweenSoftChecks: 2e3,
+       softUpdateDist: 5,
+       hardUpdateDist: 20
+     }, {
+       maxDist: 1 / 0,
+       timeBetweenSoftChecks: 5e3,
+       softUpdateDist: 30,
+       hardUpdateDist: 100
+     }];
+ ... (13 more added lines; see GitHub link above)
```

#### 321. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10664-L10669` → after: `L23090-L23109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23090-L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23090-L23109) · [Before (L10664-L10669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10664-L10669)

```diff
-     const cx = xx => {
-         var Hx;
-         null !== (Hx = Ix.current) && void 0 !== Hx && Hx.contains(xx.target) || Xx(!1)
-       },
-       Jx = xx => {
-         "Escape" === xx.key && (xx.stopPropagation(), xx.preventDefault(), SS.close() || Ax())
+     var Be = Pe(666),
+       fe = Pe(36),
+       Ee = Pe(10410);
+     const Ne = "replayFileKeptForReload",
+       Qe = "replayFileKeptForReloadAt",
+       Fe = "replayFileKeptForReloadTab",
+       ge = 3e5,
+       Ue = 5e3;
+     async function Ke(ee, Me) {
+       const Pe = Date.now(),
+         Ee = {
+           at: Pe,
+           bytes: ee,
+           source: Me
+         },
+         ge = await Promise.race([(async () => await fe.g.setItem(Qe, Pe) && fe.g.setItem(Ne, Ee))(), (0, Be.T)(Ue).then((() => !1))]);
+ ... (4 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10671-L10775` → after: `L23111-L23113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23111-L23113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23111-L23113) · [Before (L10671-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10671-L10775)

```diff
-     return document.addEventListener("pointerdown", cx), document.addEventListener("keydown", Jx, !0), () => {
-       null === rx || void 0 === rx || rx.removeEventListener("scroll", hx), document.removeEventListener("pointerdown", cx), document.removeEventListener("keydown", Jx, !0)
-     }
-   }), [ix]);
-   const fx = Kx && null !== Sx,
-     Tx = fx ? "Bot.xd (free) \xb7 once" : Sx ? dS(Sx) : ox ? zJ : "Bot.xd (free)";
-   return (0, cx.jsxs)("div", {
-     ref: Ix,
-     className: "WorldCodeAiModelChipRow",
-     onBlur: xx => {
-       var Hx;
-       !ix || !xx.relatedTarget || null !== (Hx = Ix.current) && void 0 !== Hx && Hx.contains(xx.relatedTarget) || Xx(!1)
-     },
-     children: [(0, cx.jsxs)("button", {
-       ref: jx,
-       className: hx()("WorldCodeAiModelChip", ix && "Open"),
- ... (89 more removed lines; see GitHub link above)
+       fe.l.setItem(Fe, Ke)
+     }
+     async function ke() {
```

#### 323. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10777-L10846` → after: `L23115-L23126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23115-L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23115-L23126) · [Before (L10777-L10846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10777-L10846)

```diff
-       Ox(null !== (Hx = xx.error) && void 0 !== Hx ? Hx : new Error("IndexedDB transaction aborted"))
-     }
-   }))
- }
- var QS = Ox(39258);
- const mS = (0, rx.memo)((function(xx) {
-   let {
-     change: Hx,
-     marked: Ox
-   } = xx;
-   const Kx = (0, rx.useMemo)((() => rK(Hx.before, Hx.after)), [Hx]),
-     Jx = [];
-   for (let rx = 0; rx < Kx.length; rx++) {
-     if ("same" !== Kx[rx].kind) {
-       Jx.push(Kx[rx]);
-       continue
- ... (54 more removed lines; see GitHub link above)
+       const Me = fe.l.getItem(Fe);
+       null !== Me && fe.l.removeItem(Fe);
+       const Pe = Date.now(),
+         Be = await fe.g.getItem(Qe),
+         Ue = null !== Me && Pe - Me.at <= ge,
+         Ke = null !== Me && Be === Me.at;
+       let ke = null;
+       if (null !== Be && (Ke || ("number" !== typeof Be || Pe - Be > ge)) && (ke = Ue && Ke && Me.hU ? await fe.g.getItem(Ne) : null, await Promise.all([fe.g.removeItem(Qe), fe.g.removeItem(Ne)])), !Ue) return null;
+       if ((null === (ee = ke) || void 0 === ee ? void 0 : ee.at) !== Me.at) throw new Error(Ee.b.replayNotKept.text);
+       return {
+         bytes: ke.bytes,
+         source: ke.source
```

#### 324. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10849-L11090` → after: `L23129-L23292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23129-L23292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23129-L23292) · [Before (L10849-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L10849-L11090)

```diff
-   }
- }
- 
- function nS(xx) {
-   return Array.isArray(xx) && xx.every((xx => {
-     if ("object" !== typeof xx || null === xx || !("id" in xx) || !("at" in xx) || !("label" in xx) || !("files" in xx)) return !1;
-     const Hx = xx.files;
-     return "object" === typeof Hx && null !== Hx && Object.values(Hx).every((xx => "string" === typeof xx))
-   }))
- }
- 
- function lS(xx, Hx) {
-   return Hx ? function(xx, Hx) {
-     if (!Hx) return [...xx];
-     const Ox = new Map;
-     for (const rx of [...Hx, ...xx]) Ox.set(rx.id, rx);
- ... (226 more removed lines; see GitHub link above)
+   },
+   39425: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Be,
+       h: () => Ee,
+       i: () => fe
+     });
+     const Be = [9];
+ 
+     function fe(ee) {
+       return Be.includes(ee)
+     }
+ 
+     function Ee(ee) {
+       return null !== ee && ee >= 3 && ee < Be[0]
+     }
+ ... (148 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11092-L11102` → after: `L23294-L23307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23294-L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23294-L23307) · [Before (L11092-L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11092-L11102)

```diff
-       children: [(0, cx.jsx)("input", {
-         className: "WorldCodeAiInput WorldCodeAiQuestionInput",
-         value: Jx,
-         maxLength: OH,
-         placeholder: "Add a note about your game",
-         "aria-label": "Add a note about your game",
-         onChange: xx => {
-           tx(xx.target.value)
-         },
-         onKeyDown: xx => {
-           xx.stopPropagation()
+       Ee = ee => ee.length >= 2,
+       Ne = ee => "specialAction" !== ee.kind,
+       Qe = (ee, Me) => {
+         if (null === ee || null === Me) return ee === Me;
+         if (ee.kind !== Me.kind) return !1;
+         switch (ee.kind) {
+           case "reload":
+             return !0;
+           case "specialAction":
+             return ee.action === Me.action;
+           case "customButton":
+             return ee.id === Me.id && ee.icon === Me.icon;
+           case "touchButton":
+             return ee.label === Me.label
```

#### 326. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11104-L11221` → after: `L23309-L23326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23309-L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23309-L23326) · [Before (L11104-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11104-L11221)

```diff
-       }), (0, cx.jsx)("button", {
-         className: "WorldCodeAiSecondaryButton",
-         type: "submit",
-         disabled: "" === Jx.trim() || ox,
-         children: ox ? "Adding\u2026" : "Add"
-       })]
-     }), Xx && (0, cx.jsxs)("p", {
-       className: "WorldCodeAiHint",
-       children: ["That's ", 8, " notes, the most it keeps: delete one to add another."]
-     }), Sx && (0, cx.jsx)("p", {
-       className: "WorldCodeAiAboutError",
-       children: Sx
-     }), (0, cx.jsx)("p", {
-       className: "WorldCodeAiAboutHeading",
-       children: "In your code now"
-     }), Ix ? (0, cx.jsxs)("ul", {
- ... (102 more removed lines; see GitHub link above)
+       }
+   },
+   10168: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ue,
+       e: () => ie,
+       h: () => Ke,
+       j: () => de
+     });
+     var Be = Pe(59),
+       fe = Pe(26),
+       Ee = Pe(1697),
+       Ne = Pe(10177),
+       Qe = Pe(10187);
+     let Fe = null;
+     const ge = () => Fe,
+ ... (2 more added lines; see GitHub link above)
```

#### 327. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11223-L11330` → after: `L23328-L23368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23328-L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23328-L23368) · [Before (L11223-L11330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11223-L11330)

```diff
-       children: rx < Ox ? `Build step ${Ox+1} anyway` : `Build step ${Ox+1}`
-     }), Ox < Hx.length && Ox > 0 && rx >= Ox && (0, cx.jsx)("span", {
-       className: "WorldCodeAiHint",
-       children: "Try each step in your world before the next."
-     }), Ox === Hx.length && (0, cx.jsx)("span", {
-       className: "WorldCodeAiHint",
-       children: "Every step is asked for."
-     })]
-   })
- }
- 
- function BS(xx, Hx, Ox) {
-   return `${xx}\n\nYou asked me: "${Hx}" ${null===Ox?"I don't mind: choose what works best.":`My answer: ${Ox.replace(/\.$/,"")}.`} Build it now, without asking again.`
- }
- 
- function ZS(xx) {
- ... (92 more removed lines; see GitHub link above)
+       Ke = () => {
+         const [ee, Me] = (0, Be.useState)(ge);
+         return (0, Ee.h)(Qe.h, Me), ee
+       };
+     let ke = !1;
+     const ie = ee => {
+         ee !== ke && (ke = ee, fe.i.cU(Qe.l, ee))
+       },
+       de = () => {
+         const [ee, Me] = (0, Be.useState)(ke);
+         return (0, Ee.h)(Qe.l, Me), ee
+       }
+   },
+   10187: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ee,
+ ... (25 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11332-L11337` → after: `L23370-L23381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23370-L23381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23370-L23381) · [Before (L11332-L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11332-L11337)

```diff
-         n: "\n",
-         t: "\t",
-         r: "\r",
-         "\\": "\\",
-         '"': '"',
-         "'": "'"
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
```

#### 329. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11339-L11366` → after: `L23383-L23389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23383-L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23383-L23389) · [Before (L11339-L11366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11339-L11366)

```diff
-       hx = "u" === xx ? Hx.slice(rx + 1, rx + 5) : "x" === xx ? Hx.slice(rx + 1, rx + 3) : "";
-     if (xx in Kx) Ox += Kx[xx];
-     else {
-       if ("" === hx || !/^[\da-f]+$/i.test(hx) || hx.length !== ("u" === xx ? 4 : 2)) return null;
-       Ox += String.fromCharCode(parseInt(hx, 16)), rx += hx.length
-     }
-   }
-   return Ox
- }
- 
- function yS(xx) {
-   const Hx = function(xx) {
-     gS.lastIndex = 0;
-     for (let Hx = gS.exec(xx); Hx; Hx = gS.exec(xx))
-       if (!CS(xx, Hx.index)) return Hx;
-     return null
- ... (12 more removed lines; see GitHub link above)
+       Qe = () => {
+         var ee, Me;
+         return (0, Be.i)(Ee, null !== (ee = null === (Me = (0, fe.f)()) || void 0 === Me ? void 0 : Me.getInventoryCursorState()) && void 0 !== ee ? ee : Ne)
+       },
+       Fe = () => {
+         var ee, Me;
+         return null !== (ee = null === (Me = (0, fe.f)()) || void 0 === Me ? void 0 : Me.isPadSteppingSlots()) && void 0 !== ee && ee
```

#### 330. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11368-L11388` → after: `L23391-L23450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23391-L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23391-L23450) · [Before (L11368-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11368-L11388)

```diff
-       const cx = Kx;
-       if ("/" === Hx && "/" === xx[Kx + 1]) {
-         const Hx = xx.indexOf("\n", Kx);
-         Kx = -1 === Hx ? xx.length : Hx, Ox.push({
-           type: "comment",
-           text: xx.slice(cx + 2, Kx).trim(),
-           start: cx,
-           end: Kx
-         });
-         continue
-       }
-       if ("/" === Hx && "*" === xx[Kx + 1]) {
-         const Hx = xx.indexOf("*/", Kx + 2);
-         if (-1 === Hx) return null;
-         Kx = Hx + 2, Ox.push({
-           type: "comment",
- ... (5 more removed lines; see GitHub link above)
+   },
+   10120: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => ke,
+       d: () => Qe,
+       e: () => Fe,
+       h: () => Ne,
+       j: () => Ee,
+       n: () => Ue,
+       q: () => Ke
+     });
+     let Be = null;
+     const fe = new Set,
+       Ee = ee => (Be = ee, () => {
+         if (Be === ee) {
+           Be = null;
+ ... (44 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11390-L11394` → after: `L23452-L23484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23452-L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23452-L23484) · [Before (L11390-L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11390-L11394)

```diff
-       if ('"' === Hx || "'" === Hx || "`" === Hx) {
-         for (Kx++; Kx < xx.length && xx[Kx] !== Hx;) {
-           if ("\\" === xx[Kx]) Kx++;
-           else if ("\n" === xx[Kx] && "`" !== Hx) return null;
-           Kx++
+   },
+   10271: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe,
+       c: () => ge,
+       f: () => Ke,
+       g: () => Ue,
+       j: () => Fe,
+       k: () => ie
+     });
+     var Be = Pe(26),
+       fe = Pe(2359),
+       Ee = Pe(1661),
+       Ne = Pe(1646);
+     const Qe = ee => {
+         var Me, Pe;
+ ... (17 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11405-L11489` → after: `L23487-L23496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23487-L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23487-L23496) · [Before (L11405-L11489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11405-L11489)

```diff
-       const Jx = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(xx.slice(Kx, Kx + 40));
-       if (Jx && ("-" !== Hx || ":" === (null === (hx = Ox[Ox.length - 1]) || void 0 === hx ? void 0 : hx.text))) {
-         Kx += Jx[0].length, Ox.push({
-           type: "number",
-           text: Jx[0],
-           start: cx,
-           end: Kx
-         });
-         continue
-       }
-       const tx = /^[A-Za-z_$][\w$]*/.exec(xx.slice(Kx, Kx + 80));
-       if (tx) Kx += tx[0].length, Ox.push({
-         type: "word",
-         text: tx[0],
-         start: cx,
-         end: Kx
- ... (69 more removed lines; see GitHub link above)
+   },
+   10260: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => fe,
+       e: () => Ne,
+       h: () => Ee,
+       l: () => Be,
+       n: () => Qe,
+       p: () => ge,
+       t: () => Ue
```

#### 333. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11491-L11668` → after: `L23498-L23546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23498-L23546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23498-L23546) · [Before (L11491-L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11491-L11668)

```diff
-     hx = Ix, Tx && "," === (null === (ox = Ox[hx]) || void 0 === ox ? void 0 : ox.text) && (hx += 2)
-   }
-   return rx.slice(0, 30)
- }
- 
- function vS(xx, Hx, Ox) {
-   const rx = yS(xx).find((xx => xx.key === Hx.key));
-   if (!rx || rx.kind !== Hx.kind || rx.raw !== Hx.raw) return null;
-   let Kx;
-   if ("number" === Hx.kind) {
-     if ("number" !== typeof Ox || !Number.isFinite(Ox)) return null;
-     Kx = String(Number(Ox.toPrecision(12)))
-   } else if ("boolean" === Hx.kind) {
-     if ("boolean" !== typeof Ox) return null;
-     Kx = Ox ? "true" : "false"
-   } else {
- ... (162 more removed lines; see GitHub link above)
+     const Be = "controllerActionWheelOpen",
+       fe = "controllerActionWheelAim",
+       Ee = "controllerActionWheelCommit",
+       Ne = "controllerActionWheelClose",
+       Qe = "controllerActionWheelPick";
+     let Fe = !1;
+     const ge = () => Fe,
+       Ue = ee => {
+         Fe = ee
+       }
+   },
+   10256: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ee,
+       g: () => fe
+     });
+ ... (33 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11670-L11696` → after: `L23548-L23565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23548-L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23548-L23565) · [Before (L11670-L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11670-L11696)

```diff
-       const hx = xx.slice(Ox, rx).find((xx => XD.test(xx)));
-       Hx.push({
-         name: void 0 === hx ? null : null !== (Kx = TD(hx)) && void 0 !== Kx ? Kx : null,
-         lines: xx.slice(Ox, rx)
-       }), Ox = rx
-     }
-   };
-   for (let Kx = 1; Kx < xx.length; Kx++)
-     if (XD.test(xx[Kx])) {
-       let Hx = Kx;
-       for (; Hx > Ox && ID(xx[Hx - 1]);) Hx--;
-       rx(Hx)
-     } return rx(xx.length), Hx
- }
- 
- function AD(xx) {
- ... (11 more removed lines; see GitHub link above)
+       return null === ee ? null : null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
+     }
+ 
+     function Ee(ee, Me) {
+       return Be.set(ee, Me), () => {
+         Be.get(ee) === Me && Be.delete(ee)
+       }
+     }
+   },
+   39061: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ue,
+       g: () => Ee,
+       i: () => ke,
+       l: () => Qe,
+       n: () => Fe,
+ ... (2 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11698-L11708` → after: `L23567-L23573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23567-L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23567-L23573) · [Before (L11698-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11698-L11708)

```diff
-     else if (Kx < Hx.length && !cx(Hx[Kx].name, Ox, hx)) rx.push({
-     removed: Hx[Kx++].lines,
-     added: []
-   });
-   else {
-     if (!(hx < Ox.length) || cx(Ox[hx].name, Hx, Kx)) {
-       rx.push({
-         removed: Hx.slice(Kx).flatMap((xx => xx.lines)),
-         added: Ox.slice(hx).flatMap((xx => xx.lines))
-       });
-       break
+     var Be = Pe(26),
+       fe = Pe(1551);
+     const Ee = "clientGameKillfeedChanged";
+     let Ne = null;
+ 
+     function Qe() {
+       return (0, fe.f)() ? null : Ne
```

#### 336. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11710-L11746` → after: `L23575-L23577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23575-L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23575-L23577) · [Before (L11710-L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11710-L11746)

```diff
-     rx.push({
-       removed: [],
-       added: Ox[hx++].lines
-     })
-   }
-   const Jx = [];
-   for (const tx of rx) {
-     const xx = Jx[Jx.length - 1],
-       Hx = [...tx.removed, ...tx.added].every(ID);
-     xx && (Hx || [...xx.removed, ...xx.added].every(ID)) ? Jx[Jx.length - 1] = {
-       removed: [...xx.removed, ...tx.removed],
-       added: [...xx.added, ...tx.added]
-     } : Jx.push(tx)
-   }
-   return Jx.every((xx => jD(xx.removed) && jD(xx.added))) ? Jx : [xx]
- }
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Fe() {
+       Be.i.cU(Ee)
```

#### 337. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11748-L11842` → after: `L23579-L23582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23579-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23579-L23582) · [Before (L11748-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11748-L11842)

```diff
-     let Hx = AD(xx);
-     if (1 === Hx.length) {
-       let rx = hx + 1;
-       const Kx = [];
-       for (; rx < Ox.length; rx++) {
-         const xx = Ox[rx];
-         if ("same" !== xx.kind || !/^[\s})\];,]+$/.test(xx.text)) break;
-         Kx.push(xx.text)
-       }
-       const cx = Kx.length > 0 ? AD({
-         removed: [...xx.removed, ...Kx],
-         added: [...xx.added, ...Kx]
-       }) : Hx;
-       cx.length > 1 && (Hx = cx, hx = rx - 1)
-     }
-     for (const Ox of Hx) rx.push({
- ... (79 more removed lines; see GitHub link above)
+ 
+     function ge(ee) {
+       return Ne = ee, Fe(), () => {
+         Ne === ee && (Ne = null, Fe())
```

#### 338. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11844-L11970` → after: `L23584-L23723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23584-L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23584-L23723) · [Before (L11844-L11970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11844-L11970)

```diff
-       const cx = function(xx, Hx, Ox) {
-           const rx = zD(xx.added),
-             Kx = zD(xx.removed),
-             hx = rx.filter((xx => Kx.includes(xx))),
-             cx = rx.filter((xx => !hx.includes(xx))),
-             Jx = Kx.filter((xx => !hx.includes(xx))),
-             tx = new Map([...PD(xx.removed), ...PD(xx.added)]),
-             Sx = [...hx, ...cx].filter((xx => tx.has(xx))),
-             Dx = (Hx, Ox) => {
-               return {
-                 names: Hx,
-                 configKeys: Hx.includes("CONFIG") ? (rx = xx.added, rx.flatMap((xx => {
-                   const Hx = /^\s+(\w+)\s*:/.exec(xx);
-                   return Hx ? [Hx[1]] : []
-                 }))) : [],
-                 plainWords: Hx.flatMap((xx => {
- ... (111 more removed lines; see GitHub link above)
+     }
+     const Ue = "clientGameHeldItemLabelChanged";
+     let Ke = null;
+ 
+     function ke() {
+       return (0, fe.f)() ? null : Ke
+     }
+ 
+     function ie(ee) {
+       return Ke = ee, Be.i.cU(Ue), () => {
+         Ke === ee && (Ke = null, Be.i.cU(Ue))
+       }
+     }
+   },
+   39420: (ee, Me, Pe) => {
+     Pe.d(Me, {
+ ... (124 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11972-L11991` → after: `L23725-L23731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23725-L23731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23725-L23731) · [Before (L11972-L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11972-L11991)

```diff
-         if (!hx[rx]) return xx.onlyAdds ? "adds" : "changes"
-       }))
-     }(cx.map((xx => ({
-       ...xx.about,
-       ...xx.why ? {
-         why: xx.why
-       } : {}
-     }))), Hx),
-     tx = cx.map(((xx, Hx) => {
-       let {
-         named: Ox,
-         codeNames: rx,
-         isPlain: Kx,
-         about: hx,
-         ...tx
-       } = xx;
- ... (4 more removed lines; see GitHub link above)
+       },
+       We = {
+         type: "map",
+         values: ye
+       };
+ 
+     function Ye(ee, Me) {
```

#### 340. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11993-L12106` → after: `L23733-L23738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23733-L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23733-L23738) · [Before (L11993-L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L11993-L12106)

```diff
-         ...tx,
-         label: ix,
-         codeNames: rx,
-         ...Kx && Sx ? {
-           detail: Sx
-         } : {},
-         ...ox ? {
-           also: ox
-         } : {}
-       }
-     })),
-     Sx = xx => {
-       var Hx, Ox;
-       return `${null!==(Hx=xx.also)&&void 0!==Hx?Hx:""}|${xx.label}|${null!==(Ox=xx.detail)&&void 0!==Ox?Ox:""}`
-     };
-   return tx.map((xx => {
- ... (98 more removed lines; see GitHub link above)
+         type: "record",
+         name: ee,
+         fields: [{
+           name: "x",
+           type: Me
+         }]
```

#### 341. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12109-L12135` → after: `L23741-L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23741-L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23741-L23755) · [Before (L12109-L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12109-L12135)

```diff
-   }, Nx = () => {
-     if (null !== Jx)
-       if ("number" === Ox.kind) {
-         const xx = Number(Jx.trim());
-         if ("" === Jx.trim() || !Number.isFinite(xx)) return Dx("That needs to be a number."), void tx(null);
-         jx(xx)
-       } else jx(Jx)
-   }, Ax = `WorldCodeAiSetting-${Hx}-${Ox.key}`;
-   return (0, cx.jsxs)("li", {
-     ref: Ix,
-     className: "WorldCodeAiSetting",
-     children: [(0, cx.jsxs)("label", {
-       className: "WorldCodeAiSettingLabel",
-       htmlFor: Ax,
-       children: [ox, Ox.comment && (0, cx.jsx)("code", {
-         children: Ox.key
- ... (11 more removed lines; see GitHub link above)
+     const Te = {
+         type: "array",
+         items: {
+           type: "record",
+           name: "OtherEntityDeltaEntry",
+           fields: [{
+             name: "i",
+             type: "int"
+           }, {
+             name: "v",
+             type: ["null", Ye(Oe, "boolean"), Ye(Re, "int"), Ye(ue, "double"), Ye(Ze, "string"), Ye(Se, {
+               type: "array",
+               items: "string"
+             }), Ye(re, We)]
+           }]
```

#### 342. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12137-L12163` → after: `L23757-L23772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23757-L23772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23757-L23772) · [Before (L12137-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12137-L12163)

```diff
-       }), (0, cx.jsx)("span", {
-         children: Ox.value ? "On" : "Off"
-       })]
-     }) : (0, cx.jsxs)("div", {
-       className: "WorldCodeAiSettingControl",
-       children: ["number" === Ox.kind && (0, cx.jsx)("button", {
-         className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
-         "aria-label": `Less ${ox}`,
-         disabled: !Kx,
-         onClick: () => {
-           jx(Ox.value - xD(Ox.value))
-         },
-         children: "\u2212"
-       }), (0, cx.jsx)("input", {
-         id: Ax,
-         className: "WorldCodeAiInput WorldCodeAiSettingInput",
- ... (11 more removed lines; see GitHub link above)
+       },
+       xe = {
+         type: "array",
+         items: {
+           type: "record",
+           name: "EntityDeltaEntry",
+           fields: [{
+             name: "i",
+             type: "int"
+           }, {
+             name: "v",
+             type: ["null", Ye(ge, "boolean"), Ye(Ue, "double"), Ye(Ke, "string"), Ye(ke, ye), Ye(ie, Ce), Ye(de, Te), Ye(me, {
+               type: "map",
+               values: "string"
+             })]
+           }]
```

#### 343. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12165-L12300` → after: `L23774-L23880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23774-L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23774-L23880) · [Before (L12165-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12165-L12300)

```diff
-       }), "number" === Ox.kind && (0, cx.jsx)("button", {
-         className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
-         "aria-label": `More ${ox}`,
-         disabled: !Kx,
-         onClick: () => {
-           jx(Ox.value + xD(Ox.value))
-         },
-         children: "+"
-       })]
-     }), Sx && (0, cx.jsx)("span", {
-       className: "WorldCodeAiAboutError",
-       children: Sx
-     }), hx && !Sx && (0, cx.jsx)("span", {
-       className: "WorldCodeAiSettingDone",
-       children: "\u2713 Changed in your code"
-     })]
- ... (120 more removed lines; see GitHub link above)
+       },
+       He = {
+         type: "array",
+         items: {
+           type: "record",
+           name: "ItemDeltaEntry",
+           fields: [{
+             name: "i",
+             type: "int"
+           }, {
+             name: "v",
+             type: ["null", Ye(Ie, "int"), Ye(De, "string"), Ye(ve, "double"), Ye(be, ye)]
+           }]
+         }
+       },
+       qe = {
+ ... (91 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12302-L12441` → after: `L23882-L23997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23882-L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23882-L23997) · [Before (L12302-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12302-L12441)

```diff
-         role: "assistant",
-         content: Hx
-       }], rx);
-     if (null === Dx) hx.add(Sx);
-     else if ("busy" !== Dx) return Dx
-   }
-   return null
- }
- async function gD(xx, Hx, Ox, rx) {
-   const Kx = function(xx) {
-     const Hx = [xx.text, ...xx.question ? [xx.question.question, ...xx.question.choices] : [], ...xx.plan, ...xx.notes, ...xx.actions.flatMap((xx => "switchToWorldCode" === xx.kind && xx.request ? [xx.request] : [])), ...xx.lookups.flatMap((xx => Object.values(xx.args).filter((xx … [truncated]
-       var Hx, Ox;
-       return [...null !== (Hx = xx.why) && void 0 !== Hx ? Hx : [], ...(null !== (Ox = xx.parts) && void 0 !== Ox ? Ox : []).map((xx => xx.why)), ...wD(xx.before, xx.after)]
-     })), ...xx.worldCode.flatMap((xx => CK(xx)))];
-     return Hx.map((xx => xx.trim())).filter((xx => "" !== xx)).join("\n")
-   }(Hx);
- ... (124 more removed lines; see GitHub link above)
+         name: "setBlockData",
+         type: "record",
+         fields: [{
+           name: "pos",
+           type: Le
+         }, {
+           name: "fromBlockData",
+           type: ["null", "string"],
+           default: null
+         }, {
+           name: "toBlockData",
+           type: ["null", "string"],
+           default: null
+         }]
+       }, {
+         name: "chunkAdded",
+ ... (100 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12443-L12487` → after: `L23999-L24074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L23999-L24074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L23999-L24074) · [Before (L12443-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12443-L12487)

```diff
-         })))
-       };
-     if (hx) return cx("sent"), void window.open(rx, "_blank", "noopener");
-     navigator.clipboard.writeText(Hx).then((() => {
-       cx("copied")
-     }), (xx => {
-       console.error("Couldn't copy the ChatGPT prompt", xx), cx("notCopied")
-     }))
-   };
-   return (0, cx.jsxs)(cx.Fragment, {
-     children: [(0, cx.jsx)("button", {
-       className: "WorldCodeAiPrimaryButton",
-       ...(0, yD.getAnalyticsClickAttributes)({
-         id: "ai_helper.ask_chatgpt"
-       }),
-       onClick: () => {
- ... (29 more removed lines; see GitHub link above)
+         }]
+       }, {
+         name: "lifeformHealth",
+         type: "record",
+         fields: [{
+           name: "Ue",
+           type: "string"
+         }, {
+           name: "WP",
+           type: ["null", "double"],
+           default: null
+         }, {
+           name: "YP",
+           type: ["null", "double"],
+           default: null
+         }]
+ ... (60 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12489-L12744` → after: `L24076-L24109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24076-L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24076-L24109) · [Before (L12489-L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12489-L12744)

```diff
-         }), (0, cx.jsx)(Dx.l, {
-           className: "WorldCodeAiSend",
-           ariaLabel: "Use ChatGPT's answer",
-           analyticsClick: {
-             id: "ai_helper.use_chatgpt_answer"
-           },
-           disabled: "" === tx.trim(),
-           onClick: () => {
-             hx(tx, Jx)
-           },
-           children: (0, cx.jsx)(ix.e, {
-             name: "arrow-up"
-           })
-         })]
-       })]
-     })]
- ... (240 more removed lines; see GitHub link above)
+         }, {
+           name: "victim",
+           type: "RecordedKillfeedParty"
+         }, {
+           name: "withItem",
+           type: "string"
+         }]
+       }],
+       te = [{
+         name: "position",
+         type: ye
+       }, {
+         name: "direction",
+         type: ye
+       }, {
+         name: "firstPerson",
+ ... (18 more added lines; see GitHub link above)
```

#### 347. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12746-L12934` → after: `L24111-L24115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24111-L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24111-L24115) · [Before (L12746-L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12746-L12934)

```diff
-         of ix) {
-         const xx = (0, Wx.b)(xt, Hx),
-           Ox = void 0 !== xx && cx.includes(xx) && !Sx.some((Ox => Ox.name === xx || Ox.name !== Hx && (0, Wx.b)(xt, Ox.name) === xx));
-         let rx;
-         void 0 !== Kx && Jx.getTypeAtLocation(Kx).getCallSignatures().length > 0 || cx.includes(Hx) || (rx = Ox ? `"${xx}"` : bo(Hx, cx)), tx.add(`${hx} has no setting called "${Hx}".${rx?` Did you mean ${rx}?`:Xx}`)
-       }
-       continue
-     }
-     const Rx = null !== (Ix = null === Dx || void 0 === Dx ? void 0 : Dx.initializer) && void 0 !== Ix ? Ix : Kx,
-       Ux = Rx && Fx().isExpression(Rx) ? Jx.getContextualType(Rx) : void 0;
-     if (Rx && Or(Rx, Ux, cx, Jx)) continue;
-     const qx = (null !== (ex = Ux) && void 0 !== ex && ex.isUnion() ? ex.types : ex ? [ex] : []).filter((xx => xx.isStringLiteral())).map((xx => xx.value)),
-       Lx = Hx.includes("keyof ") ? "setting" : "name",
-       Vx = null !== (jx = null === Rx || void 0 === Rx ? void 0 : Rx.getText(cx)) && void 0 !== jx ? jx : ox,
-       wx = qx.length > 0 ? null === (Nx = /^CONFIG\.([\w$]+)$/.exec(Vx)) || void 0 === Nx ? void 0 : Nx[1] : void 0;
-     if (void 0 !== wx) {
- ... (173 more removed lines; see GitHub link above)
+       }, {
+         name: "items",
+         type: {
+           type: "map",
+           values: He
```

#### 348. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12936-L12944` → after: `L24117-L24122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24117-L24122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24117-L24122) · [Before (L12936-L12944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12936-L12944)

```diff
-       })).catch((xx => {
-         throw rx = null, xx
-       })), rx),
-       hx = async xx => {
-         try {
-           return (await Kx()).transaction(bS, xx)
-         } catch (Hx) {
-           if ("indexedDB" !== Ox) throw Hx;
-           return rx = null, (await Kx()).transaction(bS, xx)
+       }, {
+         name: "camera",
+         type: {
+           type: "record",
+           name: "ReplayCameraState",
+           fields: te
```

#### 349. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12946-L12950` → after: `L24124-L24190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24124-L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24124-L24190) · [Before (L12946-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12946-L12950)

```diff
-       }, cx = async () => {
-         if ("unknown" === Ox) try {
-           await Kx(), Ox = "indexedDB"
-         } catch {
-           Ox = "fallback"
+       }, {
+         name: "hotbar",
+         type: ["null", {
+           type: "record",
+           name: "HotbarFieldDelta",
+           fields: [{
+             name: "fullSlotsArray",
+             type: "boolean"
+           }, {
+             name: "entries",
+             type: {
+               type: "array",
+               items: ze
+             }
+           }]
+         }],
+ ... (51 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12952-L12970` → after: `L24192-L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24192-L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24192-L24196) · [Before (L12952-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12952-L12970)

```diff
-         return "indexedDB" === Ox
-       };
-     return {
-       getItem: async Hx => {
-         if (!await cx()) return xx.getItem(Hx);
-         const Ox = await (async xx => {
-           const Hx = await hx("readonly"),
-             Ox = Hx.objectStore(bS).get(xx);
-           return await MS(Hx), Ox.result
-         })(Hx);
-         return void 0 === Ox ? xx.getItem(Hx) : Ox
-       },
-       setItem: async (Hx, Ox) => {
-         if (!await cx()) return xx.setItem(Hx, Ox);
-         try {
-           const xx = await hx("readwrite");
- ... (3 more removed lines; see GitHub link above)
+       }, {
+         name: "ephemeralEvents",
+         type: {
+           type: "array",
+           items: he
```

#### 351. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12972-L12983` → after: `L24198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24198) · [Before (L12972-L12983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12972-L12983)

```diff
-       },
-       update: async (Hx, Ox) => {
-         if (!await cx()) throw new Error("No IndexedDB: read and write localforage instead");
-         const rx = await xx.getItem(Hx).catch((() => null)),
-           Kx = await hx("readwrite"),
-           Jx = Kx.objectStore(bS);
-         let tx;
-         const Sx = Jx.get(Hx);
-         return Sx.onsuccess = () => {
-           tx = Ox(void 0 === Sx.result ? rx : Sx.result), Jx.put(tx, Hx)
-         }, await MS(Kx), tx
-       }
+       }), ee
```

#### 352. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12985-L13020` → after: `L24200-L24224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24200-L24224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24200-L24224) · [Before (L12985-L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L12985-L13020)

```diff
-   }(hc.e),
-   go = new class {
-     constructor(xx, Hx) {
-       this.store = xx, this.signal = Hx, this.Wo = new Map
-     }
-     watch(xx, Hx) {
-       var Ox, rx;
-       return null !== (Ox = null === (rx = this.signal) || void 0 === rx ? void 0 : rx.listen((Ox => {
-         if (Ox !== xx) return;
-         const rx = this.load(xx).then((async Hx => lS(Hx, await this.read(xx))));
-         this.Wo.set(xx, rx), rx.then(Hx)
-       }))) && void 0 !== Ox ? Ox : () => {}
-     }
-     list(xx) {
-       return this.load(xx)
-     }
- ... (20 more removed lines; see GitHub link above)
+     const MM = {
+       name: "editState",
+       type: {
+         type: "record",
+         name: "ReplayEditState",
+         fields: [{
+           name: "cameraKeyframes",
+           type: {
+             type: "array",
+             items: {
+               type: "record",
+               name: "ReplayCameraKeyframe",
+               fields: [{
+                 name: "IK",
+                 type: "int"
+               }, {
+ ... (9 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13022-L13177` → after: `L24226-L24241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24226-L24241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24226-L24241) · [Before (L13022-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L13022-L13177)

```diff
-           }].slice(-30)
-         },
-         cx = this.load(xx).then((async Hx => this.save(xx, (xx => hx(Hx, xx)))));
-       this.Wo.set(xx, cx.then((xx => {
-         let {
-           snapshots: Hx
-         } = xx;
-         return Hx
-       })));
-       const {
-         snapshots: Jx,
-         isSaved: tx
-       } = await cx;
-       var Sx;
-       tx && (null === (Sx = this.signal) || void 0 === Sx || Sx.post(xx));
-       return Jx
- ... (140 more removed lines; see GitHub link above)
+           }
+         }, {
+           name: "playbackMark",
+           type: ["null", {
+             type: "record",
+             name: "ReplayPlaybackMark",
+             fields: [{
+               name: "inTick",
+               type: "int"
+             }, {
+               name: "outTick",
+               type: "int"
+             }]
+           }],
+           default: null
+         }]
```

#### 354. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13180-L13865` → after: `L24244-L24304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24244-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24244-L24304) · [Before (L13180-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L13180-L13865)

```diff
-     Ox(), Hx.addEventListener("scroll", Ox, {
-       passive: !0
-     });
-     const rx = "function" === typeof ResizeObserver ? new ResizeObserver(Ox) : null;
-     return null === rx || void 0 === rx || rx.observe(Hx), null === rx || void 0 === rx || rx.observe(xx), () => {
-       Hx.removeEventListener("scroll", Ox), null === rx || void 0 === rx || rx.disconnect()
-     }
-   }), [hx]), (0, cx.jsx)("div", {
-     ref: Kx,
-     className: "WorldCodeAiChips WorldCodeAiFollowUps",
-     children: Hx.map((xx => (0, rx.createElement)("button", {
-       ...Lt.e,
-       key: xx,
-       className: "WorldCodeAiChip",
-       onClick: () => {
-         Ox(xx)
- ... (670 more removed lines; see GitHub link above)
+     let PM;
+ 
+     function BM(ee) {
+       if (9 === ee) return PM ??= (Me = [{
+         name: "meta",
+         type: {
+           type: "record",
+           name: "RecordingMeta",
+           fields: [{
+             name: "formatVersion",
+             type: "int"
+           }, {
+             name: "recordedAt",
+             type: "string"
+           }, {
+             name: "qO",
+ ... (45 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13868-L13947` → after: `L24307-L24314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24307-L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24307-L24314) · [Before (L13868-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L13868-L13947)

```diff
-         xx.scrollTo({
-           top: Kx
-         })
-       } else xx.scrollTo({
-         top: xx.scrollHeight
-       })
-     }), [rH, hH, DH, IH, OH, zH]), (0, rx.useEffect)((() => {
-       rH.entries = hH, rH.dismissedErrorCounts.set(Ux.key, ZH)
-     }), [rH, hH, ZH, Ux.key]), (0, rx.useEffect)((() => () => {
-       var xx;
-       null === (xx = xO.current) || void 0 === xx || xx.abort(), iO(),
-         function() {
-           var xx;
-           null === (xx = Dc) || void 0 === xx || xx.tearDownNotification()
-         }()
-     }), []), (0, rx.useEffect)((() => {
- ... (64 more removed lines; see GitHub link above)
+       }, {
+         name: "ticks",
+         type: {
+           type: "array",
+           items: {
+             type: "record",
+             name: "RecordingTick",
+             fields: eM()
```

#### 356. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13950-L13975` → after: `L24317-L24330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24317-L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24317-L24330) · [Before (L13950-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L13950-L13975)

```diff
-         return null !== (Ox = rx) && void 0 !== Ox ? Ox : zt(xx)
-       }(uO, Mx) : {
-         text: ""
-       }), [uO, Mx]),
-       GO = function(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux;
-         const Ox = NO();
-         return jH(!1), TH(!1), SH((rx => [...rx, {
-           ...xx,
-           id: Ox,
-           target: Hx
-         }])), Ox
-       },
-       bO = xx => xx.target.key === Ux.key,
-       MO = (xx, Hx) => {
-         SH((Ox => Ox.map((Ox => Ox.id === xx ? {
- ... (10 more removed lines; see GitHub link above)
+       }, MM], Qe().Type.forSchema({
+         type: "record",
+         name: "RecordingState",
+         fields: Me
+       }, {
+         EK: Object.create(null)
+       })), PM;
+       var Me
+     }
+     var fM = Pe(4123);
+     let EM, NM, QM, FM;
+     const gM = 12;
+     var UM, KM;
+     const kM = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 2, 16, null, 107, 4, 108, 109, !0, 15, 104, 10, 5, 11, 9, 33554432, 67108864];
```

#### 357. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13978-L13980` → after: `L24333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24333) · [Before (L13978-L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L13978-L13980)

```diff
-       return !!eJ(GJ.getState()) && (kJ().then((Hx => {
-         Hx || xx()
-       })), !0)
+       return typeof gP !== kM[5] && gP ? (new gP).decode(new UP(ee)) : typeof KP !== kM[5] && KP ? KP.from(ee).toString("utf-8") : dP(ee)
```

#### 358. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13982-L14086` → after: `L24335-L24369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24335-L24369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24335-L24369) · [Before (L13982-L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L13982-L14086)

```diff
-     const nO = xx => {
-         !YH && sO(xx) || xx()
-       },
-       lO = async function(xx, Hx) {
-         var rx;
-         let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const {
-           check: hx = void 0 === Hx,
-           about: cx = (null !== Hx && void 0 !== Hx ? Hx : xx.trim()),
-           planStep: Jx,
-           wordsOnly: tx = !1,
-           asked: Sx,
-           failedEdits: Dx,
-           isAutoFix: ox = !1,
-           autoFixRound: ix = 0,
-           useFree: Xx,
- ... (89 more removed lines; see GitHub link above)
+ 
+     function dM() {}
+ 
+     function mM() {
+       mM = function() {}
+     }
+     var OM, RM;
+     mM(UM = {}, KM = ["Xg;MgG22vV!EOy.H@c.o@W&Yp2XP&}zA}[F", 'IgE"xeOOULNE;1g^v^LmHpYOKDoZe%c', "ht,auu4eSeIP_UklH4x.V<,", '0Z,:R<#2+>P("K|Hu[J+c=]e&y@Np9(l66,ay(]Dj/H%jIMtB4*IcmzDqR', "UvO67=LK3cd2fRTCIRRa}9aAOLn>`F", "xs>.EPE=i/a|TlOAX{vM4.MDhR:PWRZt2%E6|u,nFg;k@}GifAyfTa/96/v" … [truncated]
+       var ee, Me, Pe, Be = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+ ... (19 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14088-L14110` → after: `L24371-L24427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24371-L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24371-L24427) · [Before (L14088-L14110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14088-L14110)

```diff
-         const cH = {
-             lookups: Tx,
-             lookupRound: ax,
-             worldCodeFiles: Px,
-             viewedPaths: zx
-           },
-           tH = {
-             retry: dx,
-             retryShown: Hx,
-             chatGpt: null === xH || void 0 === xH ? void 0 : xH.chatGpt,
-             retryOptions: {
-               check: Lx,
-               about: cx,
-               planStep: Jx,
-               wordsOnly: tx,
-               useFree: Gx,
- ... (7 more removed lines; see GitHub link above)
+     }()), (() => {
+       function ee(ee) {
+         return typeof UM[ee] === kM[5] ? UM[ee] = function(ee) {
+           var Me, Pe, Be, fe, Ee, Ne, Qe;
+           for (mM(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = kM[0], Ee = kM[0], Ne = -kM[1]), Qe = kM[0]; Qe < Pe; Qe++) {
+             var Fe = 'R14]!z<%_8/#2:v|&{5EPYjnDi)mF`6fC[HXWxbkB=+"GhI*yaS3AQlJ~cewMZ97t@N$dsgO}o.?r;0T,Kp(uUL>qV^'.indexOf(Me[Qe]);
+             if (Fe !== -kM[1])
+               if (Ne < kM[0]) Ne = Fe;
+               else {
+                 mM(Ne += Fe * kM[12], fe |= Ne << Ee, Ee += (Ne & kM[13]) > kM[14] ? kM[15] : kM[16]);
+                 do {
+                   mM(Be.push(fe & kM[3]), fe >>= kM[2], Ee -= kM[2])
+                 } while (Ee > kM[9]);
+                 Ne = -kM[1]
+               }
+           }
+ ... (41 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14112-L14169` → after: `L24429-L24450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24429-L24450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24429-L24450) · [Before (L14112-L14169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14112-L14169)

```diff
-           },
-           iH = new AbortController;
-         xO.current = iH;
-         const XH = rH.turns;
-         XH.requestStarted(KH, void 0 !== Wx);
-         const IH = xS(sH.current);
-         try {
-           var jH, AH;
-           const xx = Date.now(),
-             Ox = dx.startsWith(Ai),
-             rx = null === nx || void 0 === nx ? void 0 : nx.model.name;
-           vH(xx), oH(Bx ? {
-             phase: "thinking",
-             startedAt: xx,
-             playingThrough: Ox,
-             isSuperBot: !0
- ... (42 more removed lines; see GitHub link above)
+             return Ne > -kM[1] && Be.push((fe | Ne << Ee) & kM[3]), iM(Be)
+           }(KM[ee]) : UM[ee]
+         }
+         Qe(103);
+         const Fe = new DataView(Pe[Qe(kM[27])], Pe[Qe(105) + Qe(106)], gM),
+           ge = new Uint32Array(Me);
+         mM(ge[Qe(kM[21])](Be), ge[Qe(kM[21])](ee, kM[22]), ge[kM[15]] = Fe[Qe(kM[23]) + Qe(kM[24])](kM[0], kM[25]), ge[kM[16]] = Fe[Qe(kM[23]) + Qe(kM[24])](kM[22], kM[25]), ge[kM[26]] = Fe[Qe(kM[23]) + Qe(kM[24])](kM[2], kM[25]));
+         const Ue = new Uint32Array(Me),
+           Ke = new Uint8Array(Ue[Qe(kM[27])]);
+         for (let ke = kM[0], ie = fe; ke < Ne[Qe(110)]; ke += Me * kM[22], ie++) {
+           function de(ee) {
+             var Me, Pe, Be, fe, Ee, Ne, Qe;
+             for (mM(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = kM[0], Ee = kM[0], Ne = -kM[1]), Qe = kM[0]; Qe < Pe; Qe++) {
+               var Fe = 'h8OL/S{eg^;DFajwdxV&}Z+:(l7Af=Rt.$N>mIK?1~Mv,*5B!6Q9)oy#GzskbWY3nq_TPHC]@2<0pXr["i4J`cu%EU|'.indexOf(Me[Qe]);
+               if (Fe !== -kM[1])
+                 if (Ne < kM[0]) Ne = Fe;
+ ... (6 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14171-L14262` → after: `L24452-L24475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24452-L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24452-L24475) · [Before (L14171-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14171-L14262)

```diff
-               }), null) : "personalInfo" === Hx || "unsafe" === Hx ? (Kx(Hx), null) : hx
-             };
-           let Sx = Bx || px ? null !== Fx && void 0 !== Fx ? Fx : dx : await hx();
-           if (null === Sx) return;
-           const ix = null !== (jH = null === ux || void 0 === ux ? void 0 : ux.files) && void 0 !== jH ? jH : fO.current,
-             Xx = Px ? {
-               ...ix,
-               ...Px
-             } : ix,
-             Ix = {
-               request: dx,
-               files: Xx,
-               activePath: bx,
-               errors: sx.slice(-5),
-               history: Cx,
-               codeBlock: HH,
- ... (76 more removed lines; see GitHub link above)
+             }
+             return Ne > -kM[1] && Be.push((fe | Ne << Ee) & kM[3]), iM(Be)
+           }
+ 
+           function me(ee) {
+             return typeof UM[ee] === kM[5] ? UM[ee] = de(KM[ee]) : UM[ee]
+           }
+           mM(ge[kM[10]] = ie, Ue[me(111)](ge));
+           for (let Re = kM[0]; Re < kM[28]; Re++) mM(Ee(Ue, kM[0], kM[22], kM[2], kM[10]), Ee(Ue, kM[1], kM[29], kM[31], kM[15]), Ee(Ue, kM[18], kM[7], kM[28], kM[16]), Ee(Ue, kM[17], kM[9], kM[30], kM[26]), Ee(Ue, kM[0], kM[29], kM[28], kM[26]), Ee(Ue, kM[1], kM[7], kM[30], kM[1 … [truncated]
+           for (let ue = kM[0]; ue < Me; ue++) Ue[ue] += ge[ue];
+           const Oe = Math[me(112)](Me * kM[22], Ne[me(113)] - ke);
+           for (let Ze = kM[0]; Ze < Oe; Ze++) {
+             function Se(ee) {
+               var Me, Pe, Be, fe, Ee, Ne, Qe;
+               for (mM(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = kM[0], Ee = kM[0], Ne = -kM[1]), Qe = kM[0]; Qe < Pe; Qe++) {
+                 var Fe = 'ay]{0_osAL^JZE*5D[enP@Q=SjptNF3V2iK}xC!O6fq)&XzlkHmWdMUchIRG~$1.B7u:";g/Yb#?w8T49>|v(`<,%+r'.indexOf(Me[Qe]);
+ ... (8 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14277-L14313` → after: `L24478-L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24478-L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24478-L24487) · [Before (L14277-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14277-L14313)

```diff
-             }(qx, {
-               signal: iH.signal,
-               tools: yx,
-               canNudge: !tx,
-               onProgress: xx => {
-                 const Hx = Date.now(),
-                   rx = xx.model !== rH;
-                 if (rH = xx.model, !rx && Hx - xH < 150) return;
-                 xH = Hx;
-                 const Kx = function(xx, Hx) {
-                   const Ox = function(xx) {
-                       return xx.replace(/<think>[\s\S]*?(?:<\/think>|$)/g, "")
-                     }(xx),
-                     rx = UD.exec(Ox);
-                   let Kx = rx ? Ox.slice(0, rx.index) : Ox;
-                   Kx = Kx.replace(/<[\w_]*$/, "").trim();
- ... (21 more removed lines; see GitHub link above)
+               return Ne > -kM[1] && Be.push((fe | Ne << Ee) & kM[3]), iM(Be)
+             }
+ 
+             function re(ee) {
+               return typeof UM[ee] === kM[5] ? UM[ee] = Se(KM[ee]) : UM[ee]
+             }
+ 
+             function Ie() {
+               function ee(ee) {
+                 return ee[kM[1]] * kM[33] + (ee[kM[0]] < kM[0] ? kM[32] | ee[kM[0]] : ee[kM[0]])
```

#### 363. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14315-L14424` → after: `L24489-L24499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24489-L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24489-L24499) · [Before (L14315-L14424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14315-L14424)

```diff
-             })
-           }, PH = (GH = null === (AH = GJ.getState().status) || void 0 === AH ? void 0 : AH.provider, WJ[null !== GH && void 0 !== GH ? GH : "ovh"]), zH = xx => {
-             HO.current = null, XH.drop(KH), MO(KH, {
-               isNotice: !0
-             }), GO({
-               role: "assistant",
-               text: "unsafe" === xx ? "That answer didn't pass Bloxd's safety check, so it isn't shown. Try again, or ask in a different way." : "Bloxd's safety check couldn't look at that answer, so it isn't shown. Try again in a minute.",
-               changes: [],
-               status: "offered",
-               isNotice: !0,
-               ...tH
-             })
-           }, YH = async () => {
-             var xx;
-             const Hx = Date.now();
-             vH(Hx), oH({
- ... (94 more removed lines; see GitHub link above)
+ 
+               function Me(ee) {
+                 switch (((ee & kM[32]) !== kM[0]) * kM[1] + (ee < kM[0]) * kM[18]) {
+                   case kM[0]:
+                     return [ee % kM[32], Math.trunc(ee / kM[33])];
+                   case kM[1]:
+                     return [ee % kM[32] - kM[32], Math.trunc(ee / kM[33]) + kM[1]];
+                   case kM[18]:
+                     return [((ee + kM[32]) % kM[32] + kM[32]) % kM[32], Math.round(ee / kM[33])];
+                   case kM[17]:
+                     return [ee % kM[32], Math.trunc(ee / kM[33])]
```

#### 364. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14439-L14449` → after: `L24510-L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24510-L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24510-L24529) · [Before (L14439-L14449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14439-L14449)

```diff
-             if ("answered" === Ax.kind) return HO.current = Ax.chat, {
-               ...Ax.reply,
-               promptVersion: Tc(ix)
-             };
-             if ("refused" === Ax.kind) return Kx(Ax.safety), "stopped";
-             if ("blocked" === Ax.kind) return zH(Ax.safety), "stopped";
-             HO.current = null, lH = "free";
-             const fx = GJ.getState(),
-               Tx = "unavailable" === Ax.kind && eJ(fx);
-             return Tx && kJ(), {
-               fallbackNotice: Tx ? "You don't have any Super Bot.xd usage left, so Bot.xd is answering this one." : RJ(Ax.kind, fx.status)
+             re(114) in dM && Ie(), Ne[ke + Ze] ^= Ke[Ze]
+           }
+         }
+       }
+     })();
+     const uM = [0, 1, 8, 255, "d", 3, 78, "length", "f", "undefined", void 0, 112, 4, 19, 246, 249, 63, 6, "fromCodePoint", 7, 12, "push", "a", 2, 75, 52, 192, "g", 91, 5, 8191, 88, 13, 14, "c", null, 10, 9, "b", 41, 248, 122, "e", 21, 132, !1, 62, 171, 179, 89, 136, 127, 128, 12 … [truncated]
+ 
+     function ZM(ee) {
+       return typeof OM[ee] === uM[9] ? OM[ee] = function(ee) {
+         var Me, Pe, Be, fe, Ee, Ne, Qe;
+         for (IM(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = uM[0], Ee = uM[0], Ne = -uM[1]), Qe = uM[0]; Qe < Pe; Qe++) {
+           var Fe = 'wRjkWAX<.ZMO@B!D%Eml5)|Hv#S:e7TJgP3dr?]U^"i,ynfL(;zsF=q}$ua8+NY&cxV*1b/CI4ht`{KG_6~p9o2[0>Q'.indexOf(Me[Qe]);
+           if (Fe !== -uM[1])
+             if (Ne < uM[0]) Ne = Fe;
+             else {
+               IM(Ne += Fe * uM[28], fe |= Ne << Ee, Ee += (Ne & uM[30]) > uM[31] ? uM[32] : uM[33]);
+ ... (4 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14451-L14512` → after: `L24531-L24612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24531-L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24531-L24612) · [Before (L14451-L14512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14451-L14512)

```diff
-           };
-           let FH, mH, sH, nH, lH = Gx || AJ.getState().keys.length > 0 ? "free" : void 0,
-             eH = !1;
-           if (void 0 !== ux) nH = null, FH = {
-             answer: pD(ux.reply)
-           }, mH = "simple", lH = "pastedFromChatGpt", Kh += 1, Sh();
-           else if (nx) {
-             const Hx = {
-               format: lh(nx.model.callFormat),
-               nativeTools: !0 === nx.model.nativeTools
-             };
-             mH = Hx.format;
-             const Kx = [...Qx(Hx)];
-             var fH;
-             if (nH = {
-                 responder: "key",
- ... (46 more removed lines; see GitHub link above)
+         }
+         return Ne > -uM[1] && Be.push((fe | Ne << Ee) & uM[3]), SM(Be)
+       }(RM[ee]) : OM[ee]
+     }
+ 
+     function SM(...ee) {
+       return ee[uM[7]] = uM[1], typeof gP !== uM[9] && gP ? (new gP).decode(new UP(ee[uM[0]])) : typeof KP !== uM[9] && KP ? KP.from(ee[uM[0]]).toString("utf-8") : dP(ee[uM[0]])
+     }
+ 
+     function rM() {}
+ 
+     function IM() {
+       IM = function() {}
+     }
+     IM(OM = {}, RM = ['$HMtwGoEpqO:"I*#YqN<[z2YWc^`b;nl]7k', ',S{htp&74aMt1WAlHf4gUdFmGD/)4vp"sxDP9bsBJm', 'W7Et7L;",!xFZ9JHtnhA?_q_5c/{d:xvzw', "lZEK,d$f8xJFT?]#}(ZKXY.2%mVmO~gT,u<PD6>RL@", "*Zb}%]jvOx/m}!I]Q=V.>88&Q5h_5D;^_$DZ", "I!T}sahff8OId~z^}^4sL~*R", "B^~gH`NLy![{/!=eVZ8= … [truncated]
+       IM(ee[uM[7]] = uM[0], ee[-uM[6]] = [function() {
+ ... (66 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14514-L14564` → after: `L24614-L24616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24614-L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24614-L24616) · [Before (L14514-L14564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14514-L14564)

```diff
-           } else {
-             const xx = Bx ? await YH() : null;
-             if ("stopped" === xx) return;
-             if (xx && !("fallbackNotice" in xx)) {
-               var TH;
-               FH = xx, nH = {
-                 responder: "super_bot_xd",
-                 model: PH.name,
-                 promptVersion: xx.promptVersion
-               }, mH = null !== (TH = PH.callFormat) && void 0 !== TH ? TH : "simple", lH = {
-                 model: zJ,
-                 isSuperBot: !0
-               }, eH = !0
-             } else {
-               if (Bx) {
-                 const xx = await hx();
- ... (35 more removed lines; see GitHub link above)
+ 
+             function Ee(...ee) {
+               return ee[uM[7]] = uM[1], typeof OM[ee[uM[0]]] === uM[9] ? OM[ee[uM[0]]] = fe(RM[ee[uM[0]]]) : OM[ee[uM[0]]]
```

#### 367. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14567-L14769` → after: `L24620-L24659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24620-L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24620-L24659) · [Before (L14567-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14567-L14769)

```diff
-           const pH = vo(),
-             EH = OK(FH.answer, mH, Xx, bx, pH.callbackNames(), HH ? jx.d : void 0, IH, new Set([WK(Xx, bx, HH), bx, ...zx, ...Object.keys(null !== Px && void 0 !== Px ? Px : {})].filter((xx => null !== xx))), pH.realName),
-             RH = tx ? {
-               ...EH,
-               changes: [],
-               failedEdits: [],
-               inPlace: !1,
-               worldCode: [],
-               plan: [],
-               actions: []
-             } : EH;
-           if (!eH && !Ex) {
-             const xx = Date.now();
-             vH(xx), oH({
-               phase: "screening",
-               startedAt: xx,
- ... (187 more removed lines; see GitHub link above)
+           return [uM[0], uM[1], uM[23], uM[5], uM[12], uM[29], uM[17], uM[19]].map(((...Me) => (Me[uM[7]] = uM[1], ee(120) in rM && function(...ee) {
+             IM(ee[uM[7]] = uM[0], ee[-uM[46]] = function(...Me) {
+               return IM(Me[uM[7]] = uM[5], Me[uM[5]] = {}), Me[uM[23]].length !== Me[uM[0]].length + Me[uM[1]].length ? uM[45] : ee[uM[38]](Me[uM[0]], Me[uM[1]], Me[uM[23]], uM[0], uM[0], uM[0], Me[uM[5]])
+             }, ee[uM[38]] = function(...Me) {
+               return IM(Me[uM[7]] = uM[19], Me[uM[22]] = uM[45]), Me[uM[29]] >= Me[uM[23]].length ? uM[66] : Me[uM[17]]["" + Me[uM[5]] + Me[uM[12]] + Me[uM[29]]] !== uM[10] ? Me[uM[17]]["" + Me[uM[5]] + Me[uM[12]] + Me[uM[29]]] : (Me[uM[23]][Me[uM[29]]] === Me[uM[0]][Me[uM[5]]] & … [truncated]
+             }, console.log(ee[-uM[46]]))
+           }(), parseInt(Pe[function(...ee) {
+             return ee[uM[7]] = uM[1], typeof OM[ee[uM[0]]] === uM[9] ? OM[ee[uM[0]]] = function(...ee) {
+               for (IM(ee[uM[7]] = uM[1], ee[uM[44]] = 'NKzsOAMdbeZBofYrWCQ]50x+?4wv2#*%`/1&n;)[J3GqtLV^u@ajX:<_li"gyS!R=kD$6pI7PEmF.THU,c9}~>(h8{|', ee[uM[23]] = "" + (ee[uM[0]] || ""), ee[uM[34]] = ee[uM[23]].length, ee[uM[32]] = [], ee[uM[29]] = uM[0], ee[uM[17]] = uM[0], ee[uM … [truncated]
+                 if (ee[uM[37]] = ee[uM[44]].indexOf(ee[uM[23]][ee[uM[43]]]), ee[uM[37]] !== -uM[1])
+                   if (ee[uM[27]] < uM[0]) ee[uM[27]] = ee[uM[37]];
+                   else {
+                     IM(ee[uM[27]] += ee[uM[37]] * uM[28], ee[uM[29]] |= ee[uM[27]] << ee[uM[17]], ee[uM[17]] += (ee[uM[27]] & uM[30]) > uM[31] ? uM[32] : uM[33]);
+                     do {
+                       IM(ee[uM[32]].push(ee[uM[29]] & uM[3]), ee[uM[29]] >>= uM[2], ee[uM[17]] -= uM[2])
+                     } while (ee[uM[17]] > uM[19]);
+ ... (24 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14771-L14790` → after: `L24661-L24690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24661-L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24661-L24690) · [Before (L14771-L14790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14771-L14790)

```diff
-           const pO = 0 === iO.length ? gH.actions.find((xx => "switchToWorldCode" === xx.kind)) : void 0,
-             EO = gH.changes.length > 0 && !sO && mx,
-             RO = sO ? gH.changes.map((xx => ({
-               path: xx.path,
-               text: xx.before
-             }))) : void 0,
-             UO = BH.length > 0 && xO && !!gx,
-             qO = UO && !EO;
-           if (BH.length > 0) {
-             const xx = GO({
-               role: "assistant",
-               text: "This is the part of the change that goes in World Code.",
-               changes: BH,
-               status: "offered",
-               warnings: UH(BH, !1),
-               answeredBy: lH,
- ... (4 more removed lines; see GitHub link above)
+         FM(fe(Me[uM[0]]), Be, uM[1], Ee);
+         const Ne = new Uint8Array(gM + Ee[Pe(uM[52])]);
+         return IM(Ne[Pe(uM[53])](Be), Ne[Pe(uM[53])](Ee, gM)), Ne
+       }, QM = (...ee) => {
+         function Me(...ee) {
+           return ee[uM[7]] = uM[1], typeof OM[ee[uM[0]]] === uM[9] ? OM[ee[uM[0]]] = function(...ee) {
+             for (IM(ee[uM[7]] = uM[1], ee[uM[54]] = '"v.]<?1y2~8@#)/034oGAj6OS{KqlY*|uH+t>rfb[wBpQhZLNiPJVRemC$}^&`_IUnD;k5x=ac79T%FXE,Md:!z(sWg', ee[-uM[47]] = "" + (ee[uM[0]] || ""), ee[uM[57]] = ee[-uM[47]].length, ee[-uM[55]] = [], ee[uM[29]] = uM[0], ee[uM[17]] = uM[0], ee[u … [truncated]
+               if (ee[uM[58]] = ee[uM[54]].indexOf(ee[-uM[47]][ee[-uM[56]]]), ee[uM[58]] !== -uM[1])
+                 if (ee[uM[59]] < uM[0]) ee[uM[59]] = ee[uM[58]];
+                 else {
+                   IM(ee[uM[59]] += ee[uM[58]] * uM[28], ee[uM[29]] |= ee[uM[59]] << ee[uM[17]], ee[uM[17]] += (ee[uM[59]] & uM[30]) > uM[31] ? uM[32] : uM[33]);
+                   do {
+                     IM(ee[-uM[55]].push(ee[uM[29]] & uM[3]), ee[uM[29]] >>= uM[2], ee[uM[17]] -= uM[2])
+                   } while (ee[uM[17]] > uM[19]);
+                   ee[uM[59]] = -uM[1]
+                 } return ee[uM[59]] > -uM[1] && ee[-uM[55]].push((ee[uM[29]] | ee[uM[59]] << ee[uM[17]]) & uM[3]), SM(ee[-uM[55]])
+ ... (14 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14792-L14863` → after: `L24692-L24694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24692-L24694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24692-L24694) · [Before (L14792-L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14792-L14863)

```diff
-           if ("stopped" === (AO ? await cr(iO, XO, {
-               replaced: RO,
-               signal: iH.signal
-             }) : "none")) return void GO({
-             role: "assistant",
-             text: "Stopped.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0
-           });
-           const LO = xx => ({
-             request: xx(dx),
-             guardWords: xx(Sx)
-           });
-           KO.length > 0 && qH((xx => [...KO.map((xx => {
- ... (56 more removed lines; see GitHub link above)
+ 
+           function Qe(...ee) {
+             return ee[uM[7]] = uM[1], typeof OM[ee[uM[0]]] === uM[9] ? OM[ee[uM[0]]] = Ne(RM[ee[uM[0]]]) : OM[ee[uM[0]]]
```

#### 370. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14865-L14871` → after: `L24696-L24714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24696-L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24696-L24714) · [Before (L14865-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14865-L14871)

```diff
-           const wO = !!Vx && 0 === BH.length && !VO && ("switchToWorldCode" === (null === pO || void 0 === pO ? void 0 : pO.kind) || xO && gH.worldCode.length > 0);
-           if (wO) {
-             const xx = "switchToWorldCode" === (null === pO || void 0 === pO ? void 0 : pO.kind) ? pO.request : null;
-             Or(null !== xx && void 0 !== xx ? xx : gH.worldCode.length > 0 ? Fi(gH.worldCode) : "", {
-               leavesChangeBehind: EO,
-               hasWorldCodePart: gH.worldCode.length > 0
-             })
+           throw Qe(131), new Error(Pe)
+         }
+         const Be = new Uint8Array(ee[uM[1]][Me(uM[44])](gM));
+         FM(fe(ee[uM[0]]), ee[uM[1]][Me(uM[44])](uM[0], gM), uM[1], Be);
+         const Ee = new(fM[uM[34]][Me(133) + uM[42]])({
+           [Me(134)]: uM[66]
+         });
+         if (Ee[Me(135)](Be), Ee[Me(uM[50])] || !Ee[Me(137)]) {
+           function Fe(...ee) {
+             for (IM(ee[uM[7]] = uM[1], ee[uM[22]] = 'Buv7Am,/KH]Dzg6w$er1=bjUP}?T(VNJIC`+l<fdGSox{nXY@Q%)a_~yL&qp3:[E4s".R^0|>*;89!Wc52#FtZMikOh', ee[uM[67]] = "" + (ee[uM[0]] || ""), ee[uM[5]] = ee[uM[67]].length, ee[uM[4]] = [], ee[-uM[69]] = uM[0], ee[uM[17]] = uM[0], ee[uM[68 … [truncated]
+               if (ee[uM[54]] = ee[uM[22]].indexOf(ee[uM[67]][ee[-uM[32]]]), ee[uM[54]] !== -uM[1])
+                 if (ee[uM[68]] < uM[0]) ee[uM[68]] = ee[uM[54]];
+                 else {
+                   IM(ee[uM[68]] += ee[uM[54]] * uM[28], ee[-uM[69]] |= ee[uM[68]] << ee[uM[17]], ee[uM[17]] += (ee[uM[68]] & uM[30]) > uM[31] ? uM[32] : uM[33]);
+                   do {
+                     IM(ee[uM[4]].push(ee[-uM[69]] & uM[3]), ee[-uM[69]] >>= uM[2], ee[uM[17]] -= uM[2])
+ ... (3 more added lines; see GitHub link above)
```

#### 371. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14873-L14901` → after: `L24716-L24718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24716-L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24716-L24718) · [Before (L14873-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14873-L14901)

```diff
-           if (sO && CH.length > 0 && Ux < 3 && (!(wO || UO || VO) || EO) && (MO(QO, {
-               warningsSentBack: !0
-             }), qH((xx => [{
-               id: NO(),
-               text: (0, QS.A)(CH),
-               shown: 1 === CH.length ? "Fix this line" : "Fix these lines",
-               check: !1,
-               isAutoFix: !0,
-               autoFixRound: Ux + 1,
-               replaced: RO,
-               until: Date.now() + ii
-             }, ...xx]))), xO && cO.length > 0 && (sO || 0 === gH.changes.length && !FH.isCutShort && !yH && !FH.hasCallsFromReasoning) && !zO && 0 === CH.length && 0 === iO.length && 0 === KO.length && Ux < 3 && !wO && !UO && !VO && qH((xx => [{
-               id: NO(),
-               text: QS.r,
-               shown: oi,
-               replaced: RO,
- ... (13 more removed lines; see GitHub link above)
+ 
+           function ge(...ee) {
+             return ee[uM[7]] = uM[1], typeof OM[ee[uM[0]]] === uM[9] ? OM[ee[uM[0]]] = Fe(RM[ee[uM[0]]]) : OM[ee[uM[0]]]
```

#### 372. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14903-L14945` → after: `L24720-L24734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24720-L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24720-L24734) · [Before (L14903-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14903-L14945)

```diff
-         } catch (QH) {
-           if (iH.signal.aborted) HO.current = null, GO({
-             role: "assistant",
-             text: "Stopped.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0,
-             ...tH.chatGpt ? tH : {}
-           });
-           else {
-             var PH;
-             const xx = QH instanceof sh ? QH.reason : "failed",
-               Ox = "unavailable" === xx && null === Mx ? null === (zH = GJ.getState()).status || null === nJ(zH) ? zH.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : "guest" === zH.status.availability ? "Log in to use Super  … [truncated]
-               rx = ("busy" === xx || "unavailable" === xx) && !nx && !Bx && void 0 === Hx && void 0 === Wx && ho.featureFlags.isOwnTopLevelSite,
-               Kx = rx ? "Bot.xd doesn't seem to be working right now." : function(xx) {
- ... (27 more removed lines; see GitHub link above)
+ 
+           function Ue(...ee) {
+             IM(ee[uM[7]] = uM[0], ee[uM[22]] = function(...Me) {
+               return Me[uM[7]] = uM[23], ee[uM[38]]({}, Me[uM[0]], Me[uM[1]])
+             }, ee[uM[38]] = function(Me, Pe, Be) {
+               var fe, Ee, Ne, Qe = {};
+               if (Me[Pe + Be] !== uM[10]) return Me[Pe + Be];
+               if (Pe === Be) return uM[66];
+               for (fe = uM[0]; fe < Pe.length; fe++) Qe[Pe[fe]] === uM[10] && (Qe[Pe[fe]] = uM[0]), Qe[Be[fe]] === uM[10] && (Qe[Be[fe]] = uM[0]), IM(Qe[Pe[fe]]++, Qe[Be[fe]]--);
+               for (Ee in Qe)
+                 if (Qe[Ee] !== uM[0]) return Me[Pe + Be] = uM[45], uM[45];
+               for (Ne = uM[1]; Ne < Pe.length; Ne++)
+                 if (ee[uM[38]](Me, Pe.substr(uM[0], Ne), Be.substr(uM[0], Ne)) && ee[uM[38]](Me, Pe.substr(Ne), Be.substr(Ne)) || ee[uM[38]](Me, Pe.substr(uM[0], Ne), Be.substr(Be.length - Ne)) && ee[uM[38]](Me, Pe.substr(Ne), Be.substr(uM[0], Be.length - Ne))) return Me[Pe + Be] … [truncated]
+               return Me[Pe + Be] = uM[45], uM[45]
+             }, console.log(ee[uM[22]]))
```

#### 373. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14947-L14948` → after: `L24736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24736) · [Before (L14947-L14948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14947-L14948)

```diff
-         } finally {
-           xO.current = null, oH(null), XH.requestEnded(KH)
+           throw ge(138) in rM && Ue(), new Error(Pe)
```

#### 374. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14950-L15011` → after: `L24738-L24793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24738-L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24738-L24793) · [Before (L14950-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L14950-L15011)

```diff
-         var zH, WH, uH, dH, GH, bH
-       }, eO = (xx, Hx, Ox, rx) => {
-         const Kx = function(xx, Hx) {
-           return "refused" === xx.problem ? null : {
-             notice: xx.problem,
-             model: Hx.model.name,
-             company: pc(Hx.provider, Hx.baseUrl, !0),
-             isServer: "custom" === Hx.provider,
-             detail: xx.detail && Rc(xx.detail, Hx.key)
-           }
-         }(xx, Hx);
-         if (!Kx) return (xx => {
-           MO(xx, {
-             leftOut: !0
-           })
-         })(Ox), void GO({
- ... (46 more removed lines; see GitHub link above)
+         return Ee[Me(139)]
+       })
+     })();
+     var DM = Pe(39425);
+     let bM;
+     var vM, nM;
+     const AM = [2, 0, 1, 160, "c", "a", 9, 248, 5, 127, 95, 8, 255, "length", 3, 18, 132, "undefined", 63, 6, "fromCodePoint", 7, 12, "push", "b", 91, 8191, 88, 13, 14, "jU", 79, 80, null, 33, 74, 184, 23, "d", 4, 75, 76, 77, 78, "version"];
+ 
+     function aM(...ee) {
+       return ee[AM[13]] = AM[2], typeof gP !== AM[17] && gP ? (new gP).decode(new UP(ee[AM[1]])) : typeof KP !== AM[17] && KP ? KP.from(ee[AM[1]]).toString("utf-8") : dP(ee[AM[1]])
+     }
+ 
+     function oM() {
+       oM = function() {}
+     }
+     oM(vM = {}, nM = [">uWP2Sd,:c", "2`.hV0e7<>,Zu*UkyM)(#Z|D", 'w"0(WE^f6B+gNR%LoR4gjW!rAcl?D', "p(=mfAQ=!K#2D,_=](uP*EV[xG", "M[<1%.6D", '1SQvnQi1"h:h5LakPqI`v', 'au?`YZuH&"~ZWGH!LD', "lb=1S7BtJqtcD", 'Q|RYyC1==!J]H8z1a1Qva5]dI[mkw"ILnnq<552f#gpxbvVlJy51d', "%;)PZFGrlbqM?V~u4Mk … [truncated]
+ ... (40 more added lines; see GitHub link above)
```

#### 375. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15024-L15035` → after: `L24815-L24816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24815-L24816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24815-L24816) · [Before (L15024-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15024-L15035)

```diff
-     function BO(xx, Hx, Ox) {
-       if (DH) {
-         if (UH.length < 3) {
-           var rx;
-           const Kx = null !== (rx = Ox.useFree) && void 0 !== rx ? rx : YH && null !== Rr;
-           Kx && FH(!1), qH([...UH, {
-             id: NO(),
-             text: xx,
-             shown: Hx,
-             ...Ox,
-             useFree: Kx
-           }])
+         function ge(ee) {
+           return typeof vM[ee] === AM[17] ? vM[ee] = Fe(nM[ee]) : vM[ee]
```

#### 376. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15037-L15059` → after: `L24818-L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24818-L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24818-L24820) · [Before (L15037-L15059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15037-L15059)

```diff
-       } else lO(xx, Hx, Ox)
-     }(0, rx.useEffect)((() => {
-       var xx, Hx, Ox;
-       const [rx, ...Kx] = UH;
-       if (DH || !rx || rO > 0) return;
-       const hx = null === (xx = rx.followUp) || void 0 === xx ? void 0 : xx.lookupOf;
-       if (void 0 !== hx && !hH.some((xx => xx.id === hx))) return void qH(Kx);
-       if (null === (Hx = rx.replaced) || void 0 === Hx ? void 0 : Hx.some((xx => {
-           var Hx;
-           let {
-             path: Ox,
-             text: rx
-           } = xx;
-           return (null !== (Hx = Mx[Ox]) && void 0 !== Hx ? Hx : "") === rx
-         }))) {
-         var cx;
- ... (7 more removed lines; see GitHub link above)
+         return {
+           [ge(83) + ge(84)]: !1,
+           [AM[44]]: Be
```

#### 377. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15062-L15082` → after: `L24823-L24846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24823-L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24823-L24846) · [Before (L15062-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15062-L15082)

```diff
-       if (void 0 !== rx.opensPath && rx.opensPath !== Qx) {
-         var Jx;
-         (null === (Jx = qO.current) || void 0 === Jx ? void 0 : Jx.id) !== rx.id && (qO.current = {
-           id: rx.id,
-           until: Date.now() + 3e3
-         }, UO.current({
-           role: "assistant",
-           text: So(rx.opensPath),
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), Rx(rx.opensPath, 1));
-         const xx = qO.current.until - Date.now();
-         if (xx > 0) {
-           const Hx = setTimeout((() => {
- ... (5 more removed lines; see GitHub link above)
+       const fe = Pe[Me(85)](AM[39]),
+         Ne = EM(Be) ? QM(Be, fe) : fe,
+         Qe = Ee[AM[30]][Me(AM[40])](Ne[Me(AM[41])], Ne[Me(AM[42]) + Me(AM[43])], Ne[Me(AM[31]) + Me(AM[32])]);
+       return {
+         [Me(86) + Me(87)]: !0,
+         [AM[44]]: Be,
+         [Me(AM[27]) + Me(89)]: Qe
+       }
+     };
+     var wM = Pe(39428),
+       JM = Pe(39437);
+ 
+     function XM(ee) {
+       return Ee.jU.from(Uint8Array.from(ee))
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 378. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15085-L15104` → after: `L24849-L24879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24849-L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24849-L24879) · [Before (L15085-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15085-L15104)

```diff
-       const tx = null !== (Ox = rx.followUp) && void 0 !== Ox ? Ox : {
-         ...void 0 === rx.shown ? {} : {
-           check: rx.check,
-           wordsOnly: rx.wordsOnly,
-           isAutoFix: rx.isAutoFix,
-           autoFixRound: rx.autoFixRound
-         },
-         useFree: rx.useFree
-       };
-       ti(tx) && eJ(GJ.getState()) ? LO !== rx.id && (VO(rx.id), kJ()) : (qH(Kx), RO.current(rx.text, rx.shown, tx))
-     }), [DH, UH, rO, Mx, hH, Qx, Rx, mO, LO]);
-     const ZO = (0, rx.useRef)(BO);
-     ZO.current = BO, (0, rx.useEffect)((() => {
-       if (vx) {
-         var xx;
-         if (null === xH || void 0 === xH || xH(), "change" === vx.action) return VH(vx), void(null === (xx = jO.current) || void 0 === xx || xx.focus());
- ... (4 more removed lines; see GitHub link above)
+     }
+ 
+     function VM(ee) {
+       if (null === ee || "object" !== typeof ee || Array.isArray(ee)) return ee;
+       const Me = Object.keys(ee);
+       if (1 !== Me.length) return ee;
+       const Pe = ee[Me[0]];
+       return null !== Pe && "object" === typeof Pe && !Array.isArray(Pe) && "x" in Pe ? Pe.x : ee
+     }
+ 
+     function yM(ee, Me) {
+       return void 0 === Me ? null : Fe.has(ee) ? null === Me ? null : JSON.stringify(Me) : Me
+     }
+ 
+     function LM(ee, Me) {
+       return null === Me && Fe.has(ee) ? null : "string" === typeof Me && Fe.has(ee) ? JSON.parse(Me) : Me
+ ... (15 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15106-L15231` → after: `L24881-L24888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24881-L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24881-L24888) · [Before (L15106-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15106-L15231)

```diff
-     }), [vx, xH]);
-     const gO = (xx, Hx, Ox) => {
-         go.add(Lx, xx, Hx, Date.now(), Ox).then(XH).catch((xx => {
-           console.error("World Code AI: couldn't keep a version of the code", xx)
-         }))
-       },
-       CO = (0, rx.useRef)(new Set),
-       kO = async function(xx, Hx) {
-         let {
-           tryAgainLater: Ox = !1
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const rx = fO.current;
-         if (xx.changes.some((xx => {
-             var Hx;
-             return (null !== (Hx = rx[xx.path]) && void 0 !== Hx ? Hx : "") !== xx.before
-           }))) return QO(xx.id, "stale"), !1;
- ... (110 more removed lines; see GitHub link above)
+       return Me
+     }
+ 
+     function TM(ee) {
+       const Me = {};
+       for (const Pe in ee) {
+         const Be = ee[Pe];
+         null !== Be && void 0 !== Be && (Me[Pe] = Be)
```

#### 380. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15233-L15438` → after: `L24890-L24912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24890-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24890-L24912) · [Before (L15233-L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15233-L15438)

```diff
-     }), [rH, Ux.key, Cx, Mx]);
-     const Hr = xx => {
-         oO((() => {
-           tx.gameBridge.send("sendChatMessage", {
-             Uc: "//export",
-             channelName: null
-           })
-         }), Math.max(0, AO.current + 600 - Date.now())), GO({
-           role: "assistant",
-           text: xx ? "Saving your game with //export, without this change. Apply it and ask me to save again to keep it too." : "Saving your game with //export. The chat says when it's saved.",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !xx || void 0
-         })
-       },
- ... (190 more removed lines; see GitHub link above)
+       return Me
+     }
+ 
+     function xM(ee, Me) {
+       return Object.prototype.hasOwnProperty.call(ee, Me)
+     }
+ 
+     function HM(ee, Me) {
+       const Pe = {};
+       for (const Be in ee) {
+         const fe = ee[Be];
+         Pe[Be] = Me(fe)
+       }
+       return Pe
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15441-L15551` → after: `L24915-L24939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24915-L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24915-L24939) · [Before (L15441-L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15441-L15551)

```diff
-     }, or = (0, rx.useCallback)((xx => xx.flatMap((xx => qo(vo(), xx, HH)))), [HH]), ir = (0, rx.useRef)({}), Xr = (0, rx.useRef)({}), Ir = (0, rx.useRef)(Promise.resolve()), jr = (0, rx.useRef)([]), Nr = (0, rx.useRef)(new Map), Ar = (0, rx.useRef)(new Map), fr = (0, rx.useRef)( … [truncated]
-       lH.current = !1, jr.current = [], Nr.current = new Map, Ar.current = new Map, fr.current = null, ir.current = {}, Xr.current = {}, pH(null)
-     }, ar = async () => {
-       if (!eH) return;
-       const xx = fO.current,
-         Hx = function(xx, Hx, Ox) {
-           return Object.entries(Hx).flatMap((Hx => {
-             var rx;
-             let [Kx, hx] = Hx;
-             const cx = Ox[Kx];
-             if (void 0 === cx) return [];
-             const Jx = new Map(yS(null !== (rx = xx[Kx]) && void 0 !== rx ? rx : "").map((xx => [xx.key, xx.value]))),
-               tx = new Map(yS(hx).map((xx => [xx.key, xx.value])));
-             let Sx = cx;
-             for (const [xx, Ox] of Jx) {
-               var Dx;
- ... (95 more removed lines; see GitHub link above)
+       return Be
+     }
+ 
+     function zM(ee, Me, Pe) {
+       const Be = {};
+       for (const fe of ee) {
+         const ee = Me[fe.i];
+         void 0 !== ee ? Be[ee] = Pe(ee, fe.v) : console.error(`Unknown Partial field index ${fe.i}`)
+       }
+       return Be
+     }
+ 
+     function pM(ee, Me) {
+       return (0, fe.M)(Me) ? null : "xO" === ee ? function(ee) {
+         return GM(de, qM(ee, JM.w, ((ee, Me) => CM(le[ee], ee, Me))))
+       }(Me) : CM(Xe[ee], ee, Me)
+ ... (9 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15553-L15554` → after: `L24941-L24955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24941-L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24941-L24955) · [Before (L15553-L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15553-L15554)

```diff
-         active: cx
-       } = fJ(), Jx = null === (Hx = Ox.findLast((xx => "assistant" === xx.role && !xx.isNotice))) || void 0 === Hx ? void 0 : Hx.id;
+         type: Me,
+         ...Pe
+       } = ee, Be = {};
+       for (const fe in Pe) {
+         const ee = Pe[fe];
+         Be[fe] = yM(fe, ee)
+       }
+       if ("chunkAdded" === Me || "chunkRemoved" === Me) Be.rle = XM(Be.rle);
+       else if ("playSound" === Me) {
+         const ee = Be.DE;
+         Be.DE = (0, fe.M)(ee) ? null : YM(ee)
+       } else if ("customKillfeed" === Me) {
+         var Ee, Ne;
+         Be.killer = YM(null !== (Ee = Be.killer) && void 0 !== Ee ? Ee : {}), Be.victim = YM(null !== (Ne = Be.victim) && void 0 !== Ne ? Ne : {})
+       }
```

#### 383. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15556-L15580` → after: `L24957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24957) · [Before (L15556-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15556-L15580)

```diff
-         activeKey: cx,
-         cutShortActions: (xx, Hx) => ({
-           canFinish: !rx && xx === Jx && (null === cx || void 0 === cx ? void 0 : cx.id) === Hx.keyId && cx.model.id === Hx.modelId,
-           onFinish: () => {
-             Kx(Hx.request, {
-               retryOf: xx,
-               continueFrom: Hx.written
-             })
-           }
-         }),
-         noticeActions: (xx, Hx, Ox) => ({
-           notice: Ox.notice,
-           onRetry: () => {
-             Kx(Hx, {
-               retryOf: xx
-             })
- ... (9 more removed lines; see GitHub link above)
+         [Me]: Be
```

#### 384. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15582-L15625` → after: `L24959-L24967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24959-L24967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24959-L24967) · [Before (L15582-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15582-L15625)

```diff
-     }({
-       entries: br,
-       busy: !!DH,
-       send: (xx, Hx) => {
-         let {
-           useFree: Ox,
-           retryOf: rx,
-           continueFrom: Kx
-         } = Hx;
-         const hx = hH.find((xx => xx.id === rx));
-         return lO(xx, null === hx || void 0 === hx ? void 0 : hx.retryShown, {
-           ...null === hx || void 0 === hx ? void 0 : hx.retryOptions,
-           useFree: Ox,
-           retryOf: rx,
-           continueFrom: Kx
-         })
- ... (28 more removed lines; see GitHub link above)
+     }
+ 
+     function sM(ee) {
+       const Me = Object.keys(ee)[0],
+         Pe = ee[Me],
+         Be = {};
+       for (const fe in Pe) {
+         const ee = Pe[fe];
+         Be[fe] = LM(fe, ee)
```

#### 385. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15627-L15649` → after: `L24969-L25002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24969-L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L24969-L25002) · [Before (L15627-L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15627-L15649)

```diff
-       const xx = setTimeout((() => {
-         vH(Date.now())
-       }), Math.max(0, (Vr - yH - 1) % 6e4 + 1 - (Date.now() - yH)));
-       return () => {
-         clearTimeout(xx)
-       }
-     }), [Vr, yH]);
-     const Br = Rr ? `${Rr.id}/${Rr.model.id}` : null;
-     (0, rx.useEffect)((() => {
-       FH(!1)
-     }), [Br]);
-     const Zr = Object.values(Mx).some((xx => "" !== xx.trim())),
-       gr = IH || fH || aH || null !== zH,
-       Cr = "aiAnswer" === zr || ("aiNotes" === zr || "aiGameSettings" === zr || "aiGear" === zr) && gr ? zr : "aiPanel",
-       kr = (0, rx.useRef)(null),
-       yr = (0, rx.useRef)(null),
- ... (7 more removed lines; see GitHub link above)
+       if ("chunkAdded" === Me || "chunkRemoved" === Me) Be.rle = lM(Be.rle);
+       else if ("playSound" === Me) {
+         const ee = Be.DE;
+         Be.DE = (0, fe.M)(ee) ? null : TM(ee)
+       } else if ("customKillfeed" === Me) {
+         var Ee, Ne;
+         Be.killer = TM(null !== (Ee = Be.killer) && void 0 !== Ee ? Ee : {}), Be.victim = TM(null !== (Ne = Be.victim) && void 0 !== Ne ? Ne : {})
+       } else "animateEntity" === Me && function(ee) {
+         const Me = null === ee || void 0 === ee ? void 0 : ee.sE;
+         if ((0, fe.M)(Me)) return;
+         for (const Pe in Me) Me[Pe].scale ??= []
+       }(Be.animationScript);
+       return {
+         type: Me,
+         ...Be
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 386. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15651-L15661` → after: `L25004-L25028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25004-L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25004-L25028) · [Before (L15651-L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15651-L15661)

```diff
-     }), [zH]), (0, rx.useEffect)((() => {
-       const xx = XO.current;
-       if (!zH || !xx) return;
-       xx.scrollTo({
-         top: 0
-       });
-       const Hx = "settings" === zH && er.current ? xx.querySelector(".WorldCodeAiModelRow.Selected") : null;
-       if (Hx && Hx.getBoundingClientRect().bottom > xx.getBoundingClientRect().bottom && !KS(xx, Hx)) {
-         const Ox = xx.getBoundingClientRect(),
-           rx = Hx.getBoundingClientRect();
-         xx.scrollTop += rx.top - Ox.top - (Ox.height - rx.height) / 2
+     }
+ 
+     function eP(ee) {
+       if ((0, fe.M)(ee)) return null;
+       return {
+         fullSlotsArray: Array.isArray(ee.slots),
+         entries: qM(ee, JM.m, ((ee, Me) => {
+           if ((0, fe.M)(Me)) return null;
+           if ("slots" === ee) {
+             const ee = Array.isArray(Me) ? function(ee) {
+               const Me = {};
+               for (let Pe = 0; Pe < ee.length; Pe++) Me[Pe] = ee[Pe];
+               return Me
+             }(Me) : Me;
+             return GM(Ae, function(ee) {
+               const Me = {};
+ ... (9 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15663-L15693` → after: `L25030-L25050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25030-L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25030-L25050) · [Before (L15663-L15693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15663-L15693)

```diff
-       return () => {
-         xx.style.paddingBottom = ""
-       }
-     }), [zH]);
-     const {
-       disclosureRef: xK,
-       gearLabelRef: HK,
-       hasGearLabel: rK
-     } = function(xx, Hx) {
-       const Ox = (0, rx.useRef)(null),
-         Kx = (0, rx.useRef)(null),
-         hx = (0, rx.useRef)(0),
-         [cx, Jx] = (0, rx.useState)(!0);
-       return (0, rx.useLayoutEffect)((() => {
-         const Hx = Ox.current;
-         if (!Hx || "undefined" === typeof ResizeObserver) return;
- ... (15 more removed lines; see GitHub link above)
+     }
+ 
+     function MP(ee) {
+       if ((0, fe.M)(ee)) return;
+       const Me = ee.fullSlotsArray;
+       return zM(ee.entries, JM.m, ((ee, Pe) => {
+         if ((0, fe.M)(Pe)) return null;
+         if ("slots" === ee) {
+           const ee = function(ee) {
+             const Me = {};
+             for (const Pe in ee) {
+               const Be = ee[Pe];
+               Me[Number(Pe)] = tM(Be)
+             }
+             return Me
+           }(VM(Pe));
+ ... (5 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15695-L15698` → after: `L25052-L25071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25052-L25071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25052-L25071) · [Before (L15695-L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15695-L15698)

```diff
-       }), [xx, Hx]), {
-         disclosureRef: Ox,
-         gearLabelRef: Kx,
-         hasGearLabel: cx
+         return VM(Pe)
+       }))
+     }
+ 
+     function PP(ee) {
+       return {
+         entities: HM(ee.entities, (ee => qM(ee, JM.l, pM))),
+         items: HM(ee.items, (ee => qM(ee, JM.o, ((ee, Me) => CM(Ge[ee], ee, Me))))),
+         camera: ee.camera,
+         hotbar: eP(ee.hotbar),
+         playerHud: (0, fe.M)(ee.playerHud) ? null : qM(ee.playerHud, JM.p, ((ee, Me) => (0, fe.M)(Me) ? null : function(ee, Me) {
+           return {
+             [ee]: Me
+           }
+         }("double", Me))),
+         effects: (0, fe.M)(ee.effects) ? null : (0, wM.j)(ee.effects),
+ ... (4 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15700` → after: `L25073-L25075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25073-L25075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25073-L25075) · [Before (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15700)

```diff
-     }(yr, gr), KK = () => {
+     }
+ 
+     function BP(ee) {
```

#### 390. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15702-L15771` → after: `L25077-L25086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25077-L25086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25077-L25086) · [Before (L15702-L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15702-L15771)

```diff
-       qH([]), null === (xx = xO.current) || void 0 === xx || xx.abort(), iO()
-     }, cK = (0, cx.jsxs)("div", {
-       className: hx()("WorldCodeAiPanel", zH && "WorldCodeAiPanel-aiView"),
-       children: [(0, cx.jsxs)("div", {
-         className: "WorldCodeAiHeader",
-         children: [(0, cx.jsx)("span", {
-           className: "WorldCodeAiTitle",
-           children: "AI Helper"
-         }), (0, cx.jsx)("span", {
-           ref: xK,
-           className: "WorldCodeAiDisclosure",
-           title: "AI can be wrong. Check its changes.",
-           children: "AI can be wrong."
-         }), gr && (0, cx.jsx)("button", {
-           ref: kr,
-           className: "WorldCodeAiLinkButton WorldCodeAiBackButton",
- ... (54 more removed lines; see GitHub link above)
+       const Pe = {
+           entities: HM(ee.entities, (ee => {
+             const Me = zM(ee, JM.l, cM),
+               Pe = Me.type ? (0, Be.z)(Me.type) : null;
+             return Pe && (Me.type = "Mesh", Me.meshKind = Pe.meshKind, Me.meshOpts = Pe.meshOpts), Me
+           })),
+           items: HM(ee.items, (ee => zM(ee, JM.o, WM))),
+           camera: {
+             ...ee.camera,
+             charging: null !== (Me = ee.camera.charging) && void 0 !== Me && Me
```

#### 391. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15773-L15878` → after: `L25088-L25178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25088-L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25088-L25178) · [Before (L15773-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15773-L15878)

```diff
-           children: "New chat"
-         }), !gr && (0, cx.jsx)(YS, {
-           step: "aiGear",
-           placement: "bottom",
-           children: (0, cx.jsxs)("button", {
-             ref: yr,
-             className: "WorldCodeAiLinkButton WorldCodeAiGear",
-             "aria-label": "AI Helper settings",
-             title: "AI Helper settings",
-             onClick: () => {
-               er.current = !1, WH("settings")
-             },
-             children: [(0, cx.jsx)(ix.e, {
-               name: "gear"
-             }), rK && (0, cx.jsx)("span", {
-               ref: HK,
- ... (90 more removed lines; see GitHub link above)
+           uiElements: zM(ee.uiElements, JM.x, ((ee, Me) => "string" === typeof Me ? JSON.parse(Me) : Me)),
+           environment: zM(ee.environment, JM.s, WM),
+           structuralEvents: ee.structuralEvents.map((ee => {
+             const Me = sM(ee);
+             return "HO" === Me.type ? (Me.fromBlockData ??= null, Me.toBlockData ??= null) : "chunkAdded" !== Me.type && "chunkRemoved" !== Me.type || (Me.sharedBlockData ??= []), Me
+           })),
+           ephemeralEvents: ee.ephemeralEvents.map((ee => sM(ee)))
+         },
+         Ee = MP(ee.hotbar);
+       return void 0 !== Ee && (Pe.hotbar = Ee), (0, fe.M)(ee.playerHud) || (Pe.playerHud = zM(ee.playerHud, JM.p, ((ee, Me) => (0, fe.M)(Me) ? null : function(ee) {
+         if (null === ee || "object" !== typeof ee || Array.isArray(ee)) return ee;
+         const Me = Object.keys(ee);
+         return 1 !== Me.length || "int" !== Me[0] && "double" !== Me[0] ? ee : ee[Me[0]]
+       }(Me)))), (0, fe.M)(ee.effects) || (Pe.effects = (0, wM.e)(ee.effects)), Pe
+     }
+     let fP, EP;
+ ... (75 more added lines; see GitHub link above)
```

#### 392. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15906-L15912` → after: `L25181-L25214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25181-L25214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25181-L25214) · [Before (L15906-L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15906-L15912)

```diff
-         }), "addKey" === zH && (0, cx.jsx)(aS, {
-           editing: null !== GH && void 0 !== GH ? GH : void 0,
-           onAdded: () => {
-             er.current = !0, WH(dH.current)
-           },
-           onOpenSettings: () => {
-             er.current = !1, WH("settings")
+           return Ne > -RP[1] && Be.push((fe | Ne << Ee) & RP[3]), ZP(Be)
+         }), uP(RP[28]) in rP && Ne(), DP(Qe = void 0, Fe = {
+           [uP(92)]: function(...ee) {
+             function Me(...ee) {
+               return ee[RP[4]] = RP[1], typeof NP[ee[RP[0]]] === RP[10] ? NP[ee[RP[0]]] = function(...ee) {
+                 for (DP(ee[RP[4]] = RP[1], ee[RP[15]] = 'i%Bd4^*/U2aP5:z"sAQrO$XjM7c;|qGx<Ww?[mICvN}K{t1g)9yV]SRYJ&#n=bZ3o+6.h>Ee8FH`lfp~k,(u@!D_TL0', ee[-RP[42]] = "" + (ee[RP[0]] || ""), ee[-RP[44]] = ee[-RP[42]].length, ee[-RP[48]] = [], ee[RP[29]] = RP[0], ee[RP[47]] = RP[0], … [truncated]
+                   if (ee[RP[45]] = ee[RP[15]].indexOf(ee[-RP[42]][ee[RP[43]]]), ee[RP[45]] !== -RP[1])
+                     if (ee[RP[46]] < RP[0]) ee[RP[46]] = ee[RP[45]];
+                     else {
+                       DP(ee[RP[46]] += ee[RP[45]] * RP[28], ee[RP[29]] |= ee[RP[46]] << ee[RP[47]], ee[RP[47]] += (ee[RP[46]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                       do {
+                         DP(ee[-RP[48]].push(ee[RP[29]] & RP[3]), ee[RP[29]] >>= RP[2], ee[RP[47]] -= RP[2])
+                       } while (ee[RP[47]] > RP[19]);
+                       ee[RP[46]] = -RP[1]
+                     } return ee[RP[46]] > -RP[1] && ee[-RP[48]].push((ee[RP[29]] | ee[RP[46]] << ee[RP[47]]) & RP[3]), ZP(ee[-RP[48]])
+               }(QP[ee[RP[0]]]) : NP[ee[RP[0]]]
+ ... (18 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15914-L15921` → after: `L25216-L25247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25216-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25216-L25247) · [Before (L15914-L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15914-L15921)

```diff
-         }, null !== (Yx = null === GH || void 0 === GH ? void 0 : GH.id) && void 0 !== Yx ? Yx : "new"), fH && (0, cx.jsx)(qS, {
-           notes: NH,
-           outline: JH(Mx, new Set(vo().callbackNames())),
-           lF: Wr,
-           onDelete: xx => {
-             Co.remove(Lx, xx).then(AH).catch((xx => {
-               console.error("World Code AI: couldn't delete a note", xx)
-             }))
+         }), Me === Ee(100) + Ee(101)) {
+         function ge(...ee) {
+           for (DP(ee[RP[4]] = RP[1], ee[RP[51]] = 'E.6PC/!w}k^"HoBID+3lh]RWjFN7fi[{cT94&,x:ez5)v?qdmrZ`YJ;aASLb#*8Xy%M~Os|1><QK2G(=g@UpVn$tu0_', ee[RP[6]] = "" + (ee[RP[0]] || ""), ee[RP[50]] = ee[RP[6]].length, ee[RP[53]] = [], ee[RP[38]] = RP[0], ee[RP[17]] = RP[0], ee[RP[46]]  … [truncated]
+             if (ee[RP[52]] = ee[RP[51]].indexOf(ee[RP[6]][ee[RP[24]]]), ee[RP[52]] !== -RP[1])
+               if (ee[RP[46]] < RP[0]) ee[RP[46]] = ee[RP[52]];
+               else {
+                 DP(ee[RP[46]] += ee[RP[52]] * RP[28], ee[RP[38]] |= ee[RP[46]] << ee[RP[17]], ee[RP[17]] += (ee[RP[46]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                 do {
+                   DP(ee[RP[53]].push(ee[RP[38]] & RP[3]), ee[RP[38]] >>= RP[2], ee[RP[17]] -= RP[2])
+                 } while (ee[RP[17]] > RP[19]);
+                 ee[RP[46]] = -RP[1]
+               } return ee[RP[46]] > -RP[1] && ee[RP[53]].push((ee[RP[38]] | ee[RP[46]] << ee[RP[17]]) & RP[3]), ZP(ee[RP[53]])
+         }
+ 
+         function Ue(...ee) {
+           return ee[RP[4]] = RP[1], typeof NP[ee[RP[0]]] === RP[10] ? NP[ee[RP[0]]] = ge(QP[ee[RP[0]]]) : NP[ee[RP[0]]]
+ ... (16 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15923-L15938` → after: `L25249-L25347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25249-L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25249-L25347) · [Before (L15923-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15923-L15938)

```diff
-         }), !gr && hH.map(((xx, Hx) => {
-           var Ox, Kx, tx, Dx, ox, ix, Xx, Ix;
-           const jx = bO(xx),
-             Nx = mr && (null === (Ox = hH[Hx - 1]) || void 0 === Ox ? void 0 : Ox.target.key) !== xx.target.key,
-             Ax = 0 === xx.changes.length,
-             fx = Ax && !!xx.failedEdits && !xx.question && !xx.worldCode,
-             Tx = xx.failedEdits && (0, cx.jsx)(zi, {
-               failed: xx.failedEdits,
-               nothingChanged: Ax,
-               defaultOpen: !xx.byItself,
-               isElsewhere: !jx,
-               onRetry: xx.id !== Mr || DH || 0 !== UH.length ? void 0 : () => {
-                 lO(QS.r, oi, {
-                   about: Gr(xx.id),
-                   failedEdits: xx.failedEdits
-                 })
+ 
+           function Me(...ee) {
+             if (ee[RP[4]] = RP[1], !ee[RP[0]]) return -RP[1];
+             const Pe = Me(ee[RP[0]].left),
+               Be = Me(ee[RP[0]].right),
+               fe = Math.abs(Pe - Be);
+             if (Pe === 1 / 0 || Be === 1 / 0 || fe > RP[1]) return 1 / 0;
+             return Math.max(Pe, Be) + RP[1]
+           }
+           window[ee(RP[133]) + ee(104) + ee(RP[97]) + RP[58]] = {
+             buildCharacterMap: function(...ee) {
+               ee[RP[4]] = RP[1];
+               const Me = {};
+               for (let Pe of ee[RP[0]].replace(/[^w]/g, "").toLowerCase()) Me[Pe] = Me[Pe] + RP[1] || RP[1];
+               return Me
+             },
+ ... (83 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15940` → after: `L25349-L25432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25349-L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25349-L25432) · [Before (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15940)

```diff
-             });
+               for (ee[RP[4]] = RP[1], DP(ee[RP[15]] = Pe ? Me(RP[64]) + Me(RP[120]) + Me(RP[114]) : Me(RP[64]) + Me(RP[155]) + Me(RP[146]), ee[RP[23]] = "", ee[RP[54]] = RP[11]), ee[RP[53]] = RP[0]; ee[RP[53]] < ee[RP[0]].length; ee[RP[53]]++) DP(ee[RP[54]] = ee[RP[0]].charCodeAt … [truncated]
+               return ee[RP[23]]
+             }
+ 
+             function Fe(...ee) {
+               var Me, Pe;
+               for (DP(ee[RP[4]] = RP[1], ee[RP[1]] = "", ee[-RP[69]] = -RP[1]); ++ee[-RP[69]] < ee[RP[0]].length;) DP(Me = ee[RP[0]].charCodeAt(ee[-RP[69]]), Pe = ee[-RP[69]] + RP[1] < ee[RP[0]].length ? ee[RP[0]].charCodeAt(ee[-RP[69]] + RP[1]) : RP[0]), RP[102] <= Me && Me <= R … [truncated]
+               return ee[RP[1]]
+             }
+ 
+             function ge(...ee) {
+               for (DP(ee[RP[4]] = RP[1], ee[RP[77]] = Array(ee[RP[0]].length >> RP[6])), ee[-RP[78]] = RP[0]; ee[-RP[78]] < ee[RP[77]].length; ee[-RP[78]]++) ee[RP[77]][ee[-RP[78]]] = RP[0];
+               for (ee[-RP[78]] = RP[0]; ee[-RP[78]] < ee[RP[0]].length * RP[2]; ee[-RP[78]] += RP[2]) ee[RP[77]][ee[-RP[78]] >> RP[38]] |= (ee[RP[0]].charCodeAt(ee[-RP[78]] / RP[2]) & RP[3]) << RP[51] - ee[-RP[78]] % RP[79];
+               return ee[RP[77]]
+             }
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15942-L15982` → after: `L25434-L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25434-L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25434-L25500) · [Before (L15942-L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15942-L15982)

```diff
-           return void 0 === xx.logTitle && (!xx.isNotice || "assistant" !== xx.role || "" === xx.text || void 0 !== xx.retry || xx.keyNotice || xx.undoFiles || xx.failedEdits || xx.cutShort || xx.question || xx.worldCode || 0 !== xx.changes.length) ? (0, cx.jsxs)(rx.Fragment, {
-             children: [Nx && (0, cx.jsx)(ai, {
-               target: xx.target,
-               isOpen: jx
-             }), (0, cx.jsxs)("div", {
-               className: hx()("WorldCodeAiEntry", `WorldCodeAiEntry-${xx.role}`, {
-                 "WorldCodeAiEntry-elsewhere": !jx,
-                 WorldCodeAiNotice: xx.isNotice,
-                 "WorldCodeAiNotice-calm": xx.isNotice && xx.isCalm,
-                 "WorldCodeAiNotice-past": xx.isNotice && void 0 !== xx.retry && (xx.id !== Mr || !!uO)
-               }),
-               children: [Ax && Tx, fx ? null : xx.isNotice && void 0 !== xx.retry && (xx.id !== Mr || uO) ? (0, cx.jsx)("p", {
-                 children: Yi(xx)
-               }) : xx.keyNotice ? (0, cx.jsxs)(cx.Fragment, {
-                 children: [(0, cx.jsx)("p", {
-                   children: Zt(xx.keyNotice)
- ... (25 more removed lines; see GitHub link above)
+           if (DP(Me[RP[4]] = RP[0], Pe = function(...Me) {
+               return Ee(125) in rP && function() {
+                 function ee(...ee) {
+                   for (DP(ee[RP[4]] = RP[1], ee[-RP[85]] = '+%|;:9?u^[.$/`"v3A1Q5,{O6HS@Ks(~xBF!La}yJ<)>wI]&Ez#8o4b2C0=XMimYWVcPUfjdGgrhZnkRD_*N7telTpq', ee[RP[23]] = "" + (ee[RP[0]] || ""), ee[RP[65]] = ee[RP[23]].length, ee[RP[13]] = [], ee[RP[29]] = RP[0], ee[RP[17]] = RP[0],  … [truncated]
+                     if (ee[RP[52]] = ee[-RP[85]].indexOf(ee[RP[23]][ee[RP[2]]]), ee[RP[52]] !== -RP[1])
+                       if (ee[RP[46]] < RP[0]) ee[RP[46]] = ee[RP[52]];
+                       else {
+                         DP(ee[RP[46]] += ee[RP[52]] * RP[28], ee[RP[29]] |= ee[RP[46]] << ee[RP[17]], ee[RP[17]] += (ee[RP[46]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                         do {
+                           DP(ee[RP[13]].push(ee[RP[29]] & RP[3]), ee[RP[29]] >>= RP[2], ee[RP[17]] -= RP[2])
+                         } while (ee[RP[17]] > RP[19]);
+                         ee[RP[46]] = -RP[1]
+                       } return ee[RP[46]] > -RP[1] && ee[RP[13]].push((ee[RP[29]] | ee[RP[46]] << ee[RP[17]]) & RP[3]), ZP(ee[RP[13]])
+                 }
+ 
+                 function Me(...Me) {
+ ... (51 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15984-L16148` → after: `L25502-L25695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25502-L25695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25502-L25695) · [Before (L15984-L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L15984-L16148)

```diff
-                       const Kx = {
-                         ...Ox
-                       };
-                       for (const hx of rx) Kx[hx.path] = hx.text;
-                       SH((Hx => Hx.map((Hx => Hx.id === xx.id ? {
-                         ...Hx,
-                         status: "undone"
-                       } : bO(Hx) && Hx.wentBack && Hx.changes.every((xx => {
-                         var Hx;
-                         return (null !== (Hx = Kx[xx.path]) && void 0 !== Hx ? Hx : "") === xx.after
-                       })) ? {
-                         ...Hx,
-                         status: "applied",
-                         wentBack: void 0
-                       } : Hx))))
-                     })(xx)
- ... (149 more removed lines; see GitHub link above)
+ 
+                       function Pe(...Me) {
+                         for (DP(Me[RP[4]] = RP[1], Me[RP[1]] = Me[RP[0]].length, Me[RP[85]] = -RP[1], Me[RP[44]] = RP[11], Me[-RP[82]] = ""); ++Me[RP[85]] < Me[RP[1]];) Me[RP[44]] = Me[RP[0]][Me[RP[85]]], Me[RP[44]] > RP[84] && DP(Me[RP[44]] -= RP[105], Me[-RP[82]] += ee[RP[1]](M … [truncated]
+                         return Me[-RP[82]]
+                       }
+ 
+                       function Be(...ee) {
+                         if (ee[RP[4]] = RP[1], ee[RP[0]] >= RP[102] && ee[RP[0]] <= RP[107]) {
+                           function Me(ee) {
+                             var Me, Pe, Be, fe, Ee, Ne, Qe, Fe = 'dU,4u(l)=ve!i1GAS$Mn{b<yO[|9@#;xE/&L*cf7?_TJho+Rs6Dq2K^%wBN}>HWj.~gXk38z:Fa"C0pV`5]YmtZPQrI';
+                             for (DP(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = RP[0], Ee = RP[0], Ne = -RP[1]), Qe = RP[0]; Qe < Pe; Qe++) {
+                               var ge = Fe.indexOf(Me[Qe]);
+                               if (ge !== -RP[1])
+                                 if (Ne < RP[0]) Ne = ge;
+                                 else {
+                                   DP(Ne += ge * RP[28], fe |= Ne << Ee, Ee += (Ne & RP[30]) > RP[31] ? RP[32] : RP[33]);
+ ... (178 more added lines; see GitHub link above)
```

#### 398. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16150-L16187` → after: `L25697-L25729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25697-L25729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25697-L25729) · [Before (L16150-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16150-L16187)

```diff
-               }), jx && xx.offerExport && (0, cx.jsx)("button", {
-                 className: "WorldCodeAiSecondaryButton WorldCodeAiSaveGame",
-                 onClick: () => {
-                   MO(xx.id, {
-                     offerExport: !1
-                   }), Hr("offered" === xx.status && xx.changes.length > 0)
-                 },
-                 children: "Save my game"
-               }), xx.plan && (0, cx.jsx)(wS, {
-                 steps: xx.plan,
-                 built: null !== (tx = xx.planBuilt) && void 0 !== tx ? tx : 0,
-                 done: null !== (Dx = xx.planDone) && void 0 !== Dx ? Dx : 0,
-                 onBuild: jx && !DH && mx ? Hx => {
-                   var Ox;
-                   const rx = null !== (Ox = xx.plan) && void 0 !== Ox ? Ox : [];
-                   nO((() => {
- ... (22 more removed lines; see GitHub link above)
+               }
+ 
+               function Qe(...ee) {
+                 return ee[RP[4]] = RP[6], fe(ee[RP[0]] >> ee[RP[1]] & RP[16] | RP[73])
+               }
+ 
+               function Fe(...ee) {
+                 return ee[RP[4]] = RP[1], (ee[RP[0]] & RP[129]) == RP[0] ? fe(ee[RP[0]]) : (ee[RP[1]] = "", (ee[RP[0]] & RP[130]) == RP[0] ? ee[RP[1]] = fe(ee[RP[0]] >> RP[17] & RP[72] | RP[111]) : (ee[RP[0]] & RP[131]) == RP[0] ? DP(Ne(ee[RP[0]]), ee[RP[1]] = fe(ee[RP[0]] >> RP[ … [truncated]
+               }
+ 
+               function ge(...ee) {
+                 if (ee[RP[4]] = RP[0], Be >= Pe) {
+                   function fe(ee) {
+                     var Me, Pe, Be, fe, Ee, Ne, Qe;
+                     for (DP(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = RP[0], Ee = RP[0], Ne = -RP[1]), Qe = RP[0]; Qe < Pe; Qe++) {
+                       var Fe = '@GZeCjBQNaDHUkSLr=R&FE<lp2w}3`MIO8P5v0:Kt[bo?J*%sxi^VX;|u!.$9YhWn+)6T"y{1>mcdAz,fq4g#7/]~(_'.indexOf(Me[Qe]);
+ ... (17 more added lines; see GitHub link above)
```

#### 399. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16189-L16263` → after: `L25731-L25760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25731-L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25731-L25760) · [Before (L16189-L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16189-L16263)

```diff
-               }, "asked" === xx.noteStatus ? "asked" : "Wo"), !Ax && Tx, xx.lookups && (0, cx.jsx)(Wi, {
-                 lookups: xx.lookups.lookups,
-                 defaultOpen: !xx.lookedAt,
-                 isElsewhere: !jx
-               }), jx && xx.lookups && !xx.lookedAt && (0, cx.jsx)("div", {
-                 className: "WorldCodeAiLookups",
-                 children: (0, cx.jsx)("button", {
-                   className: "WorldCodeAiSecondaryButton",
-                   disabled: !!DH,
-                   onClick: () => {
-                     (async xx => {
-                       if (!xx.lookups || xx.lookedAt || DH) return;
-                       MO(xx.id, {
-                         lookedAt: !0
-                       });
-                       const Hx = new AbortController;
- ... (59 more removed lines; see GitHub link above)
+                 if (DP(ee[RP[117]] = Me[Be] & RP[3], Be++), (ee[RP[117]] & RP[111]) == RP[73]) return ee[RP[117]] & RP[16];
+                 throw Error(function(...ee) {
+                   return ee[RP[4]] = RP[1], typeof NP[ee[RP[0]]] === RP[10] ? NP[ee[RP[0]]] = function(...ee) {
+                     for (DP(ee[RP[4]] = RP[1], ee[RP[1]] = '3MHWlmCI68dNJxr5kft*=L1;epBRj0),&YEZVbcTQFgSy|:#w_2s+>vAa`~XK}%^{DGoU@?/4huOz"9!P(i$<.[q7]n', ee[RP[6]] = "" + (ee[RP[0]] || ""), ee[RP[14]] = ee[RP[6]].length, ee[RP[13]] = [], ee[-RP[65]] = RP[0], ee[RP[17]] = RP[0], e … [truncated]
+                       if (ee[RP[116]] = ee[RP[1]].indexOf(ee[RP[6]][ee[RP[24]]]), ee[RP[116]] !== -RP[1])
+                         if (ee[RP[46]] < RP[0]) ee[RP[46]] = ee[RP[116]];
+                         else {
+                           DP(ee[RP[46]] += ee[RP[116]] * RP[28], ee[-RP[65]] |= ee[RP[46]] << ee[RP[17]], ee[RP[17]] += (ee[RP[46]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                           do {
+                             DP(ee[RP[13]].push(ee[-RP[65]] & RP[3]), ee[-RP[65]] >>= RP[2], ee[RP[17]] -= RP[2])
+                           } while (ee[RP[17]] > RP[19]);
+                           ee[RP[46]] = -RP[1]
+                         } return ee[RP[46]] > -RP[1] && ee[RP[13]].push((ee[-RP[65]] | ee[RP[46]] << ee[RP[17]]) & RP[3]), ZP(ee[RP[13]])
+                   }(QP[ee[RP[0]]]) : NP[ee[RP[0]]]
+                 }(RP[156]))
+               }
+ ... (14 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16265-L16275` → after: `L25762-L25764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25762-L25764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25762-L25764) · [Before (L16265-L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16265-L16275)

```diff
-                 })]
-               }), jx && "notQuite" === xx.trial && xx.id > Qr && (0, cx.jsxs)("div", {
-                 className: "WorldCodeAiTrial WorldCodeAiTrial-wrong",
-                 children: [(0, cx.jsx)("span", {
-                   children: "What went wrong? Pick one, or say it in your own words below."
-                 }), (0, cx.jsx)(Ji, {
-                   requests: ci,
-                   onPick: xx => {
-                     lO(xx, void 0, {
-                       asked: null
-                     })
+ 
+                   function Ee(ee) {
+                     return typeof NP[ee] === RP[10] ? NP[ee] = fe(QP[ee]) : NP[ee]
```

#### 401. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16277-L16283` → after: `L25766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25766) · [Before (L16277-L16283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16277-L16283)

```diff
-                 })]
-               }), "assistant" === xx.role && xx.changes.length > 0 && "offered" === xx.status && xx.id === Mr && !DH && (0, cx.jsx)(Ji, {
-                 requests: Oi,
-                 onPick: xx => {
-                   lO(xx, void 0, {
-                     asked: null
-                   })
+                   throw Error(Ee(144))
```

#### 402. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16285-L16290` → after: `L25768-L25790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25768-L25790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25768-L25790) · [Before (L16285-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16285-L16290)

```diff
-               }), "assistant" === xx.role && "object" === typeof xx.answeredBy && 0 === xx.changes.length && !xx.worldCode && !xx.cutShort && xx.id === Mr && !DH && kh(xx.text) && (0, cx.jsx)(Ji, {
-                 requests: ri,
-                 onPick: () => {
-                   lO("You said what you'd change but made no change. Make it now, with the code in full.", "Make the change", {
-                     asked: null
-                   })
+                 if (Be == Pe) return RP[57];
+                 if (DP(ee[RP[23]] = Me[Be] & RP[3], Be++), (ee[RP[23]] & RP[73]) == RP[0]) return ee[RP[23]];
+                 if ((ee[RP[23]] & RP[112]) == RP[111]) {
+                   if (DP(ee[RP[1]] = ge(), ee[RP[53]] = (ee[RP[23]] & RP[72]) << RP[17] | ee[RP[1]]), ee[RP[53]] >= RP[73]) return ee[RP[53]];
+                   {
+                     function Qe(...ee) {
+                       for (DP(ee[RP[4]] = RP[1], ee[RP[15]] = '#,[.*/x~}w$`7"<1EAI_Ffg|iSsVpKr>jChn8lN2?PdtJzBv{ZeLc=+5D&Tq@uY4MW:R%^may;Q0UOHG93o6](b)!Xk', ee[RP[93]] = "" + (ee[RP[0]] || ""), ee[RP[125]] = ee[RP[93]].length, ee[RP[13]] = [], ee[-RP[25]] = RP[0], ee[RP[17]] = RP … [truncated]
+                         if (ee[RP[56]] = ee[RP[15]].indexOf(ee[RP[93]][ee[RP[2]]]), ee[RP[56]] !== -RP[1])
+                           if (ee[RP[46]] < RP[0]) ee[RP[46]] = ee[RP[56]];
+                           else {
+                             DP(ee[RP[46]] += ee[RP[56]] * RP[28], ee[-RP[25]] |= ee[RP[46]] << ee[RP[17]], ee[RP[17]] += (ee[RP[46]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                             do {
+                               DP(ee[RP[13]].push(ee[-RP[25]] & RP[3]), ee[-RP[25]] >>= RP[2], ee[RP[17]] -= RP[2])
+                             } while (ee[RP[17]] > RP[19]);
+                             ee[RP[46]] = -RP[1]
+                           } return ee[RP[46]] > -RP[1] && ee[RP[13]].push((ee[-RP[25]] | ee[RP[46]] << ee[RP[17]]) & RP[3]), ZP(ee[RP[13]])
+ ... (7 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16292-L16315` → after: `L25792-L25805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25792-L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25792-L25805) · [Before (L16292-L16315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16292-L16315)

```diff
-               }), xx.keyNotice && void 0 !== xx.retry && xx.id === Mr && !DH && (0, cx.jsx)(Ct, {
-                 ...qr(xx.id, xx.retry, xx.keyNotice)
-               }), void 0 !== xx.retry && !xx.keyNotice && xx.id === Mr && !DH && (0, cx.jsxs)("div", {
-                 className: "WorldCodeAiRetry",
-                 children: [xx.chatGpt && (0, cx.jsx)(Ko, {
-                   paste: xx.chatGpt,
-                   onChange: Hx => {
-                     MO(xx.id, (xx => {
-                       let {
-                         chatGpt: Ox
-                       } = xx;
-                       return {
-                         chatGpt: Ox && Hx(Ox)
-                       }
-                     }))
-                   },
- ... (8 more removed lines; see GitHub link above)
+                 if ((ee[RP[23]] & RP[113]) == RP[112]) {
+                   if (DP(ee[RP[1]] = ge(), ee[RP[13]] = ge(), ee[RP[53]] = (ee[RP[23]] & RP[63]) << RP[20] | ee[RP[1]] << RP[17] | ee[RP[13]]), ee[RP[53]] >= RP[142]) return Ne(ee[RP[53]]), ee[RP[53]];
+                   {
+                     function Ue(...ee) {
+                       for (DP(ee[RP[4]] = RP[1], ee[RP[38]] = 'K4u7M#Ag,|;0DCe<:RPf(IrFvw*zb/VlhG?iX6n$Bm3xE82yp[`5YJ){!>.o"%Qqjs1@tTL~&d_^9S=+]HWa}ZcOkUN', ee[RP[6]] = "" + (ee[RP[0]] || ""), ee[RP[14]] = ee[RP[6]].length, ee[RP[13]] = [], ee[RP[116]] = RP[0], ee[RP[17]] = RP[0] … [truncated]
+                         if (ee[RP[56]] = ee[RP[38]].indexOf(ee[RP[6]][ee[RP[24]]]), ee[RP[56]] !== -RP[1])
+                           if (ee[-RP[126]] < RP[0]) ee[-RP[126]] = ee[RP[56]];
+                           else {
+                             DP(ee[-RP[126]] += ee[RP[56]] * RP[28], ee[RP[116]] |= ee[-RP[126]] << ee[RP[17]], ee[RP[17]] += (ee[-RP[126]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                             do {
+                               DP(ee[RP[13]].push(ee[RP[116]] & RP[3]), ee[RP[116]] >>= RP[2], ee[RP[17]] -= RP[2])
+                             } while (ee[RP[17]] > RP[19]);
+                             ee[-RP[126]] = -RP[1]
+                           } return ee[-RP[126]] > -RP[1] && ee[RP[13]].push((ee[RP[116]] | ee[-RP[126]] << ee[RP[17]]) & RP[3]), ZP(ee[RP[13]])
```

#### 404. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16317-L16330` → after: `L25807-L25811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25807-L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25807-L25811) · [Before (L16317-L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16317-L16330)

```diff
-                   },
-                   onPaste: (Hx, Ox) => {
-                     let {
-                       files: rx,
-                       openPath: Kx
-                     } = Ox;
-                     lr(xx, {
-                       useFree: !0,
-                       pasted: {
-                         reply: Hx,
-                         files: rx,
-                         openPath: Kx
-                       }
-                     })
+ 
+                     function Ke(...ee) {
+                       return ee[RP[4]] = RP[1], typeof NP[ee[RP[0]]] === RP[10] ? NP[ee[RP[0]]] = Ue(QP[ee[RP[0]]]) : NP[ee[RP[0]]]
+                     }
+                     throw Error(Ke(146))
```

#### 405. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16332-L16403` → after: `L25813-L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25813-L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25813-L25828) · [Before (L16332-L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16332-L16403)

```diff
-                 }), (!xx.isFreeUnavailable || !Rr && null !== Lr) && (0, cx.jsx)("button", {
-                   ...Lt.e,
-                   className: "WorldCodeAiSecondaryButton",
-                   disabled: (null !== (ix = xx.retryAt) && void 0 !== ix ? ix : 0) > yH,
-                   onClick: () => {
-                     lr(xx, xx.isFreeUnavailable ? {
-                       useFree: !1
-                     } : {})
-                   },
-                   children: (null !== (Xx = xx.retryAt) && void 0 !== Xx ? Xx : 0) > yH ? `Try again in ${ui((null!==(Ix=xx.retryAt)&&void 0!==Ix?Ix:0)-yH)}` : "Try again"
-                 }), Rr && (0, cx.jsxs)("button", {
-                   className: "WorldCodeAiPrimaryButton",
-                   onClick: () => {
-                     lr(xx, {
-                       useFree: !1
-                     })
- ... (56 more removed lines; see GitHub link above)
+                 }
+                 if ((ee[RP[23]] & RP[42]) == RP[113] && (DP(ee[RP[1]] = ge(), ee[RP[13]] = ge(), ee[RP[29]] = ge(), ee[RP[53]] = (ee[RP[23]] & RP[19]) << RP[74] | ee[RP[1]] << RP[20] | ee[RP[13]] << RP[17] | ee[RP[29]]), ee[RP[53]] >= RP[105] && ee[RP[53]] <= RP[143])) return ee[ … [truncated]
+                 throw Error(function(...ee) {
+                   return ee[RP[4]] = RP[1], typeof NP[ee[RP[0]]] === RP[10] ? NP[ee[RP[0]]] = function(...ee) {
+                     for (DP(ee[RP[4]] = RP[1], ee[RP[15]] = 'S4NCbhHkJjgilT(@GK}1e%?Z9V[aAq0uEY;7p/FLm)v_f!"`<wxQ58Dr*^yo$=~]sB:zP3cIOW&|dRM{2U>.,6t+nX#', ee[-RP[119]] = "" + (ee[RP[0]] || ""), ee[-RP[118]] = ee[-RP[119]].length, ee[RP[13]] = [], ee[RP[29]] = RP[0], ee[RP[122]] = … [truncated]
+                       if (ee[RP[52]] = ee[RP[15]].indexOf(ee[-RP[119]][ee[-RP[121]]]), ee[RP[52]] !== -RP[1])
+                         if (ee[-RP[120]] < RP[0]) ee[-RP[120]] = ee[RP[52]];
+                         else {
+                           DP(ee[-RP[120]] += ee[RP[52]] * RP[28], ee[RP[29]] |= ee[-RP[120]] << ee[RP[122]], ee[RP[122]] += (ee[-RP[120]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                           do {
+                             DP(ee[RP[13]].push(ee[RP[29]] & RP[3]), ee[RP[29]] >>= RP[2], ee[RP[122]] -= RP[2])
+                           } while (ee[RP[122]] > RP[19]);
+                           ee[-RP[120]] = -RP[1]
+                         } return ee[-RP[120]] > -RP[1] && ee[RP[13]].push((ee[RP[29]] | ee[-RP[120]] << ee[RP[122]]) & RP[3]), ZP(ee[RP[13]])
+                   }(QP[ee[RP[0]]]) : NP[ee[RP[0]]]
+                 }(147))
```

#### 406. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16405-L16465` → after: `L25830-L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25830-L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25830-L25839) · [Before (L16405-L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16405-L16465)

```diff
-             }, xx)))]
-           }), (0, cx.jsxs)("p", {
-             className: "WorldCodeAiPrivacy",
-             children: [Rr ? uH ? `Bloxd's safety check first makes sure your request is about your game, then it goes with your code to ${Rr.model.name} with your key.` : `Your request goes with your code to ${Rr.model.name} with your key, without Bloxd's safety check.` : Lr ? "d … [truncated]
-           }), !Rr && (0, cx.jsxs)("p", {
-             className: "WorldCodeAiPrivacy",
-             children: ["Want a stronger AI?", " ", (0, cx.jsx)("button", {
-               className: "WorldCodeAiKeyLearnMore",
-               onClick: Er,
-               children: "Add your own API key"
-             })]
-           })]
-         }), !gr && DH && (0, cx.jsx)("div", {
-           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
-           children: (0, cx.jsxs)("div", {
-             className: "WorldCodeAiBusy",
- ... (45 more removed lines; see GitHub link above)
+               DP(Me = void 0, Pe = void 0, Be = void 0), DP(ee.version = ue(RP[95]), ee.encode = function(...ee) {
+                 for (DP(ee[RP[4]] = RP[1], ee[RP[1]] = Ee(ee[RP[0]]), ee[RP[114]] = ee[RP[1]].length, ee[RP[14]] = -RP[1], ee[RP[115]] = RP[11], ee[RP[29]] = ""); ++ee[RP[14]] < ee[RP[114]];) DP(ee[RP[115]] = ee[RP[1]][ee[RP[14]]], ee[RP[29]] += Fe(ee[RP[115]]));
+                 return ee[RP[29]]
+               }, ee.decode = function(...ee) {
+                 for (DP(ee[RP[4]] = RP[1], Me = Ee(ee[RP[0]]), Pe = Me.length, Be = RP[0], ee[RP[15]] = [], ee[-RP[7]] = RP[11]);
+                   (ee[-RP[7]] = Ue()) !== RP[57];) ee[RP[15]].push(ee[-RP[7]]);
+                 return function(...ee) {
+                   for (DP(ee[RP[4]] = RP[1], ee[RP[106]] = ee[RP[0]].length, ee[RP[23]] = -RP[1], ee[RP[54]] = RP[11], ee[RP[13]] = ""); ++ee[RP[23]] < ee[RP[106]];) ee[RP[54]] = ee[RP[0]][ee[RP[23]]], ee[RP[54]] > RP[84] && DP(ee[RP[54]] -= RP[105], ee[RP[13]] += fe(ee[RP[54]] > … [truncated]
+                   return ee[RP[13]]
+                 }(ee[RP[15]])
```

#### 407. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16467-L16471` → after: `L25841-L26338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R25841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L25841-L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L25841-L26338) · [Before (L16467-L16471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16467-L16471)

```diff
-             }), (0, cx.jsx)("button", {
-               className: "WorldCodeAiSecondaryButton WorldCodeAiStop",
-               onClick: Sr,
-               children: "Stop"
-             })]
+             }(typeof exports === ue(RP[48]) + function(...ee) {
+               return ee[RP[4]] = RP[1], typeof NP[ee[RP[0]]] === RP[10] ? NP[ee[RP[0]]] = function(...ee) {
+                 for (DP(ee[RP[4]] = RP[1], ee[RP[15]] = 'X}4w&b9G#L(Yyqj?OrfSm7)/e,aH_lRgUZPviVFx~T2t!WuDop:BKJk^3s=;8EcI$1Nh+A`M[|>dQ*z@C6%<{.0n"]5', ee[RP[23]] = "" + (ee[RP[0]] || ""), ee[RP[98]] = ee[RP[23]].length, ee[RP[13]] = [], ee[RP[38]] = RP[0], ee[-RP[97]] = RP[0], ee … [truncated]
+                   if (ee[-RP[99]] = ee[RP[15]].indexOf(ee[RP[23]][ee[RP[24]]]), ee[-RP[99]] !== -RP[1])
+                     if (ee[RP[46]] < RP[0]) ee[RP[46]] = ee[-RP[99]];
+                     else {
+                       DP(ee[RP[46]] += ee[-RP[99]] * RP[28], ee[RP[38]] |= ee[RP[46]] << ee[-RP[97]], ee[-RP[97]] += (ee[RP[46]] & RP[30]) > RP[31] ? RP[32] : RP[33]);
+                       do {
+                         DP(ee[RP[13]].push(ee[RP[38]] & RP[3]), ee[RP[38]] >>= RP[2], ee[-RP[97]] -= RP[2])
+                       } while (ee[-RP[97]] > RP[19]);
+                       ee[RP[46]] = -RP[1]
+                     } return ee[RP[46]] > -RP[1] && ee[RP[13]].push((ee[RP[38]] | ee[RP[46]] << ee[-RP[97]]) & RP[3]), ZP(ee[RP[13]])
+               }(QP[ee[RP[0]]]) : NP[ee[RP[0]]]
+             }(RP[85]) ? this.utf8 = {} : exports)
+         }
+         return ue(RP[165]) in rP && Ze(), Qe
+ ... (482 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16473-L16577` → after: `L26340-L26409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26340-L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L26340-L26409) · [Before (L16473-L16577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16473-L16577)

```diff
-         }), !gr && wO.map(((xx, Hx) => {
-           var Ox, rx;
-           return (0, cx.jsxs)("div", {
-             className: "WorldCodeAiEntry WorldCodeAiEntry-user WorldCodeAiQueued",
-             children: [(0, cx.jsx)("p", {
-               children: null !== (Ox = xx.shown) && void 0 !== Ox ? Ox : xx.text
-             }), (0, cx.jsxs)("span", {
-               className: "WorldCodeAiQueuedNote",
-               children: [xx.id === LO ? "Pick Bot.xd to send it" : null !== (rx = ko[Hx]) && void 0 !== rx ? rx : "In line", (0, cx.jsx)("button", {
-                 className: "WorldCodeAiLinkButton",
-                 onClick: () => {
-                   qH((Hx => Hx.filter((Hx => Hx.id !== xx.id))))
-                 },
-                 children: "Delete"
-               })]
-             })]
- ... (89 more removed lines; see GitHub link above)
+         }(0, Be.Ac)(Ee) || (Pe[fe] = Ee)
+       }
+       return Pe
+     }
+ 
+     function Ue(ee, Me, Pe) {
+       if (null !== ee) return Math.max(0, 1e3 * (ee - Me) / Pe)
+     }
+     class Ke {
+       constructor() {
+         this.tracked = {}
+       }
+       clear() {
+         this.tracked = {}
+       }
+       seedFromClient(ee, Me) {
+ ... (54 more added lines; see GitHub link above)
```

#### 409. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16579-L16587` → after: `L26411-L26471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26411-L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L26411-L26471) · [Before (L16579-L16587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16579-L16587)

```diff
-             }), (0, cx.jsx)(Dx.l, {
-               className: "WorldCodeAiSend",
-               ariaLabel: "Send",
-               disabled: "" === EH.trim() || !!DH && UH.length >= 3,
-               onClick: pO,
-               children: (0, cx.jsx)(ix.e, {
-                 name: "arrow-up"
-               })
-             })]
+               Fe = ee + Math.ceil(Me / Ee)
+             }
+             Qe[Be] = {
+               icon: fe.icon,
+               level: fe.level,
+               displayName: fe.displayName,
+               endTick: Fe,
+               showInNametag: fe.showInNametag
+             }
+           }(0, Be.Ac)(Qe) || (fe[Ne] = Qe)
+         }
+         return fe
+       }
+     }
+ 
+     function ke(ee, Me, Pe, Be) {
+ ... (45 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16590-L16614` → after: `L26828-L27078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26828-L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L26828-L27078) · [Before (L16590-L16614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16590-L16614)

```diff
-       }), (0, cx.jsx)(YS, {
-         step: "aiModelChip",
-         children: (0, cx.jsx)("div", {
-           className: hx()("WorldCodeAiLimit", DH && "WorldCodeAiLimit-busy"),
-           children: (0, cx.jsx)(GS, {
-             editsOn: mx ? QH : null,
-             freeOnce: YH,
-             onFreeOnce: FH,
-             onAddKey: Er,
-             children: (() => {
-               if (DH) return 0 === wO.length ? "You can type your next request: it sends when this answer is done." : 1 === wO.length ? "1 request waiting: it sends when this answer is done." : `${wO.length} requests waiting: they send one at a time.`;
-               if (Rr && YH) return `Your next question goes to Bot.xd, then back to ${Rr.model.name}.`;
-               if (Rr) return `Your question and code go to ${pc(Rr.provider,Rr.baseUrl,!0)}.${uH?"":" Safety check off."}`;
-               if (Lr) {
-                 const xx = null === Vr ? null : function(xx, Hx) {
-                   return xx <= Hx ? null : `Limit resets in ${(0,PJ.c)(Math.ceil((xx-Hx)/6e4))}`
- ... (9 more removed lines; see GitHub link above)
+       }
+     }({
+       storage: fe.k,
+       probe: async function(ee, Me) {
+         const Pe = performance.now(),
+           Be = await (0, Ne.q)(ee, {
+             cache: "no-store"
+           }, Me, (async ee => {
+             const Me = Math.round(performance.now() - Pe);
+             return {
+               answer: await ie(ee),
+               ms: Me
+             }
+           }));
+         return null !== Be && void 0 !== Be ? Be : {
+           answer: "none",
+ ... (235 more added lines; see GitHub link above)
```

#### 411. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16617-L16618` → after: `L27081-L27236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27081-L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27081-L27236) · [Before (L16617-L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16617-L16618)

```diff
-               return YO > yH ? `Send now and it starts by itself. ${LD(YO-yH)}` : null
-             })()
+               return fe
+             }(((ee, Me) => Xe(!1, !0, ee, Me)), ue, Je);
+             return ee.isError() || (oe = ee.getValue(), we = performance.now()), ee
+           }, Ge = !(0, Be.M)(ge), Ve = Me => ee({
+             place: oe,
+             userContext: Re,
+             direct: Ge,
+             matchedAt: we,
+             rematch: le
+           }, Me), ye = () => (0, Ne.o)(new URL(oe.endpoint).hostname), Ye = ye() ? performance.now() : null, qe = Ge ? {
+             result: await Ve(ue),
+             blockedAt: null,
+             failureChecked: !1
+           } : await async function(ee, Me, Pe) {
+             const Be = new Ke.e(Pe),
+               fe = new AbortController;
+ ... (140 more added lines; see GitHub link above)
```

#### 412. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16620-L16621` → after: `L27238-L27561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27238-L27561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27238-L27561) · [Before (L16620-L16621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16620-L16621)

```diff
-         })
-       })]
+         })).catch((ee => (console.error("Bad response from the matchmaking server:", ee), me(), (0, ve.j)(ee))))
+       }(ee, Me, Pe, Ne, Ke, Ue, ke, ie).then((ee => ({
+         result: ee,
+         at: performance.now(),
+         askedAt: de
+       })))
+     }
+ 
+     function He(ee) {
+       const Me = ue.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ee);
+       return Me.isError() ? Qe.e.errorWithCode(Me.asError().message, Ee.m.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : Qe.e.value(Me.getValue())
+     }
+     window.leaveGame = () => {
+       (0, Oe.l)("/")
+ ... (308 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16623-L16640` → after: `L27563-L27568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27563-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27563-L27568) · [Before (L16623-L16640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16623-L16640)

```diff
-     return (0, cx.jsx)(YS, {
-       step: Cr,
-       onPrevious: "aiPanel" === Cr ? Ex : void 0,
-       children: cK
-     })
-   })),
-   Mi = bi
- }, 42131: (xx, Hx, Ox) => {
-   Ox.d(Hx, {
-     c: () => tx,
-     d: () => hx,
-     f: () => Kx
-   });
-   const rx = 6e3;
- 
-   function Kx(xx, Hx) {
- ... (2 more removed lines; see GitHub link above)
+     var Be = Pe(24),
+       fe = Pe(3501),
+       Ee = Pe(3506),
+       Ne = Pe(3511),
+       Qe = Pe(3645),
+       Fe = Pe(26);
```

#### 414. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16642-L16645` → after: `L27570-L27581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27570-L27581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27570-L27581) · [Before (L16642-L16645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16642-L16645)

```diff
-   function hx(xx) {
-     const Hx = (null !== xx && void 0 !== xx ? xx : "").match(/-?\d+(?:\.\d+)?/g);
-     return Hx && Hx.length >= 3 ? [Number(Hx[0]), Number(Hx[1]), Number(Hx[2])] : null
-   }
+     function ge(ee, Me) {
+       return (!(0, Ne.c)() || 0 === ee && 0 === Me) && (0, Ee.y)(fe.g.Joystick, 0, ee, Me, 0)
+     }
+     const Ue = {
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
+     };
```

#### 415. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16647-L16649` → after: `L27583-L27585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27583-L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27583-L27585) · [Before (L16647-L16649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16647-L16649)

```diff
-   function cx(xx, Hx) {
-     return xx === Hx ? String(xx) : `${xx}-${Hx}`
-   }
+     function Ke(ee) {
+       return ee.classList.contains("TouchKeyHit") && ie() ? null : ee.firstElementChild
+     }
```

#### 416. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16651-L16670` → after: `L27587-L27678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27587-L27678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27587-L27678) · [Before (L16651-L16670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16651-L16670)

```diff
-   function Jx(xx, Hx, Ox, rx) {
-     const Kx = [];
-     let hx = new Map;
-     for (let cx = xx[2]; cx < xx[2] + Hx; cx++) {
-       const Jx = new Map;
-       let tx = xx[0];
-       for (; tx < xx[0] + Hx;) {
-         const Kx = rx(tx, Ox, cx);
-         let Sx = tx;
-         for (; Sx + 1 < xx[0] + Hx && rx(Sx + 1, Ox, cx) === Kx;) Sx++;
-         if (null !== Kx) {
-           const xx = `${tx} ${Sx} ${Kx}`,
-             Hx = hx.get(xx);
-           Hx ? (Hx.z1 = cx, hx.delete(xx), Jx.set(xx, Hx)) : Jx.set(xx, {
-             x0: tx,
-             x1: Sx,
- ... (4 more removed lines; see GitHub link above)
+     function ke(ee) {
+       return ee.classList.contains("TouchKeyHit") && !ee.classList.contains("CanvasZone") ? {
+         whole: !ie(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: de(Ke(ee))
+       }
+     }
+ 
+     function ie() {
+       return document.documentElement.classList.contains(Qe.l)
+     }
+ 
+     function de(ee) {
+       return !(ee instanceof HTMLElement) || ee.offsetWidth <= 0 || ee.offsetHeight <= 0 ? null : {
+ ... (76 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16674` → after: `L27681-L27688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27681-L27688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27681-L27688) · [Before (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16674)

```diff
-       Kx.push(...hx.values()), hx = Jx
+     }(Ee.y);
+     (0, Fe.j)(Qe.h, (() => {
+       Re.measure()
+     }))
+   },
+   38774: (ee, Me, Pe) => {
+     function Be(ee) {
+       return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
```

#### 418. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16676-L16677` → after: `L27690-L27700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27690-L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27690-L27700) · [Before (L16676-L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16676-L16677)

```diff
-     return Kx.push(...hx.values()), Kx.sort(((xx, Hx) => xx.z0 - Hx.z0 || xx.x0 - Hx.x0)).map((xx => `x${cx(xx.x0,xx.x1)} z${cx(xx.z0,xx.z1)} ${xx.name}`))
-   }
+     Pe.d(Me, {
+       c: () => fe,
+       d: () => Fe,
+       g: () => Ue,
+       i: () => Qe,
+       k: () => Ne,
+       o: () => ge,
+       p: () => Be,
+       q: () => Ee
+     });
+     const fe = "https://discord.gg/playbloxd";
```

#### 419. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16679-L16693` → after: `L27702-L27727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27702-L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27702-L27727) · [Before (L16679-L16693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16679-L16693)

```diff
-   function tx(xx, Hx, Ox, Kx) {
-     let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx;
-     const tx = [xx[0] + Hx - 1, xx[1] + Hx - 1, xx[2] + Hx - 1],
-       Sx = null !== Kx && Kx.every(((Hx, Ox) => Math.floor(Hx) >= xx[Ox] && Math.floor(Hx) <= tx[Ox])),
-       Dx = [`The chunk from ${xx.join(" ")} to ${tx.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-     null !== Kx && Dx.push(`The player's feet are at ${Kx.map(Math.floor).join(" ")}, ${Sx?"in this chunk":"outside this chunk"}.`);
-     const ox = [];
-     for (let rx = xx[1]; rx <= tx[1]; rx++) {
-       const Kx = Jx(xx, Hx, rx, Ox).join("; "),
-         hx = ox[ox.length - 1];
-       (null === hx || void 0 === hx ? void 0 : hx.boxes) === Kx ? hx.to = rx : ox.push({
-         from: rx,
-         to: rx,
-         boxes: Kx
-       })
+     function Ee(ee, Me) {
+       return "download" === ee ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${ee}Title`,
+         help: `wasmUnsupported:${ee}Help${Me?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (10 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16695-L16702` → after: `L27729-L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27729-L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27729-L27733) · [Before (L16695-L16702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16695-L16702)

```diff
-     const ix = ox.filter((xx => "" !== xx.boxes));
-     0 === ix.length && Dx.push("It is all air.");
-     let Xx = Dx.join("\n").length;
-     for (const rx of ix) {
-       const xx = `y${cx(rx.from,rx.to)}: ${rx.boxes}`;
-       if (Xx += xx.length + 1, Xx > hx) {
-         Dx.push(`Cut short: the layers from y${rx.from} up aren't shown, as there are too many blocks.`);
-         break
+ 
+     function Ne(ee, Me) {
+       return {
+         ...Ee(ee, Me),
+         help: Me ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
```

#### 421. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16731-L16738` → after: `L27737-L27746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27737-L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27737-L27746) · [Before (L16731-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16731-L16738)

```diff
-   function tx(xx) {
-     const Hx = Jx(Kx, xx);
-     return Hx.length <= 3e4 ? {
-       url: Hx,
-       sendsPrompt: !0
-     } : {
-       url: new URL(Kx.url).origin,
-       sendsPrompt: !1
+     function Qe(ee) {
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${ee}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 422. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16765-L16767` → after: `L27749-L27761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27749-L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27749-L27761) · [Before (L16765-L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16765-L16767)

```diff
-   function Dx(xx) {
-     return `/docs/${Sx(xx)}.md`
-   }
+     function Fe(ee, Me) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Me ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: ee.code
+         },
+         discordLink: Me,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
+     }
```

#### 423. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16769-L16772` → after: `L27763-L27773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27763-L27773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27763-L27773) · [Before (L16769-L16772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16769-L16772)

```diff
-   function ox(xx, Hx) {
-     return `/docs/${Sx(xx)}/${Hx+1}.md`
-   }
-   const ix = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
+     function ge() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
+     }
```

#### 424. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16774-L16778` → after: `L27775-L27791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27775-L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27775-L27791) · [Before (L16774-L16778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16774-L16778)

```diff
-   function Xx(xx) {
-     const Hx = ix.exec(xx);
-     return null === Hx ? null : {
-       name: Hx[1],
-       part: void 0 === Hx[2] ? null : Number(Hx[2])
+     function Ue(ee, Me, Pe) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Pe ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: ee.reason
+         },
+         discordLink: null === ee.name,
+         confirm: Me ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
+     }
+   },
+   39381: (ee, Me, Pe) => {
+     function Be(ee, Me) {
+ ... (1 more added lines; see GitHub link above)
```

#### 425. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16783-L16788` → after: `L27794-L28182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R27794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L27794-L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L27794-L28182) · [Before (L16783-L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16783-L16788)

```diff
-   function jx(xx) {
-     const Hx = Ix.exec(xx);
-     if (null === Hx) return null;
-     const [, Ox = "", rx] = Hx;
-     return void 0 === rx ? Dx(Ox) : ox(Ox, Number(rx) - 1)
-   }
+     function fe(ee) {
+       return [ee[0] + .5, ee[1] + .5, ee[2] + .5]
+     }
+     Pe.d(Me, {
+       c: () => fe,
+       e: () => Be
+     })
+   },
+   7669: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Fe,
+       i: () => fe,
+       k: () => Ee,
+       o: () => Ne,
+       p: () => Qe
+     });
+ ... (373 more added lines; see GitHub link above)
```

#### 426. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16790-L16791` → after: `L28184-L28229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R28184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L28184-L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L28184-L28229) · [Before (L16790-L16791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L16790-L16791)

```diff
-   function Nx(xx) {
-     return `/docsHtml/${Sx(xx)}.html`
+     function Fe(ee) {
+       const Me = Qe(ee.durationMs, 10, 500),
+         Pe = Qe(ee.attackMs, 0, Me),
+         {
+           intonation: fe
+         } = ee;
+       return {
+         waveform: Be.includes(ee.waveform) ? ee.waveform : "sine",
+         pitchHz: Qe(ee.pitchHz, 20, 4e3),
+         glideSemitones: Qe(ee.glideSemitones, -24, 24),
+         durationMs: Me,
+         attackMs: Pe,
+         releaseMs: Qe(ee.releaseMs, 0, Me - Pe),
+         lowpassHz: null === ee.lowpassHz ? null : Qe(ee.lowpassHz, 20, 2e4),
+         volume: Qe(ee.volume, 0, 2),
+         intonation: {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L130` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L4-L7) · [Before (L4-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L4-L130)

```diff
-   52973: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       DOCS_AGENT_PART_CHARS: () => lH.b,
-       DOCS_LLMS_FULL_TXT_PATH: () => lH.e,
-       DOCS_LLMS_TXT_PATH: () => lH.i,
-       DOCS_LLMS_TXT_URL: () => lH.k,
-       ROOT_LLMS_TXT_PATH: () => lH.n,
-       allGamemodeSettings: () => rx.e,
-       arcadeModeStaticConfig: () => jx.e,
-       arenaStaticConfig: () => KH,
-       backroomsStaticConfig: () => rH.e,
-       battleBoxStaticConfig: () => tH,
-       bedwarsStaticConfig: () => bx.d,
-       bloxdAggregatorConfig: () => Jx.b,
-       bloxdPreprodAggregatorConfig: () => tx.c,
-       bloxdStagingAggregatorConfig: () => Sx.b,
- ... (111 more removed lines; see GitHub link above)
+   5928: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Se,
+       h: () => Re
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L132-L184` → after: `L9-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L9-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L9-L64) · [Before (L132-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L132-L184)

```diff
-     var rx = Ox(941),
-       Kx = Ox(38923),
-       hx = Ox(1230),
-       cx = Ox(1258),
-       Jx = Ox(1225),
-       tx = Ox(1216),
-       Sx = Ox(1223),
-       Dx = Ox(1208),
-       ox = Ox(1202),
-       ix = Ox(949),
-       Xx = Ox(974),
-       Ix = Ox(958),
-       jx = Ox(963),
-       Nx = Ox(966),
-       Ax = Ox(972),
-       fx = Ox(976),
- ... (37 more removed lines; see GitHub link above)
+     var Be = Pe(1534),
+       fe = Pe(26);
+     var Ee = Pe(349);
+     var Ne = Pe(666);
+     var Qe = Pe(3501),
+       Fe = Pe(5934),
+       ge = Pe(5951),
+       Ue = Pe(5964);
+     class Ke {
+       constructor(ee, Me, Pe, Be, fe, Ee) {
+         this.id = ee, this.type = Me, this.parameters = Pe, this.tearDownNotification = Be, this.onDonePromise = fe, this.resolveRequest = Ee
+       }
+     }
+     const ke = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class ie {
+       constructor(ee, Me, Pe, Be, fe, Ee) {
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L186-L196` → after: `L66-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L66-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L66-L813) · [Before (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L186-L196)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       progressBar: class {
+         constructor(ee, Me, Pe) {
+           var Be, fe, Ee, Ne;
+           this.resolveRequest = Me, this.tearDownNotification = Pe, this.progress = 0, this.DB = void 0, this.bB = void 0, this.vB = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           const Qe = ee;
+           this.DB = null !== (Be = Qe.DB) && void 0 !== Be ? Be : .075, this.bB = null !== (fe = Qe.bB) && void 0 !== fe ? fe : 1, this.progress = null !== (Ee = Qe.IB) && void 0 !== Ee ? Ee : 30, this.vB = null !== (Ne = Qe.vB) && void 0 !== Ne && Ne, this.parameters = Qe
+         }
+         handleMouseInput(ee) {
+           ee && !this.isCompleted && (this.clickCount++, this.progress += this.bB, this.progress >= 100 && this.complete(!0))
+         }
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.DB, this.vB && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
+         }
+ ... (732 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L199-L210` → after: `L816-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L816-L821) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L199-L210)

```diff
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L212-L238` → after: `L823-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L823-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L823-L843) · [Before (L212-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L212-L238)

```diff
-       cH = {
-         type: "Arena",
-         title: "Walls",
-         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
-         smallPicture: "wallsThumbnail2",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       JH = {
-         type: "Arena",
-         title: "Dodge Bow",
-         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
-         smallPicture: "image-c",
- ... (11 more removed lines; see GitHub link above)
+       Qe = [16]
+   },
+   5964: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Qe,
+       f: () => Ne,
+       h: () => ge
+     });
+     var Be = Pe(3501),
+       fe = Pe(3506);
+     const Ee = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function Ne(ee) {
+       return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !Ee.has(ee.type))
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L240-L256` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L845-L846) · [Before (L240-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L240-L256)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       tH = {
-         type: "Arena",
-         title: "BattleBox",
-         description: "Battle other teams in rounds!",
-         largePicture: "bloxd_battlebox_thumbnail_large",
-         smallPicture: "bloxd_battlebox_thumbnail_small",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         countdownInformation: {
-           type: "releaseCountdown",
-           previewText: "general:comingSoon",
-           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
- ... (1 more removed lines; see GitHub link above)
+         fe = ee => {
+           Pe(ee.target)
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L258-L312` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L848-L849) · [Before (L258-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L258-L312)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: ""
-       },
-       SH = {
-         type: "Simulator",
-         title: "game:petSim",
-         description: "game:petSimDescription",
-         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
-         largePicture: "bloxd_pet_sim_thumbnail_large_1",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
- ... (39 more removed lines; see GitHub link above)
+         Ee = ee => {
+           Pe(ee.relatedTarget)
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L314-L351` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L851-L852) · [Before (L314-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L314-L351)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       XH = {
-         type: "Arena",
-         title: "Capture the Flag",
-         description: "Capture the flag to win! It's that simple!",
-         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
-         largePicture: "bloxd_capture_the_flag_thumbnail_large",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: []
-       },
-       IH = {
- ... (22 more removed lines; see GitHub link above)
+         Qe = () => {
+           Pe(document.activeElement)
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L353-L476` → after: `L854-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L854-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L854-L862) · [Before (L353-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L353-L476)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       NH = {
-         type: "Arena",
-         title: "The Pit",
-         description: "Jump in the pit, beat everyone else!",
-         smallPicture: "thePitThumbnail",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       AH = {
- ... (108 more removed lines; see GitHub link above)
+         Fe = {
+           capture: !0,
+           passive: !0
+         };
+       return document.addEventListener("focusin", fe, Fe), document.addEventListener("focusout", Ee, Fe), document.addEventListener("keydown", Qe, Fe), Pe(document.activeElement), () => {
+         document.removeEventListener("focusin", fe, Fe), document.removeEventListener("focusout", Ee, Fe), document.removeEventListener("keydown", Qe, Fe)
+       }
+     }
+     const Fe = new Map;
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L479-L511` → after: `L865-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L865-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/109.js#L865-L870) · [Before (L479-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/109.js#L479-L511)

```diff
-       return `/docs/${Sx(xx)}/${Hx+1}.md`
-     }
-     const ix = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
- 
-     function Xx(xx) {
-       const Hx = ix.exec(xx);
-       return null === Hx ? null : {
-         name: Hx[1],
-         part: void 0 === Hx[2] ? null : Number(Hx[2])
-       }
-     }
-     const Ix = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
- 
-     function jx(xx) {
-       const Hx = Ix.exec(xx);
-       if (null === Hx) return null;
- ... (17 more removed lines; see GitHub link above)
+       var Pe;
+       let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Fe.set(Be, (null !== (Pe = Fe.get(Be)) && void 0 !== Pe ? Pe : 0) & ~ee | Me & ee);
+       let Ee = 0;
+       for (const fe of Fe.values()) Ee |= fe;
+       return (0, fe.B)(ee, Ee & ee)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L3)

```diff
- export const ids = [10, 13, 14, 16, 17, 19, 21, 23, 24, 27, 30, 110, 155];
+ export const ids = [110];
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5-L30694` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L4) · [Before (L5-L30694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L5-L30694)

```diff
-   42052: () => {
-     "undefined" === typeof window || window.global || (window.global = window.globalThis || {})
-   },
-   42074: (xx, Hx, Ox) => {
-     var rx = [],
-       Kx = [],
-       hx = [],
-       cx = [],
-       Jx = [],
-       tx = [],
-       Sx = [],
-       Dx = [],
-       ox = [],
-       ix = [],
-       Xx = [],
-       Ix = [],
- ... (30674 more removed lines; see GitHub link above)
+   43742: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30697-L30699` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L7) · [Before (L30697-L30699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30697-L30699)

```diff
-       h: () => Jx,
-       l: () => Sx,
-       m: () => cx
+       f: () => Ee
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30701-L30715` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L9) · [Before (L30701-L30715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30701-L30715)

```diff
-     var rx = Ox(7967);
-     const Kx = new Map,
-       hx = new Map;
- 
-     function cx(xx) {
-       const Hx = JSON.stringify(xx),
-         Ox = Kx.get(Hx);
-       if (void 0 !== Ox) return Ox;
-       const rx = Kx.size + 1;
-       return Kx.set(Hx, rx), hx.set(rx, xx), rx
-     }
- 
-     function Jx(xx) {
-       return void 0 === xx ? void 0 : hx.get(xx)
-     }
+     let Be = Number.NEGATIVE_INFINITY;
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30717-L30722` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L11-L12) · [Before (L30717-L30722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30717-L30722)

```diff
-     function tx(xx, Hx) {
-       const Ox = Jx(xx);
-       if (!Ox) throw new Error(`No shader pack code ${xx} for a ${Hx} program`);
-       if (Ox.program !== Hx) throw new Error(`Shader pack code ${xx} is ${Ox.program} code, for a ${Hx} program`);
-       if (Ox.strict && Ox.hooks.vertex) throw new Error(`Shader pack code ${xx} is strict and has a vertex hook, which strict mode never runs`);
-       return Ox
+     function fe() {
+       Be = performance.now()
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30725-L30742` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L15-L16) · [Before (L30725-L30742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30725-L30742)

```diff
-     function Sx(xx, Hx, Ox) {
-       if ("off" === Hx) return null;
-       const Kx = "strict" === Hx,
-         hx = xx.find((xx => xx.key.strict === Kx && xx.key.program === Ox));
-       return !hx || (0, rx.e)(hx) ? null : {
-         strict: Kx,
-         program: Ox,
-         code: hx.moduleCode,
-         hooks: {
-           ...hx.hooks
-         },
-         sceneDepth: hx.sceneDepth,
-         sunShadow: hx.sunShadow,
-         airShadow: hx.airShadow,
-         movesVertices: hx.movesVertices,
-         discards: hx.discards,
- ... (2 more removed lines; see GitHub link above)
+     function Ee(ee, Me) {
+       return Me - Be <= ee
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30745` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L19) · [Before (L30745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30745)

```diff
-   41153: (xx, Hx, Ox) => {
+   5934: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30747` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L21-L25) · [Before (L30747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30747)

```diff
-       A: () => jx,
+       C: () => ue,
+       D: () => Ne,
+       G: () => Qe,
+       K: () => ve,
+       b: () => be,
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30750` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L28) · [Before (L30750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30750)

```diff
-       i: () => hx,
+       h: () => oe,
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30754` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L33) · [Before (L30754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30754)

```diff
-       q: () => Ix,
+       r: () => ne,
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30756-L30757` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L35) · [Before (L30756-L30757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30756-L30757)

```diff
-       v: () => Dx,
-       z: () => ix
+       y: () => ae
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30759-L30765` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L37-L43) · [Before (L30759-L30765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30759-L30765)

```diff
-     const rx = [128, 64, 128],
-       Kx = [rx[0] / 2, rx[1] / 2, rx[2] / 2],
-       hx = 16,
-       cx = 128,
-       Jx = 64,
-       tx = 5,
-       Sx = 16 + 32 * tx;
+     var Be = Pe(5936);
+     const fe = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let Ee = fe;
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30768` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L46) · [Before (L30768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30768)

```diff
-       return [Math.floor(xx[0]) - Kx[0], Math.floor(xx[1]) - Kx[1], Math.floor(xx[2]) - Kx[2]]
+       Ee = null !== ee && void 0 !== ee ? ee : fe
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30771-L30789` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L49) · [Before (L30771-L30789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30771-L30789)

```diff
-     function ox(xx, Hx) {
-       const Ox = rx,
-         Kx = {
-           lo: [0, 0, 0],
-           size: [Ox[0], Ox[1], Ox[2]]
-         };
-       if (!xx) return [Kx];
-       const hx = [];
-       for (let rx = 0; rx < 3; rx++) {
-         const cx = Hx[rx] - xx[rx];
-         if (Math.abs(cx) >= Ox[rx]) return [Kx];
-         if (0 === cx) continue;
-         const Jx = [0, 0, 0],
-           tx = [Ox[0], Ox[1], Ox[2]];
-         Jx[rx] = cx > 0 ? Ox[rx] - cx : 0, tx[rx] = Math.abs(cx), hx.push({
-           lo: Jx,
- ... (3 more removed lines; see GitHub link above)
+     function Qe() {
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30794-L30805` → after: `L69-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L69-L73) · [Before (L30794-L30805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30794-L30805)

```diff
-       const Ox = rx,
-         Kx = Ox[0] / hx,
-         cx = Hx * Kx - xx[0] & Ox[0] - 1,
-         Jx = Math.min(Kx, Ox[0] - cx),
-         tx = [{
-           lo: [cx, 0, 0],
-           size: [Jx, Ox[1], Ox[2]]
-         }];
-       return Jx < Kx && tx.push({
-         lo: [0, 0, 0],
-         size: [Kx - Jx, Ox[1], Ox[2]]
-       }), tx
+       for (const Be of Fe) try {
+         Be(ee)
+       } catch (Pe) {
+         Me(Pe)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30810-L30813` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L77-L79) · [Before (L30810-L30813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30810-L30813)

```diff
-       const Hx = Math.hypot(xx[0], xx[1], xx[2]);
-       if (Hx < 1e-4) return [...Xx];
-       const Ox = xx[1] >= 0 ? 1 : -1;
-       return [Ox * xx[0] / Hx, Ox * xx[1] / Hx, Ox * xx[2] / Hx]
+       return ge.add(ee), () => {
+         ge.delete(ee)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30835` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L83-L89) · [Before (L30835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30835)

```diff
-       Kx(Hx, 0, xx[3] + xx[2], xx[7] + xx[6], xx[11] + xx[10], xx[15] + xx[14]), Kx(Hx, 4, xx[3] - xx[2], xx[7] - xx[6], xx[11] - xx[10], xx[15] - xx[14]), Kx(Hx, 8, xx[3] + xx[0], xx[7] + xx[4], xx[11] + xx[8], xx[15] + xx[12]), Kx(Hx, 12, xx[3] - xx[0], xx[7] - xx[4], xx[11] -  … [truncated]
+       const Pe = Ue < 0 ? 0 : ee - Ue;
+       Ue = ee;
+       for (const fe of ge) try {
+         fe(Pe)
+       } catch (Be) {
+         Me(Be)
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30838-L30841` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L92-L95) · [Before (L30838-L30841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30838-L30841)

```diff
-     function Kx(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = Math.sqrt(Ox * Ox + rx * rx + Kx * Kx);
-       let Jx = 0;
-       0 !== cx && (Jx = 1 / cx), xx[Hx] = Ox * Jx, xx[Hx + 1] = rx * Jx, xx[Hx + 2] = Kx * Jx, xx[Hx + 3] = hx * Jx
+     function re(ee) {
+       return Ke.add(ee), () => {
+         Ke.delete(ee)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30844-L30849` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L98-L100) · [Before (L30844-L30849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30844-L30849)

```diff
-     function hx(xx, Hx, Ox, rx, Kx) {
-       for (let hx = 0; hx < 24; hx += 4) {
-         const cx = xx[hx],
-           Jx = xx[hx + 1],
-           tx = xx[hx + 2];
-         if (cx * (cx >= 0 ? Hx + Kx : Hx) + Jx * (Jx >= 0 ? Ox + Kx : Ox) + tx * (tx >= 0 ? rx + Kx : rx) + xx[hx + 3] < 0) return !1
+     function Ie(ee) {
+       return ke.add(ee), () => {
+         ke.delete(ee)
```

#### 20. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30853-L30878` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L103) · [Before (L30853-L30878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30853-L30878)

```diff
-     Ox.d(Hx, {
-       c: () => hx,
-       e: () => rx
-     })
-   },
-   41932: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx,
-       e: () => ox
-     });
-     var rx = Ox(10785),
-       Kx = Ox(10814),
-       hx = Ox(10824);
-     const cx = [0, 0, 0, 1, 1, 1],
-       Jx = (0, Kx.c)([
-         [2, 0, 2, 6, 6, 6]
- ... (10 more removed lines; see GitHub link above)
+     let De = 0;
```

#### 21. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30881-L30887` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L106) · [Before (L30881-L30887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30881-L30887)

```diff
-       const {
-         MN: Hx,
-         model: Ox,
-         blockModel: Kx,
-         meta: ox
-       } = rx.i[xx];
-       return void 0 !== Hx ? Hx : "CentreCross" === Ox ? Jx : null !== Kx && void 0 !== Kx && Kx.startsWith("torch") ? ox.halfblockPlacement === hx.e.side ? Dx[ox.rot - 1] : ox.halfblockPlacement === hx.e.top ? Sx : tx : cx
+       De += ee
```

#### 22. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30949-L30950` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L109-L111) · [Before (L30949-L30950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30949-L30950)

```diff
-     function cx(xx) {
-       return "logs" === xx.goal ? xx.amount : 1
+     function ve() {
+       const ee = De;
+       return De = 0, ee
```

#### 23. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30982` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L115-L117) · [Before (L30982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30982)

```diff
-       return rx && hx(xx), xx
+       return me.add(ee), () => {
+         me.delete(ee)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L30986-L30988` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L121-L122) · [Before (L30986-L30988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L30986-L30988)

```diff
-       if ("object" === typeof xx && null !== xx && !Object.isFrozen(xx)) {
-         Object.freeze(xx);
-         for (const Hx of Object.keys(xx)) hx(xx[Hx])
+       return Oe.add(ee), () => {
+         Oe.delete(ee)
```

#### 25. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40340-L40346` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L126-L127) · [Before (L40340-L40346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40340-L40346)

```diff
-     function Jx(xx, Hx, Ox) {
-       const rx = "Slab" === Ox ? Xx : Dx,
-         Kx = {};
-       return Hx.forEach((Hx => {
-         const hx = `${Hx} ${xx}`;
-         Object.assign(Kx, rx(`${hx} ${Ox}`, hx))
-       })), Kx
+     function ae() {
+       ie = 0, de = 0, Ue = -1
```

#### 26. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40350-L40357` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L131-L134) · [Before (L40350-L40357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40350-L40357)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       const rx = {};
-       return Hx.forEach((Hx => {
-         rx[`${Hx} ${xx}`] = [{
-           item: "Maple Wood Planks",
-           amt: Ox
-         }]
-       })), rx
+       if ("paced" === ee) return de += Me, null;
+       if ("drawn" !== ee && "skipped" !== ee) return null;
+       const Pe = Me + de;
+       return de = 0, Pe
```

#### 27. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40360-L40369` → after: `L137-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L137-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L137-L152) · [Before (L40360-L40369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40360-L40369)

```diff
-     function Sx(xx, Hx, Ox) {
-       return {
-         [xx]: [{
-           requires: [{
-             items: [Hx],
-             amt: Ox
-           }],
-           produces: 4,
-           station: "Artisan Bench"
-         }]
+     function we(ee, Me, Pe, fe) {
+       const Ee = (0, Be.d)(Me),
+         Ne = ee > 0 ? performance.now() : 0;
+       for (let Be = 0; Be < ee; Be++)
+         for (const ee of me) try {
+           ee()
+         } catch (Qe) {
+           fe(Qe)
+         }
+       if (ee > 0 && be(performance.now() - Ne), null !== Pe) {
+         for (const ee of Ke) try {
+           ee(Pe)
+         } catch (Qe) {
+           fe(Qe)
+         }
+         ie += Pe
```

#### 28. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40371-L40386` → after: `L154-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L154-L161) · [Before (L40371-L40386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40371-L40386)

```diff
-     }
- 
-     function Dx(xx, Hx) {
-       return Sx(xx, Hx, 3)
-     }
- 
-     function ox(xx, Hx) {
-       return {
-         [xx]: [{
-           requires: [{
-             items: [Hx],
-             amt: 5
-           }],
-           produces: 3,
-           station: "Workbench"
-         }]
+       if ("drawn" === Me) {
+         const ee = ie;
+         ie = 0;
+         for (const Me of ke) try {
+           Me(ee)
+         } catch (Qe) {
+           fe(Qe)
+         }
```

#### 29. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40388-L40399` → after: `L163-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L163-L166) · [Before (L40388-L40399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40388-L40399)

```diff
-     }
- 
-     function ix(xx, Hx) {
-       return {
-         [xx]: [{
-           requires: [{
-             items: [Hx],
-             amt: 4
-           }],
-           produces: 1,
-           station: "Workbench"
-         }]
+       for (const Be of Oe) try {
+         Be(ee, Ee)
+       } catch (Qe) {
+         fe(Qe)
```

#### 30. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40407` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L170) · [Before (L40407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40407)

```diff
-   41273: (xx, Hx, Ox) => {
+   43714: (ee, Me, Pe) => {
```

#### 31. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40409` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L172) · [Before (L40409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40409)

```diff
-       b: () => rx.i
+       e: () => Be
```

#### 32. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40411` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L174-L183) · [Before (L40411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40411)

```diff
-     var rx = Ox(212)
+     const Be = {
+       stop: () => Be,
+       fade: () => Be,
+       rate: () => Be,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => Be,
+       setPannerAttr: () => Be,
+       setPosition: () => Be
+     }
```

#### 33. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40413` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L185) · [Before (L40413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40413)

```diff
-   41120: (xx, Hx, Ox) => {
+   5951: (ee, Me, Pe) => {
```

#### 34. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40415-L40416` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L187-L189) · [Before (L40415-L40416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40415-L40416)

```diff
-       c: () => rx,
-       g: () => Kx
+       e: () => Fe,
+       i: () => Ee,
+       k: () => Qe
```

#### 35. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40418` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L191-L192) · [Before (L40418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40418)

```diff
-     const rx = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((xx => [xx, `${xx}_block`])));
+     var Be = Pe(3501),
+       fe = Pe(5959);
```

#### 36. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40421-L40422` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L195-L199) · [Before (L40421-L40422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40421-L40422)

```diff
-       var Hx;
-       return null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : xx
+       let {
+         action: Me,
+         flags: Pe
+       } = ee;
+       return "mid-fire" === Me && 0 !== (Pe & Be.d.AltLeftClick)
```

#### 37. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40424-L40433` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L201) · [Before (L40424-L40433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40424-L40433)

```diff
-   },
-   41632: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => hx,
-       f: () => Jx
-     });
-     var rx = Ox(409),
-       Kx = Ox(5555);
-     const hx = new Set(Kx.k),
-       cx = new Map;
+     const Ne = new Set;
```

#### 38. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40435-L40439` → after: `L203-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L203-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L203-L219) · [Before (L40435-L40439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40435-L40439)

```diff
-     function Jx(xx, Hx) {
-       let Ox = cx.get(Hx);
-       void 0 === Ox && (Ox = new Map, cx.set(Hx, Ox));
-       let Kx = Ox.get(xx);
-       return void 0 === Kx && (Kx = `${xx}${(0,rx.z)(Hx)}`, Ox.set(xx, Kx)), Kx
+     function Qe(ee) {
+       return Ne.add(ee), () => {
+         Ne.delete(ee)
+       }
+     }
+ 
+     function Fe(ee) {
+       const Me = fe.e[255 & ee];
+       if (void 0 === Me) return;
+       const Pe = ee >>> 8 & 255,
+         Ee = {
+           action: Me,
+           down: 0 !== (Pe & Be.d.Down),
+           flags: Pe,
+           press: ee >>> 16
+         };
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40442` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L222) · [Before (L40442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40442)

```diff
-   41265: (xx, Hx, Ox) => {
+   5959: (ee, Me, Pe) => {
```

#### 40. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40444` → after: `L224-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L224-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L224-L506) · [Before (L40444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40444)

```diff
-       e: () => hx
+       e: () => fe,
+       f: () => Ee,
+       j: () => Ne,
+       n: () => Be,
+       o: () => Qe
+     });
+     const Be = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+ ... (267 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40446-L40447` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L508-L512) · [Before (L40446-L40447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40446-L40447)

```diff
-     const rx = 1400,
-       Kx = .45;
+     var Be = Pe(5949),
+       fe = Pe(3501),
+       Ee = Pe(5964);
+     let Ne = !1,
+       Qe = !1;
```

#### 42. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40450` → after: `L515-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L515-L520) · [Before (L40450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40450)

```diff
-       return xx < rx ? Math.pow(rx / xx, Kx) : 1
+       Ne = !0;
+       try {
+         ee()
+       } finally {
+         Ne = !1
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40481-L40482` → after: `L523-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L523-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L523-L538) · [Before (L40481-L40482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40481-L40482)

```diff
-     function Kx(xx) {
-       return hx(xx).then(Ox)
+     function ge(ee, Me) {
+       if (Ne) return !1;
+       switch (ee) {
+         case Be.G.MouseDown:
+         case Be.G.MouseUp:
+         case Be.G.TouchStart:
+         case Be.G.TouchEnd:
+         case Be.G.TouchCancel:
+         case Be.G.TouchButton:
+           return !0;
+         case Be.G.KeyDown:
+         case Be.G.KeyUp:
+           return 0 === (Me & fe.f.Repeat) && !(0, Ee.f)(document.activeElement);
+         default:
+           return !1
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40486-L40492` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L542-L544) · [Before (L40486-L40492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40486-L40492)

```diff
-       return Promise.resolve().then((() => {
-         if (!Ox.o(rx, xx)) {
-           var Hx = new Error("Cannot find module '" + xx + "'");
-           throw Hx.code = "MODULE_NOT_FOUND", Hx
-         }
-         return rx[xx]
-       }))
+       Qe || (Qe = !0, queueMicrotask((() => {
+         Qe = !1, ee()
+       })))
```

#### 45. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40496-L40535` → after: `L547-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L547-L555) · [Before (L40496-L40535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40496-L40535)

```diff
-   41190: (xx, Hx, Ox) => {
-     var rx = {
-       "./animator.ts": 39417,
-       "./autoRemoveMesh.ts": 41197,
-       "./autoRotate.js": 41169,
-       "./bullet.js": 41202,
-       "./cameraShake.ts": 41208,
-       "./cape.ts": 41173,
-       "./crouchingHandler.ts": 41225,
-       "./doOnFirstTick.ts": 41210,
-       "./entityMultilineText.ts": 41234,
-       "./entityName.ts": 41254,
-       "./flashingMeshOverlay.js": 41269,
-       "./floating.ts": 41281,
-       "./forcedCameraTransition.ts": 41283,
-       "./fourLeggedMesh.ts": 41162,
- ... (24 more removed lines; see GitHub link above)
+   5964: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Qe,
+       f: () => Ne,
+       h: () => ge
+     });
+     var Be = Pe(3501),
+       fe = Pe(3506);
+     const Ee = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 46. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40538-L40539` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L558) · [Before (L40538-L40539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40538-L40539)

```diff
-       var Hx = hx(xx);
-       return Ox(Hx)
+       return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !Ee.has(ee.type))
```

#### 47. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40543-L40545` → after: `L562-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L562-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L562-L581) · [Before (L40543-L40545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40543-L40545)

```diff
-       if (!Ox.o(rx, xx)) {
-         var Hx = new Error("Cannot find module '" + xx + "'");
-         throw Hx.code = "MODULE_NOT_FOUND", Hx
+       let Me = null;
+       const Pe = Pe => {
+           const fe = Ne(Pe);
+           fe !== Me && (Me = fe, ee(Be.g.UiCapture, Be.A.Keyboard, 0, 0, fe ? Be.A.Keyboard : 0))
+         },
+         fe = ee => {
+           Pe(ee.target)
+         },
+         Ee = ee => {
+           Pe(ee.relatedTarget)
+         },
+         Qe = () => {
+           Pe(document.activeElement)
+         },
+         Fe = {
+           capture: !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40584-L40589` → after: `L586-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L586-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L586-L592) · [Before (L40584-L40589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40584-L40589)

```diff
-     function hx(xx) {
-       if (!Ox.o(rx, xx)) {
-         var Hx = new Error("Cannot find module '" + xx + "'");
-         throw Hx.code = "MODULE_NOT_FOUND", Hx
-       }
-       return rx[xx]
+     function ge(ee, Me) {
+       var Pe;
+       let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Fe.set(Be, (null !== (Pe = Fe.get(Be)) && void 0 !== Pe ? Pe : 0) & ~ee | Me & ee);
+       let Ee = 0;
+       for (const fe of Fe.values()) Ee |= fe;
+       return (0, fe.B)(ee, Ee & ee)
```

#### 49. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40619-L40661` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L595) · [Before (L40619-L40661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40619-L40661)

```diff
-   41726: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
-   },
-   41731: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
-   },
-   41734: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
-   },
-   41738: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
-   },
-   41746: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
-   },
-   41751: (xx, Hx, Ox) => {
- ... (27 more removed lines; see GitHub link above)
+   43808: (ee, Me, Pe) => {
```

#### 50. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40663` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L597) · [Before (L40663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40663)

```diff
-       b: () => hx
+       e: () => Be
```

#### 51. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40665-L40704` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L599) · [Before (L40665-L40704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40665-L40704)

```diff
-     var rx = Ox(2671);
-     const Kx = ["none", "idle", "now"];
- 
-     function hx() {
-       const xx = () => (0, rx.B)();
-       return {
-         memoryBytes: () => (0, rx.t)().buffer.byteLength,
-         reserveUpFront: Hx => xx().ES(Hx),
-         reserveAhead: Hx => xx().PS(Hx),
-         setCeiling: Hx => {
-           xx().US(Hx)
-         },
-         lowWater: () => Kx[xx().AS()] ?? "none",
-         stats: () => function(xx) {
-           const Hx = new Uint32Array((0, rx.t)().buffer, xx, 17),
-             Ox = xx => Hx[xx] ?? 0,
- ... (24 more removed lines; see GitHub link above)
+     const Be = 2e3
```

#### 52. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40706` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L601) · [Before (L40706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40706)

```diff
-   7967: (xx, Hx, Ox) => {
+   43812: (ee, Me, Pe) => {
```

#### 53. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40708` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L603) · [Before (L40708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40708)

```diff
-       c: () => rx,
+       d: () => Ne,
```

#### 54. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40710-L40712` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L605) · [Before (L40710-L40712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40710-L40712)

```diff
-       i: () => Jx,
-       l: () => Kx,
-       o: () => hx
+       h: () => fe
```

#### 55. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40714-L40724` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L607) · [Before (L40714-L40724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40714-L40724)

```diff
-     const rx = ["terrain", "liquid", "model"];
- 
-     function Kx() {
-       const xx = [];
-       for (const Hx of [!1, !0])
-         for (const Ox of rx) xx.push({
-           strict: Hx,
-           program: Ox
-         });
-       return xx
-     }
+     let Be = null;
```

#### 56. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40727` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L610) · [Before (L40727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40727)

```diff
-       return `${xx.strict?"strict":"allow"}.${xx.program}`
+       Be = ee
```

#### 57. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40731` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L614) · [Before (L40731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40731)

```diff
-       return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
+       Be === ee && (Be = null)
```

#### 58. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L40735` → after: `L624-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L624-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/110.js#L624-L638) · [Before (L40735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/110.js#L40735)

```diff
-       return "off" !== Hx && (null === xx || xx.some((xx => xx.key.strict === ("strict" === Hx) && !cx(xx))))
+       if (!Object.prototype.hasOwnProperty.call(ee, Me)) throw new TypeError("attempted to use private field on non-instance");
+       return ee
+     }
+     Pe.d(Me, {
+       c: () => Be
+     })
+   },
+   43727: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => fe
+     });
+     var Be = 0;
+ 
+     function fe(ee) {
+       return "__private_" + Be++ + "_" + ee
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L4)

```diff
-   6030: (xx, Hx, Ox) => {
+   43547: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L6-L9)

```diff
-       Howl: () => Kx.Howl,
-       Howler: () => Kx.Howler,
-       musicOutput: () => Nx,
-       readyAudioContext: () => Ax
+       startWasmPadGameplay: () => Ce
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L11-L14` → after: `L8-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L8-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L8-L244) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L11-L14)

```diff
-     var rx, Kx = Ox(6034),
-       hx = Ox(4972),
-       cx = Ox(5755);
-     const Jx = Kx.Howler;
+     Pe(43551);
+     var Be = Pe(43560),
+       fe = Pe(43573),
+       Ee = Pe(2293),
+       Ne = Pe(43585),
+       Qe = Pe(5949),
+       Fe = Pe(5934),
+       ge = Pe(43587),
+       Ue = Pe(38712),
+       Ke = Pe(5959),
+       ke = Pe(43636),
+       ie = Pe(3506),
+       de = Pe(10302),
+       me = Pe(43569),
+       Oe = Pe(10273),
+       Re = Pe(41683);
+ ... (221 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L17-L40` → after: `L247-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L247-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L247-L304) · [Before (L17-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L17-L40)

```diff
-       var xx, Hx;
-       if (Jx.ctx || !Jx.usingWebAudio || "undefined" === typeof AudioContext || !(0, cx.i)()) return;
-       const Ox = navigator.audioSession;
-       let rx;
-       "auto" === (null === Ox || void 0 === Ox ? void 0 : Ox.type) && (Ox.type = "ambient");
-       try {
-         rx = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Kx = rx.createGain();
-       Kx.gain.setValueAtTime(Jx._muted ? 0 : null !== (xx = Jx._volume) && void 0 !== xx ? xx : 1, rx.currentTime), Kx.connect(rx.destination), Jx.ctx = rx, Jx.masterGain = Kx, null === (Hx = Jx._setup) || void 0 === Hx || Hx.call(Jx)
-     }
-     Jx._mobileUnloaded = !0;
- ... (8 more removed lines; see GitHub link above)
+       return Ee
+     }
+     const Fe = new Set,
+       ge = new Set;
+     let Ue = -1;
+     const Ke = new Set,
+       ke = new Set;
+     let ie = 0,
+       de = 0;
+     const me = new Set,
+       Oe = new Set;
+ 
+     function Re(ee) {
+       return Fe.add(ee), () => {
+         Fe.delete(ee)
+       }
+ ... (42 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L43-L73` → after: `L307-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L307-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L307-L692) · [Before (L43-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L43-L73)

```diff
-       for (; Jx._html5AudioPool.length < Jx.html5PoolSize;) {
-         const xx = new Audio;
-         xx._unlocked = !0, Jx._releaseHtml5Audio(xx)
-       }
-       for (const Hx of Jx._howls)
-         if (!Hx._webAudio)
-           for (const Ox of Hx._getSoundIds()) {
-             var xx;
-             const rx = null === (xx = Hx._soundById(Ox)) || void 0 === xx ? void 0 : xx._node;
-             rx && !rx._unlocked && (rx._unlocked = !0, rx.load())
-           }
-     }
-     ox.init = function(xx) {
-       return tx(), ix.call(this, xx)
-     }, (0, cx.i)() && (Jx._unlockAudio = () => {
-       const xx = Jx.ctx;
- ... (15 more removed lines; see GitHub link above)
+       const ee = De;
+       return De = 0, ee
+     }
+ 
+     function ne(ee) {
+       return me.add(ee), () => {
+         me.delete(ee)
+       }
+     }
+ 
+     function Ae(ee) {
+       return Oe.add(ee), () => {
+         Oe.delete(ee)
+       }
+     }
+ 
+ ... (370 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L76` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L695) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L76)

```diff
-           Xx(), Kx()
+           Pe(document.activeElement)
```
