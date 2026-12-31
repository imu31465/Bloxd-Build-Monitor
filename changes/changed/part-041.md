# Changed — Bundle Modifications Report (Part 041 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `41 / 104` (**273** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (576 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 387. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6990-L7017` → after: `L29539-L29540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29539-L29540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29539-L29540) · [Before (L6990-L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6990-L7017)

```diff
-     }
- 
-     function On() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
-     function nn() {
-       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
-     }
- 
-     function gn(mm) {
-       if (!mm) return null;
-       return mm.nodeType === mm.ELEMENT_NODE ? mm : RO.parentElement(mm)
-     }
- 
-     function Yn(mm, xm, Qm, am) {
- ... (12 more removed lines; see GitHub link above)
+       getInput(UU) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, UU)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7029-L7070` → after: `L29543-L29551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29543-L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29543-L29551) · [Before (L7029-L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7029-L7070)

```diff
- 
-     function Kn(mm, xm) {
-       if (Am(mm)) return !1;
-       const Qm = xm.getId(mm);
-       if (!xm.has(Qm)) return !0;
-       const am = RO.parentNode(mm);
-       return (!am || am.nodeType !== mm.DOCUMENT_NODE) && (!am || Kn(am, xm))
-     }
- 
-     function yn(mm) {
-       return Boolean(mm.changedTouches)
-     }
- 
-     function en() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       "NodeList" in mm && !mm.NodeList.prototype.forEach && (mm.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in mm && !mm.DOMTokenList.prototype.forEach && (mm.DOMTokenList.prototype.forEach = Array.prototype.forEach)
- ... (26 more removed lines; see GitHub link above)
+     class SU {
+       constructor(UU) {
+         this._registeredManagers = new Array, this._refCount = 0, this.registerManager = UU => {
+           for (let pU = 0; pU < this._devices.length; pU++) {
+             const aU = this._devices[pU];
+             for (const EU in aU) {
+               const aU = +EU;
+               UU._addDevice(new GU(this._deviceInputSystem, pU, aU))
+             }
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7072-L7075` → after: `L29553-L29575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29553-L29575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29553-L29575) · [Before (L7072-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7072-L7075)

```diff
-         } else if (Om in xm) {
-           const mm = xm[Om];
-           mm.children.push(Qm(Xm, mm))
-         } else am.push(Qm(Xm, null))
+           this._registeredManagers.push(UU)
+         }, this.unregisterManager = UU => {
+           const pU = this._registeredManagers.indexOf(UU);
+           pU > -1 && this._registeredManagers.splice(pU, 1)
+         };
+         const pU = Object.keys(lU).length / 2;
+         this._devices = new Array(pU);
+         const aU = (UU, pU) => {
+             this._devices[UU] || (this._devices[UU] = new Array), this._devices[UU][pU] || (this._devices[UU][pU] = pU);
+             for (const aU of this._registeredManagers) {
+               const EU = new GU(this._deviceInputSystem, UU, pU);
+               aU._addDevice(EU)
+             }
+           },
+           EU = (UU, pU) => {
+             this._devices[UU]?.[pU] && delete this._devices[UU][pU];
+ ... (7 more added lines; see GitHub link above)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7077-L7109` → after: `L29577-L29578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29577-L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29577-L29578) · [Before (L7077-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7077-L7109)

```diff
-       return am
-     }
- 
-     function bn(mm, xm) {
-       xm(mm.value);
-       for (let Qm = mm.children.length - 1; Qm >= 0; Qm--) bn(mm.children[Qm], xm)
-     }
- 
-     function Vn(mm, xm) {
-       return Boolean("IFRAME" === mm.nodeName && xm.getMeta(mm))
-     }
- 
-     function Dn(mm, xm) {
-       return Boolean("LINK" === mm.nodeName && mm.nodeType === mm.ELEMENT_NODE && mm.getAttribute && "stylesheet" === mm.getAttribute("rel") && xm.getMeta(mm))
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       dispose() {
+         this._deviceInputSystem.dispose()
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7112-L7127` → after: `L29581-L29587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29581-L29587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29581-L29587) · [Before (L7112-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7112-L7127)

```diff
- 
-     function Pn(mm) {
-       return !!mm && (mm instanceof xO && "shadowRoot" in mm ? Boolean(mm.shadowRoot) : Boolean(RO.shadowRoot(mm)))
-     }
- 
-     function tn(mm, xm) {
-       const Qm = null == mm ? void 0 : mm[xm[0]];
-       return Qm ? 1 === xm.length ? Qm : tn(Qm.cssRules, xm.slice(1)) : null
-     }
- 
-     function Jn(mm) {
-       const xm = [...mm],
-         Qm = xm.pop();
-       return {
-         positions: xm,
-         index: Qm
+     class iU {
+       getDeviceSource(UU, pU) {
+         if (void 0 === pU) {
+           if (void 0 === this._firstDevice[UU]) return null;
+           pU = this._firstDevice[UU]
+         }
+         return this._devices[UU] && void 0 !== this._devices[UU][pU] ? this._devices[UU][pU] : null
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7129-L7136` → after: `L29589-L29636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29589-L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29589-L29636) · [Before (L7129-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7129-L7136)

```diff
-     }
- 
-     function An(mm) {
-       const xm = new Set,
-         Qm = [];
-       for (let am = mm.length; am--;) {
-         const Xm = mm[am];
-         xm.has(Xm.id) || (Qm.push(Xm), xm.add(Xm.id))
+       getDeviceSources(UU) {
+         return this._devices[UU] ? this._devices[UU].filter((UU => !!UU)) : []
+       }
+       constructor(UU) {
+         const pU = Object.keys(lU).length / 2;
+         this._devices = new Array(pU), this._firstDevice = new Array(pU), this._engine = UU, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new SU(UU)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new dU.d((UU => {
+           for (const pU of this._devices)
+             if (pU)
+               for (const aU of pU) aU && this.onDeviceConnectedObservable.notifyObserver(UU, aU)
+         })), this.onDeviceDisconnectedObservable = new dU.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = UU.rpU.add((() => {
+           this.dispose()
+         }))
+       }
+       dispose() {
+         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7140-L7142` → after: `L29639-L29640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29639-L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29639-L29640) · [Before (L7140-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7140-L7142)

```diff
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (xn = new Proxy(xn, {
-       get: (mm, xm, Qm) => ("map" === xm && console.error(mn), Reflect.get(mm, xm, Qm))
-     }));
+     class jU {}
+     jU._IsPickingAvailable = !1;
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7145` → after: `L29643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29643) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7145)

```diff
-         Om(this, "id", 1), Om(this, "styleIDMap", new WeakMap), Om(this, "idStyleMap", new Map)
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7147-L7148` → after: `L29645-L29646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29645-L29646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29645-L29646) · [Before (L7147-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7147-L7148)

```diff
-       getId(mm) {
-         return this.styleIDMap.get(mm) ?? -1
+       get singleClick() {
+         return this._singleClick
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7150-L7151` → after: `L29648-L29649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29648-L29649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29648-L29649) · [Before (L7150-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7150-L7151)

```diff
-       has(mm) {
-         return this.styleIDMap.has(mm)
+       get OH() {
+         return this._doubleClick
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7153-L7156` → after: `L29651-L29652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29651-L29652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29651-L29652) · [Before (L7153-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7153-L7156)

```diff
-       add(mm, xm) {
-         if (this.has(mm)) return this.getId(mm);
-         let Qm;
-         return Qm = void 0 === xm ? this.id++ : xm, this.styleIDMap.set(mm, Qm), this.idStyleMap.set(Qm, mm), Qm
+       get hasSwiped() {
+         return this._hasSwiped
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7158-L7159` → after: `L29654-L29655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29654-L29655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29654-L29655) · [Before (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7158-L7159)

```diff
-       getStyle(mm) {
-         return this.idStyleMap.get(mm) || null
+       get ignore() {
+         return this._ignore
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7161-L7162` → after: `L29657-L29658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29657-L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29657-L29658) · [Before (L7161-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
+       set singleClick(UU) {
+         this._singleClick = UU
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7164-L7165` → after: `L29660-L29667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29660-L29667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29660-L29667) · [Before (L7164-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       set OH(UU) {
+         this._doubleClick = UU
+       }
+       set hasSwiped(UU) {
+         this._hasSwiped = UU
+       }
+       set ignore(UU) {
+         this._ignore = UU
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7203-L7422` → after: `L29671-L29675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29671-L29675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29671-L29675) · [Before (L7203-L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7203-L7422)

```diff
-       constructor() {
-         Om(this, "frozen", !1), Om(this, "locked", !1), Om(this, "texts", []), Om(this, "attributes", []), Om(this, "attributeMap", new WeakMap), Om(this, "removes", []), Om(this, "mapRemoves", []), Om(this, "movedMap", {}), Om(this, "addedSet", new Set), Om(this, "movedSet", new … [truncated]
-           mm.forEach(this.processMutation), this.emit()
-         })), Om(this, "emit", (() => {
-           if (this.frozen || this.locked) return;
-           const mm = [],
-             xm = new Set;
-           for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
-           for (const ym of this.movedSet) {
-             const mm = RO.parentNode(ym);
-             this.removesSubTreeCache.has(mm) && !this.movedSet.has(mm) || this.addedSet.add(ym)
-           }
-           let Qm = null,
-             am = null,
-             Xm = -1,
-             Om = null,
- ... (204 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
+       }
+       get meshUnderPointer() {
+         return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7424-L7427` → after: `L29677-L29678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29677-L29678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29677-L29678) · [Before (L7424-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7424-L7427)

```diff
-       init(mm) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
-           this[xm] = mm[xm]
-         }))
+       getMeshUnderPointerByPointerId(UU) {
+         return this._meshUnderPointerId[UU] || null
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7429-L7430` → after: `L29680-L29681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29680-L29681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29680-L29681) · [Before (L7429-L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7429-L7430)

```diff
-       freeze() {
-         this.frozen = !0, this.canvasManager.freeze()
+       get unTranslatedPointer() {
+         return new DU.q(this._unTranslatedPointerX, this._unTranslatedPointerY)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7432-L7433` → after: `L29683-L29684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29683-L29684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29683-L29684) · [Before (L7432-L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7432-L7433)

```diff
-       unfreeze() {
-         this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
+       get pointerX() {
+         return this._pointerX
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7435-L7436` → after: `L29686-L29687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29686-L29687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29686-L29687) · [Before (L7435-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7435-L7436)

```diff
-       isFrozen() {
-         return this.frozen
+       set pointerX(UU) {
+         this._pointerX = UU
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7438-L7439` → after: `L29689-L29690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29689-L29690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29689-L29690) · [Before (L7438-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7438-L7439)

```diff
-       lock() {
-         this.locked = !0, this.canvasManager.lock()
+       get pointerY() {
+         return this._pointerY
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7441-L7442` → after: `L29692-L29693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29692-L29693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29692-L29693) · [Before (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7441-L7442)

```diff
-       unlock() {
-         this.locked = !1, this.canvasManager.unlock(), this.emit()
+       set pointerY(UU) {
+         this._pointerY = UU
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7444-L7445` → after: `L29695-L29697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29695-L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29695-L29697) · [Before (L7444-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
+       _updatePointerPosition(UU) {
+         const pU = this._scene.KV().getInputElementClientRect();
+         pU && (this._pointerX = UU.clientX - pU.left, this._pointerY = UU.clientY - pU.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7447-L7471` → after: `L29699-L29707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29699-L29707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29699-L29707) · [Before (L7447-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7447-L7471)

```diff
-     }
- 
-     function Bn(mm, xm) {
-       mm.delete(xm), RO.childNodes(xm).forEach((xm => Bn(mm, xm)))
-     }
- 
-     function pn(mm, xm) {
-       return 0 !== mm.size && Mn(mm, xm)
-     }
- 
-     function Mn(mm, xm) {
-       if (mm.has(xm)) return !0;
-       const Qm = RO.parentNode(xm);
-       return !!Qm && Mn(mm, Qm)
-     }
-     let Wn;
- ... (9 more removed lines; see GitHub link above)
+       _processPointerMove(UU, pU) {
+         const aU = this._scene,
+           EU = aU.KV(),
+           cU = EU.getInputElement();
+         cU && (cU.tabIndex = EU.canvasTabIndex, aU.doNotHandleCursors || (cU.style.cursor = aU.defaultCursor)), this._setCursorAndPointerOverMesh(UU, pU, aU);
+         for (const HU of aU._pointerMoveStage) {
+           UU = UU || this._pickMove(pU);
+           const aU = !!UU?.pickedMesh;
+           UU = HU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, aU, cU)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7473-L7523` → after: `L29709-L29776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29709-L29776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29709-L29776) · [Before (L7473-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7473-L7523)

```diff
-       },
-       qn = [];
- 
-     function zn(mm) {
-       try {
-         if ("composedPath" in mm) {
-           const xm = mm.composedPath();
-           if (xm.length) return xm[0]
-         } else if ("path" in mm && mm.path.length) return mm.path[0]
-       } catch {}
-       return mm && mm.target
-     }
- 
-     function Ln(mm, xm) {
-       const Qm = new En;
-       qn.push(Qm), Qm.init(mm);
- ... (35 more removed lines; see GitHub link above)
+         const XU = pU.inputIndex >= RU.MouseWheelX && pU.inputIndex <= RU.MouseWheelZ ? WU.e.POINTERWHEEL : WU.e.POINTERMOVE;
+         let dU;
+         aU.onPointerMove && (UU = UU || this._pickMove(pU), aU.onPointerMove(pU, UU, XU)), UU ? (dU = new WU.j(XU, pU, UU), this._setRayOnPointerInfo(UU, pU)) : (dU = new WU.j(XU, pU, null, this), this._movePointerInfo = dU), aU.onPointerObservable.hasObservers() && aU.onPointerO … [truncated]
+       }
+       _setRayOnPointerInfo(UU, pU) {
+         const aU = this._scene;
+         UU && jU._IsPickingAvailable && (UU.ray || (UU.ray = aU.createPickingRay(pU.offsetX, pU.offsetY, DU.e.Identity(), aU.activeCamera)))
+       }
+       _addCameraPointerObserver(UU, pU) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(UU, pU)
+       }
+       _removeCameraPointerObserver(UU) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(UU)
+       }
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+ ... (52 more added lines; see GitHub link above)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7525-L7526` → after: `L29778-L29779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29778-L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29778-L29779) · [Before (L7525-L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7525-L7526)

```diff
-               case "touch":
-                 gm = fn.Touch;
+               case 1:
+                 EU.processTrigger(4, new MU(UU.pickedMesh, aU.pointerX, aU.pointerY, UU.pickedMesh, pU, UU));
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7528-L7529` → after: `L29781-L29782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29781-L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29781-L29782) · [Before (L7528-L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7528-L7529)

```diff
-               case "pen":
-                 gm = fn.Pen
+               case 2:
+                 EU.processTrigger(3, new MU(UU.pickedMesh, aU.pointerX, aU.pointerY, UU.pickedMesh, pU, UU))
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7531-L7547` → after: `L29784-L29830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29784-L29830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29784-L29830) · [Before (L7531-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7531-L7547)

```diff
-             gm === fn.Touch ? Gn[mm] === Gn.MouseDown ? Ym = "TouchStart" : Gn[mm] === Gn.MouseUp && (Ym = "TouchEnd") : fn.Pen
-           } else yn(Qm) && (gm = fn.Touch);
-           null !== gm ? (cm = gm, (Ym.startsWith("Touch") && gm === fn.Touch || Ym.startsWith("Mouse") && gm === fn.Mouse) && (gm = null)) : Gn[mm] === Gn.Click && (gm = cm, cm = null);
-           const Km = yn(Qm) ? Qm.changedTouches[0] : Qm;
-           if (!Km) return;
-           const ym = am.getId(nm),
-             {
-               clientX: em,
-               clientY: Fm
-             } = Km;
-           jn(xm)({
-             type: Gn[Ym],
-             id: ym,
-             x: em,
-             y: Fm,
-             ...null !== gm && {
- ... (1 more removed lines; see GitHub link above)
+             EU.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const UU = aU.mM(this._unTranslatedPointerX, this._unTranslatedPointerY, (UU => UU.jB && UU.isVisible && UU.isReady() && UU.actionManager && UU.actionManager.hasSpecificTrigger(8) && UU === this._pickedDownMesh), !1, aU.cameraToUseForPointers);
+               UU?.pickedMesh && EU && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > QU.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, EU.processTrigger(8, MU.CreateNew(UU.pickedMesh, pU)))
+             }), QU.LongPressDelay)
+           }
+         } else
+           for (const XU of aU._pointerDownStage) UU = XU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, pU, !1);
+         let EU;
+         const cU = WU.e.POINTERDOWN;
+         UU ? (aU.onPointerDown && aU.onPointerDown(pU, UU, cU), EU = new WU.j(cU, pU, UU), this._setRayOnPointerInfo(UU, pU)) : EU = new WU.j(cU, pU, null, this), aU.onPointerObservable.hasObservers() && aU.onPointerObservable.notifyObservers(EU, cU)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(UU, pU, aU) {
+         const EU = new PointerEvent("pointerup", pU);
+ ... (31 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7549-L7605` → after: `L29832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29832) · [Before (L7549-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7549-L7605)

```diff
-           })
-         })(mm);
-         if (window.PointerEvent) switch (Gn[mm]) {
-           case Gn.MouseDown:
-           case Gn.MouseUp:
-             nm = nm.replace("mouse", "pointer");
-             break;
-           case Gn.TouchStart:
-           case Gn.TouchEnd:
-             return
-         }
-         Ym.push(HO(nm, gm, Qm))
-       })), jn((() => {
-         Ym.forEach((mm => mm()))
-       }))
-     }
- ... (41 more removed lines; see GitHub link above)
+           }
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7607-L7641` → after: `L29834-L29850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29834-L29850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29834-L29850) · [Before (L7607-L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7607-L7641)

```diff
-         return Qm
-       }(mm, [])
-     }
- 
-     function Qg(mm, xm, Qm) {
-       let am, Xm;
-       return mm ? (mm.ownerNode ? am = xm.getId(mm.ownerNode) : Xm = Qm.getId(mm), {
-         styleId: Xm,
-         id: am
-       }) : {}
-     }
- 
-     function ag(mm, xm) {
-       let {
-         mirror: Qm,
-         stylesheetManager: am
- ... (19 more removed lines; see GitHub link above)
+       }
+       isPointerCaptured() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[UU]
+       }
+       attachControl() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const cU = this._scene,
+           XU = cU.KV();
+         EU || (EU = XU.getInputElement()), this._alreadyAttached && this.detachControl(), EU && (this._alreadyAttachedTo = EU), this._deviceSourceManager = new iU(XU), this._initActionManager = UU => {
+           if (!this._meshPickProceed) {
+             const pU = cU.skipPointerUpPicking || 0 === cU._registeredActions && !this._checkForPicking() && !cU.onPointerUp ? null : cU.mM(this._unTranslatedPointerX, this._unTranslatedPointerY, cU.pointerUpPredicate, cU.pointerUpFastCheck, cU.cameraToUseForPointers, cU.pointerU … [truncated]
+             this._currentPickResult = pU, pU && (UU = pU.hit && pU.pickedMesh ? pU.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7643-L7811` → after: `L29852-L29857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29852-L29857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29852-L29857) · [Before (L7643-L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7643-L7811)

```diff
-         }
-       }), jn((() => {
-         Object.defineProperty(xm, "adoptedStyleSheets", {
-           configurable: cm.configurable,
-           enumerable: cm.enumerable,
-           get: cm.get,
-           set: cm.set
-         })
-       }))) : () => {}
-     }
- 
-     function Xg(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Qm = mm.doc.defaultView;
-       if (!Qm) return () => {};
-       let am;
- ... (153 more removed lines; see GitHub link above)
+         }, this._delayedSimpleClick = (UU, pU, aU) => {
+           if ((Date.now() - this._previousStartingPointerTime > QU.DoubleClickDelay && !this._doubleClickOccured || UU !== this._previousButtonPressed) && (this._doubleClickOccured = !1, pU.singleClick = !0, pU.ignore = !1, this._delayedClicks[UU])) {
+             const pU = this._delayedClicks[UU].evt,
+               aU = WU.e.POINTERTAP,
+               EU = new WU.j(aU, pU, this._currentPickResult);
+             cU.onPointerObservable.hasObservers() && cU.onPointerObservable.hasSpecificMask(aU) && cU.onPointerObservable.notifyObservers(EU, aU), this._delayedClicks[UU] = null
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7813-L7822` → after: `L29859-L29880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29859-L29880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29859-L29880) · [Before (L7813-L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7813-L7822)

```diff
- 
-           function Fm(mm, Qm) {
-             const Xm = mg.get(mm);
-             if (!Xm || Xm.text !== Qm.text || Xm.isChecked !== Qm.isChecked) {
-               mg.set(mm, Qm);
-               const Xm = am.getId(mm);
-               jn(xm)({
-                 ...Qm,
-                 id: Xm
-               })
+         }, this._initClickEvent = (UU, pU, aU, EU) => {
+           const cU = new eU;
+           this._currentPickResult = null;
+           let XU = null,
+             dU = UU.hasSpecificMask(WU.e.POINTERPICK) || pU.hasSpecificMask(WU.e.POINTERPICK) || UU.hasSpecificMask(WU.e.POINTERTAP) || pU.hasSpecificMask(WU.e.POINTERTAP) || UU.hasSpecificMask(WU.e.POINTERDOUBLETAP) || pU.hasSpecificMask(WU.e.POINTERDOUBLETAP);
+           !dU && qU && (XU = this._initActionManager(XU, cU), XU && (dU = XU.hasPickTriggers));
+           let HU = !1;
+           if (dU = dU && !this._isMultiTouchGesture, dU) {
+             const dU = aU.button;
+             if (cU.hasSwiped = this._isPointerSwiping(), !cU.hasSwiped) {
+               let sU = !QU.ExclusiveDoubleClickMode;
+               if (sU || (sU = !UU.hasSpecificMask(WU.e.POINTERDOUBLETAP) && !pU.hasSpecificMask(WU.e.POINTERDOUBLETAP), sU && !qU.HasSpecificTrigger(6) && (XU = this._initActionManager(XU, cU), XU && (sU = !XU.hasSpecificTrigger(6)))), sU)(Date.now() - this._previousStartingPoint … [truncated]
+               else {
+                 const UU = {
+                   evt: aU,
+                   clickInfo: cU,
+ ... (6 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7825-L7844` → after: `L29883-L29918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29883-L29918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29883-L29918) · [Before (L7825-L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7825-L7844)

```diff
-           const bm = ("last" === Km.input ? ["change"] : ["input", "change"]).map((mm => HO(mm, jn(em), Qm))),
-             Vm = Qm.defaultView;
-           if (!Vm) return () => {
-             bm.forEach((mm => mm()))
-           };
-           const Dm = Vm.Object.getOwnPropertyDescriptor(Vm.HTMLInputElement.prototype, "value"),
-             um = [
-               [Vm.HTMLInputElement.prototype, "value"],
-               [Vm.HTMLInputElement.prototype, "checked"],
-               [Vm.HTMLSelectElement.prototype, "value"],
-               [Vm.HTMLTextAreaElement.prototype, "value"],
-               [Vm.HTMLSelectElement.prototype, "selectedIndex"],
-               [Vm.HTMLOptionElement.prototype, "selected"]
-             ];
-           return Dm && Dm.set && bm.push(...um.map((mm => an(mm[0], mm[1], {
-             set() {
- ... (4 more removed lines; see GitHub link above)
+           HU || EU(cU, this._currentPickResult)
+         }, this._onPointerMove = UU => {
+           if (this._updatePointerPosition(UU), this._latestPointerMoveEvents.set(UU.pointerId, {
+               event: UU,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > QU.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > QU.DragMovementThreshold), XU.isPointerLo … [truncated]
+           if (!cU.cameraToUseForPointers && !cU.activeCamera) return;
+           if (cU.skipPointerMovePicking) return void this._processPointerMove(new nU.b, UU);
+           this._ensurePointerMovePredicate();
+           const pU = cU._registeredActions > 0 || cU.constantlyUpdateMeshUnderPointer ? this._pickMove(UU) : null;
+           this._processPointerMove(pU, UU)
+         }, this._onPointerDown = UU => {
+           const pU = this._activePointerIds.indexOf(-1);
+ ... (20 more added lines; see GitHub link above)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7846-L8086` → after: `L29920-L29926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29920-L29926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29920-L29926) · [Before (L7846-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L7846-L8086)

```diff
-           }, !1, Vm)))), jn((() => {
-             bm.forEach((mm => mm()))
-           }))
-         }(mm),
-         Km = function(mm) {
-           let {
-             mediaInteractionCb: xm,
-             blockClass: Qm,
-             blockSelector: am,
-             mirror: Xm,
-             sampling: Om,
-             doc: nm
-           } = mm;
-           const gm = jn((mm => Qn(jn((Om => {
-               const nm = zn(Om);
-               if (!nm || Yn(nm, Qm, am, !0)) return;
- ... (225 more removed lines; see GitHub link above)
+             this._pointerCaptures[UU.pointerId] ? (0 === UU.buttons && (this._pointerCaptures[UU.pointerId] = !1), (cU.cameraToUseForPointers || cU.activeCamera) && (cU.pointerUpPredicate || (cU.pointerUpPredicate = UU => UU.jB && UU.isVisible && UU.isReady() && UU.isEnabled() && … [truncated]
+           })))
+         }, this._onKeyDown = UU => {
+           const pU = zU.d.KEYDOWN;
+           if (cU.onPreKeyboardObservable.hasObservers()) {
+             const aU = new zU.g(pU, UU);
+             if (cU.onPreKeyboardObservable.notifyObservers(aU, pU), aU.skipOnKeyboardObservable) return
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8088-L8156` → after: `L29928-L29980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29928-L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29928-L29980) · [Before (L8088-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8088-L8156)

```diff
-         }));
-         return Xm.push((() => {
-           am.FontFace = nm
-         })), Xm.push(gm), jn((() => {
-           Xm.forEach((mm => mm()))
-         }))
-       }(mm)));
-       const Vm = function(mm) {
-           const {
-             doc: xm,
-             mirror: Qm,
-             blockClass: am,
-             blockSelector: Xm,
-             selectionCb: Om
-           } = mm;
-           let nm = !0;
- ... (53 more removed lines; see GitHub link above)
+           if (cU.onKeyboardObservable.hasObservers()) {
+             const aU = new zU.j(pU, UU);
+             cU.onKeyboardObservable.notifyObservers(aU, pU)
+           }
+           cU.actionManager && cU.actionManager.processTrigger(14, MU.CreateNewFromScene(cU, UU))
+         }, this._onKeyUp = UU => {
+           const pU = zU.d.KEYUP;
+           if (cU.onPreKeyboardObservable.hasObservers()) {
+             const aU = new zU.g(pU, UU);
+             if (cU.onPreKeyboardObservable.notifyObservers(aU, pU), aU.skipOnKeyboardObservable) return
+           }
+           if (cU.onKeyboardObservable.hasObservers()) {
+             const aU = new zU.j(pU, UU);
+             cU.onKeyboardObservable.notifyObservers(aU, pU)
+           }
+           cU.actionManager && cU.actionManager.processTrigger(15, MU.CreateNewFromScene(cU, UU))
+ ... (37 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8158-L8160` → after: `L29982-L29990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29982-L29990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29982-L29990) · [Before (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8158-L8160)

```diff
- 
-     function Og(mm) {
-       return "undefined" !== typeof window[mm]
+     QU.DragMovementThreshold = 10, QU.LongPressDelay = 500, QU.DoubleClickDelay = 300, QU.ExclusiveDoubleClickMode = !1;
+     var tU = aU(44428),
+       JU = aU(44517),
+       yU = aU(44654);
+     class kU {
+       static get UniqueId() {
+         const UU = this._UniqueIdCounter;
+         return this._UniqueIdCounter++, UU
+       }
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8162-L8164` → after: `L29992-L29999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29992-L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29992-L29999) · [Before (L8162-L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8162-L8164)

```diff
- 
-     function ng(mm) {
-       return Boolean("undefined" !== typeof window[mm] && window[mm].prototype && "insertRule" in window[mm].prototype && "deleteRule" in window[mm].prototype)
+     kU._UniqueIdCounter = 1;
+     var oU = aU(44523),
+       gU = aU(44665),
+       mU = aU(44468);
+     class wU {
+       constructor() {
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
+       }
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8167-L8168` → after: `L30010-L30242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30010-L30242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30010-L30242) · [Before (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8167-L8168)

```diff
-       constructor(mm) {
-         Om(this, "iframeIdToRemoteIdMap", new WeakMap), Om(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = mm
+       static DefaultMaterialFactory(UU) {
+         throw (0, fU.g)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, fU.g)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+         return this._clearColor
+       }
+       set clearColor(UU) {
+         UU !== this._clearColor && (this._clearColor = UU, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       }
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
+       }
+       get performancePriority() {
+ ... (217 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8170-L8174` → after: `L30244-L30245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30244-L30245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30244-L30245) · [Before (L8170-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8170-L8174)

```diff
-       getId(mm, xm, Qm, am) {
-         const Xm = Qm || this.getIdToRemoteIdMap(mm),
-           Om = am || this.getRemoteIdToIdMap(mm);
-         let nm = Xm.get(xm);
-         return nm || (nm = this.generateIdFn(), Xm.set(xm, nm), Om.set(nm, xm)), nm
+       get activeCamera() {
+         return this._activeCamera
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8176-L8179` → after: `L30247-L30248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30247-L30248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30247-L30248) · [Before (L8176-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8176-L8179)

```diff
-       getIds(mm, xm) {
-         const Qm = this.getIdToRemoteIdMap(mm),
-           am = this.getRemoteIdToIdMap(mm);
-         return xm.map((xm => this.getId(mm, xm, Qm, am)))
+       set activeCamera(UU) {
+         UU !== this._activeCamera && (this._activeCamera = UU, this.onActiveCameraChanged.notifyObservers(this))
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8181-L8185` → after: `L30250-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30250-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30250-L30251) · [Before (L8181-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8181-L8185)

```diff
-       getRemoteId(mm, xm, Qm) {
-         const am = Qm || this.getRemoteIdToIdMap(mm);
-         if ("number" !== typeof xm) return xm;
-         const Xm = am.get(xm);
-         return Xm || -1
+       get _hasDefaultMaterial() {
+         return da.DefaultMaterialFactory !== da._OriginalDefaultMaterialFactory
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8187-L8189` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30253-L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30253-L30254) · [Before (L8187-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8187-L8189)

```diff
-       getRemoteIds(mm, xm) {
-         const Qm = this.getRemoteIdToIdMap(mm);
-         return xm.map((xm => this.getRemoteId(mm, xm, Qm)))
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = da.DefaultMaterialFactory(this)), this._defaultMaterial
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8191-L8193` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30256-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30256-L30257) · [Before (L8191-L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8191-L8193)

```diff
-       reset(mm) {
-         if (!mm) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
-         this.iframeIdToRemoteIdMap.delete(mm), this.iframeRemoteIdToIdMap.delete(mm)
+       set defaultMaterial(UU) {
+         this._defaultMaterial = UU
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8195-L8197` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30259-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30259-L30260) · [Before (L8195-L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8195-L8197)

```diff
-       getIdToRemoteIdMap(mm) {
-         let xm = this.iframeIdToRemoteIdMap.get(mm);
-         return xm || (xm = new Map, this.iframeIdToRemoteIdMap.set(mm, xm)), xm
+       set texturesEnabled(UU) {
+         this._texturesEnabled !== UU && (this._texturesEnabled = UU, this.markAllMaterialsAsDirty(1))
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8199-L8201` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30262-L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30262-L30263) · [Before (L8199-L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8199-L8201)

```diff
-       getRemoteIdToIdMap(mm) {
-         let xm = this.iframeRemoteIdToIdMap.get(mm);
-         return xm || (xm = new Map, this.iframeRemoteIdToIdMap.set(mm, xm)), xm
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8203-L8206` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30265-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30265-L30266) · [Before (L8203-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8203-L8206)

```diff
-     }
-     class Yg {
-       constructor(mm) {
-         Om(this, "iframes", new WeakMap), Om(this, "crossOriginIframeMap", new WeakMap), Om(this, "crossOriginIframeMirror", new gg(jm)), Om(this, "crossOriginIframeStyleMirror"), Om(this, "crossOriginIframeRootIdMap", new WeakMap), Om(this, "mirror"), Om(this, "mutationCb"), Om( … [truncated]
+       get frameGraph() {
+         return this._frameGraph
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8208-L8209` → after: `L30268-L30270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30268-L30270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30268-L30270) · [Before (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8208-L8209)

```diff
-       addIframe(mm) {
-         this.iframes.set(mm, !0), mm.contentWindow && this.crossOriginIframeMap.set(mm.contentWindow, mm)
+       set frameGraph(UU) {
+         if (this._frameGraph) return this._frameGraph = UU, void(UU || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = UU, UU && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8211-L8212` → after: `L30272-L30273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30272-L30273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30272-L30273) · [Before (L8211-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8211-L8212)

```diff
-       addLoadListener(mm) {
-         this.loadListener = mm
+       set skeletonsEnabled(UU) {
+         this._skeletonsEnabled !== UU && (this._skeletonsEnabled = UU, this.markAllMaterialsAsDirty(8))
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8214-L8235` → after: `L30275-L30276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30275-L30276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30275-L30276) · [Before (L8214-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8214-L8235)

```diff
-       attachIframe(mm, xm) {
-         var Qm, am;
-         this.mutationCb({
-           adds: [{
-             parentId: this.mirror.getId(mm),
-             nextId: null,
-             node: xm
-           }],
-           removes: [],
-           texts: [],
-           attributes: [],
-           isAttachIframe: !0
-         }), this.recordCrossOriginIframes && (null == (Qm = mm.contentWindow) || Qm.addEventListener("message", this.handleMessage.bind(this))), null == (am = this.loadListener) || am.call(this, mm), mm.contentDocument && mm.contentDocument.adoptedStyleSheets && mm.contentDocumen … [truncated]
-       }
-       handleMessage(mm) {
-         const xm = mm;
- ... (6 more removed lines; see GitHub link above)
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8237-L8311` → after: `L30278-L30279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30278-L30279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30278-L30279) · [Before (L8237-L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8237-L8311)

```diff
-       transformCrossOriginEvent(mm, xm) {
-         var Qm;
-         switch (xm.type) {
-           case dn.FullSnapshot: {
-             this.crossOriginIframeMirror.reset(mm), this.crossOriginIframeStyleMirror.reset(mm), this.replaceIdOnNode(xm.data.node, mm);
-             const Qm = xm.data.node.id;
-             return this.crossOriginIframeRootIdMap.set(mm, Qm), this.patchRootIdOnNode(xm.data.node, Qm), {
-               timestamp: xm.timestamp,
-               type: dn.IncrementalSnapshot,
-               data: {
-                 source: sn.Mutation,
-                 adds: [{
-                   parentId: this.mirror.getId(mm),
-                   nextId: null,
-                   node: xm.data.node
-                 }],
- ... (59 more removed lines; see GitHub link above)
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = da.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8313-L8315` → after: `L30281-L30282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30281-L30282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30281-L30282) · [Before (L8313-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8313-L8315)

```diff
-       replace(mm, xm, Qm, am) {
-         for (const Xm of am)(Array.isArray(xm[Xm]) || "number" === typeof xm[Xm]) && (Array.isArray(xm[Xm]) ? xm[Xm] = mm.getIds(Qm, xm[Xm]) : xm[Xm] = mm.getId(Qm, xm[Xm]));
-         return xm
+       get renderingManager() {
+         return this._renderingManager
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8317-L8318` → after: `L30284-L30285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30284-L30285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30284-L30285) · [Before (L8317-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8317-L8318)

```diff
-       replaceIds(mm, xm, Qm) {
-         return this.replace(this.crossOriginIframeMirror, mm, xm, Qm)
+       get frustumPlanes() {
+         return this._frustumPlanes
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8320-L8321` → after: `L30287-L30291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30287-L30291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30287-L30291) · [Before (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8320-L8321)

```diff
-       replaceStyleIds(mm, xm, Qm) {
-         return this.replace(this.crossOriginIframeStyleMirror, mm, xm, Qm)
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const UU of this._transientComponents) UU.register();
+           this._transientComponents.length = 0
+         }
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8323-L8326` → after: `L30293-L30296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30293-L30296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30293-L30296) · [Before (L8323-L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8323-L8326)

```diff
-       replaceIdOnNode(mm, xm) {
-         this.replaceIds(mm, xm, ["id", "rootId"]), "childNodes" in mm && mm.childNodes.forEach((mm => {
-           this.replaceIdOnNode(mm, xm)
-         }))
+       _addComponent(UU) {
+         this._components.push(UU), this._transientComponents.push(UU);
+         const pU = UU;
+         pU.addFromContainer && pU.serialize && this._serializableComponents.push(pU)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8328-L8331` → after: `L30298-L30301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30298-L30301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30298-L30301) · [Before (L8328-L8331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8328-L8331)

```diff
-       patchRootIdOnNode(mm, xm) {
-         mm.type === wn.Document || mm.rootId || (mm.rootId = xm), "childNodes" in mm && mm.childNodes.forEach((mm => {
-           this.patchRootIdOnNode(mm, xm)
-         }))
+       _getComponent(UU) {
+         for (const pU of this._components)
+           if (pU.name === UU) return pU;
+         return null
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8333-L8362` → after: `L30303-L30304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30303-L30304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30303-L30304) · [Before (L8333-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8333-L8362)

```diff
-     }
-     class vg {
-       constructor(mm) {
-         Om(this, "shadowDoms", new WeakSet), Om(this, "mutationCb"), Om(this, "scrollCb"), Om(this, "bypassOptions"), Om(this, "mirror"), Om(this, "restoreHandlers", []), this.mutationCb = mm.mutationCb, this.scrollCb = mm.scrollCb, this.bypassOptions = mm.bypassOptions, this.mir … [truncated]
-       }
-       init() {
-         this.reset(), this.patchAttachShadow(Element, document)
-       }
-       addShadowRoot(mm, xm) {
-         if (!Zm(mm)) return;
-         if (this.shadowDoms.has(mm)) return;
-         this.shadowDoms.add(mm);
-         const [Qm] = Ln({
-           ...this.bypassOptions,
-           doc: xm,
-           mutationCb: this.mutationCb,
- ... (14 more removed lines; see GitHub link above)
+       get uniqueId() {
+         return this._uniqueId
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8364-L8365` → after: `L30306-L30323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30306-L30323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30306-L30323) · [Before (L8364-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8364-L8365)

```diff
-       observeAttachShadow(mm) {
-         mm.contentWindow && mm.contentDocument && this.patchAttachShadow(mm.contentWindow.Element, mm.contentDocument)
+       constructor(UU, pU) {
+         this._inputManager = new QU(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new JU.h(.2, .2, .3, 1), this.onClearColorChangedObservable = new dU.d, … [truncated]
+           data: [],
+           length: 0
+         }, this._defaultSubMeshCandidates = {
+           data: [],
+           length: 0
+         }, this.onReadyTimeoutObservable = new dU.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         const aU = {
+           useGeometryUniqueIdsMap: !0,
+           useMaterialMeshMap: !0,
+           useClonedMeshMap: !0,
+           virtual: !1,
+           defaultCameraLayerMask: 268435455,
+           defaultRenderableLayerMask: 268435455,
+           ...pU
+ ... (2 more added lines; see GitHub link above)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8367-L8375` → after: `L30325-L30326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30325-L30326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30325-L30326) · [Before (L8367-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8367-L8375)

```diff
-       patchAttachShadow(mm, xm) {
-         const Qm = this;
-         this.restoreHandlers.push(CO(mm.prototype, "attachShadow", (function(mm) {
-           return function(am) {
-             const Xm = mm.call(this, am),
-               Om = RO.shadowRoot(this);
-             return Om && rn(this) && Qm.addShadowRoot(Om, xm), Xm
-           }
-         })))
+       getClassName() {
+         return "Scene"
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8377-L8382` → after: `L30328-L30329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30328-L30329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30328-L30329) · [Before (L8377-L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8377-L8382)

```diff
-       reset() {
-         this.restoreHandlers.forEach((mm => {
-           try {
-             mm()
-           } catch (xm) {}
-         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
+       _getDefaultMeshCandidates() {
+         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8384-L8404` → after: `L30331-L30332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30331-L30332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30331-L30332) · [Before (L8384-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8384-L8404)

```diff
-     }
-     for (var cg = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Kg = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), yg = 0; yg < 64; yg++) Kg[cg.charCodeAt(yg)] = yg;
-     const eg = new Map;
-     const Fg = (mm, xm, Qm) => {
-       if (!mm || !Dg(mm, xm) && "object" !== typeof mm) return;
-       const am = function(mm, xm) {
-         let Qm = eg.get(mm);
-         return Qm || (Qm = new Map, eg.set(mm, Qm)), Qm.has(xm) || Qm.set(xm, []), Qm.get(xm)
-       }(Qm, mm.constructor.name);
-       let Xm = am.indexOf(mm);
-       return -1 === Xm && (Xm = am.length, am.push(mm)), Xm
-     };
- 
-     function bg(mm, xm, Qm) {
-       if (mm instanceof Array) return mm.map((mm => bg(mm, xm, Qm)));
-       if (null === mm) return mm;
- ... (5 more removed lines; see GitHub link above)
+       _getDefaultSubMeshCandidates(UU) {
+         return this._defaultSubMeshCandidates.data = UU.TpU, this._defaultSubMeshCandidates.length = UU.TpU.length, this._defaultSubMeshCandidates
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8406-L8416` → after: `L30334-L30335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30334-L30335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30334-L30335) · [Before (L8406-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8406-L8416)

```diff
-       if (mm instanceof ArrayBuffer) {
-         return {
-           rr_type: mm.constructor.name,
-           base64: function(mm) {
-             var xm, Qm = new Uint8Array(mm),
-               am = Qm.length,
-               Xm = "";
-             for (xm = 0; xm < am; xm += 3) Xm += cg[Qm[xm] >> 2], Xm += cg[(3 & Qm[xm]) << 4 | Qm[xm + 1] >> 4], Xm += cg[(15 & Qm[xm + 1]) << 2 | Qm[xm + 2] >> 6], Xm += cg[63 & Qm[xm + 2]];
-             return am % 3 === 2 ? Xm = Xm.substring(0, Xm.length - 1) + "=" : am % 3 === 1 && (Xm = Xm.substring(0, Xm.length - 2) + "=="), Xm
-           }(mm)
-         }
+       setDefaultCandidateProviders() {
+         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = UU => this._getDefaultSubMeshCandidates(UU), this.getIntersectingSubMeshCandidates = (UU, pU) => this._getDefaultSubMeshCandidates(UU), this.getCollidingSubMeshCandida … [truncated]
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8418-L8422` → after: `L30337-L30338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30337-L30338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30337-L30338) · [Before (L8418-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8418-L8422)

```diff
-       if (mm instanceof DataView) {
-         return {
-           rr_type: mm.constructor.name,
-           args: [bg(mm.buffer, xm, Qm), mm.byteOffset, mm.byteLength]
-         }
+       get meshUnderPointer() {
+         return this._inputManager.meshUnderPointer
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8424-L8432` → after: `L30340-L30341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30340-L30341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30340-L30341) · [Before (L8424-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8424-L8432)

```diff
-       if (mm instanceof HTMLImageElement) {
-         const xm = mm.constructor.name,
-           {
-             src: Qm
-           } = mm;
-         return {
-           rr_type: xm,
-           src: Qm
-         }
+       get pointerX() {
+         return this._inputManager.pointerX
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8434-L8438` → after: `L30343-L30344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30343-L30344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30343-L30344) · [Before (L8434-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8434-L8438)

```diff
-       if (mm instanceof HTMLCanvasElement) {
-         return {
-           rr_type: "HTMLImageElement",
-           src: mm.toDataURL()
-         }
+       set pointerX(UU) {
+         this._inputManager.pointerX = UU
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8440-L8444` → after: `L30346-L30347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30346-L30347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30346-L30347) · [Before (L8440-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8440-L8444)

```diff
-       if (mm instanceof ImageData) {
-         return {
-           rr_type: mm.constructor.name,
-           args: [bg(mm.data, xm, Qm), mm.width, mm.height]
-         }
+       get pointerY() {
+         return this._inputManager.pointerY
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8446-L8450` → after: `L30349-L30350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30349-L30350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30349-L30350) · [Before (L8446-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8446-L8450)

```diff
-       if (Dg(mm, xm) || "object" === typeof mm) {
-         return {
-           rr_type: mm.constructor.name,
-           index: Fg(mm, xm, Qm)
-         }
+       set pointerY(UU) {
+         this._inputManager.pointerY = UU
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8452-L8483` → after: `L30352-L30353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30352-L30353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30352-L30353) · [Before (L8452-L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8452-L8483)

```diff
-       return mm
-     }
-     const Vg = (mm, xm, Qm) => mm.map((mm => bg(mm, xm, Qm))),
-       Dg = (mm, xm) => {
-         const Qm = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((mm => "function" ===  … [truncated]
-         return Boolean(Qm.find((Qm => mm instanceof xm[Qm])))
-       };
- 
-     function ug(mm, xm, Qm, am) {
-       const Xm = [];
-       try {
-         const Om = CO(mm.HTMLCanvasElement.prototype, "getContext", (function(mm) {
-           return function(Xm) {
-             for (var Om = arguments.length, nm = new Array(Om > 1 ? Om - 1 : 0), gm = 1; gm < Om; gm++) nm[gm - 1] = arguments[gm];
-             if (!Yn(this, xm, Qm, !0)) {
-               const mm = function(mm) {
- ... (16 more removed lines; see GitHub link above)
+       getCachedMaterial() {
+         return this._cachedMaterial
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8485-L8486` → after: `L30355-L30356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30355-L30356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30355-L30356) · [Before (L8485-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8485-L8486)

```diff
-       return () => {
-         Xm.forEach((mm => mm()))
+       getCachedEffect() {
+         return this._cachedEffect
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8488-L8548` → after: `L30358-L30359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30358-L30359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30358-L30359) · [Before (L8488-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8488-L8548)

```diff
-     }
- 
-     function Pg(mm, xm, Qm, am, Xm, Om) {
-       const nm = [],
-         gm = Object.getOwnPropertyNames(mm);
-       for (const Ym of gm)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Ym)) try {
-           if ("function" !== typeof mm[Ym]) continue;
-           const gm = CO(mm, Ym, (function(mm) {
-             return function() {
-               for (var nm = arguments.length, gm = new Array(nm), cm = 0; cm < nm; cm++) gm[cm] = arguments[cm];
-               const Km = mm.apply(this, gm);
-               if (Fg(Km, Om, this), "tagName" in this.canvas && !Yn(this.canvas, am, Xm, !0)) {
-                 const mm = Vg(gm, Om, this),
-                   am = {
-                     type: xm,
- ... (45 more removed lines; see GitHub link above)
+       getCachedVisibility() {
+         return this._cachedVisibility
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8550-L8569` → after: `L30361-L30363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30361-L30363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30361-L30363) · [Before (L8550-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8550-L8569)

```diff
-     }
-     class Zg {
-       constructor(mm) {
-         Om(this, "pendingCanvasMutations", new Map), Om(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), Om(this, "mirror"), Om(this, "mutationCb"), Om(this, "resetObservers"), Om(this, "frozen", !1), Om(this, "locked", !1), Om(this, "processMutation", ((mm, xm) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(mm) || this.pendingCanvasMutations.set(mm, []), this.pendingCanvasMutatio … [truncated]
-         }));
-         const {
-           sampling: xm = "all",
-           win: Qm,
-           blockClass: am,
-           blockSelector: Xm,
-           recordCanvas: nm,
-           dataURLOptions: gm
- ... (4 more removed lines; see GitHub link above)
+       isCachedMaterialInvalid(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         return this._cachedEffect !== pU || this._cachedMaterial !== UU || this._cachedVisibility !== aU
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8571-L8572` → after: `L30365-L30366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30365-L30366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30365-L30366) · [Before (L8571-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8571-L8572)

```diff
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
+       KV() {
+         return this._engine
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8574-L8575` → after: `L30368-L30369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30368-L30369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30368-L30369) · [Before (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8574-L8575)

```diff
-       freeze() {
-         this.frozen = !0
+       getTotalVertices() {
+         return this._totalVertices.current
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8577-L8578` → after: `L30371-L30372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30371-L30372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30371-L30372) · [Before (L8577-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8577-L8578)

```diff
-       unfreeze() {
-         this.frozen = !1
+       get totalVerticesPerfCounter() {
+         return this._totalVertices
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8580-L8581` → after: `L30374-L30375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30374-L30375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30374-L30375) · [Before (L8580-L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8580-L8581)

```diff
-       lock() {
-         this.locked = !0
+       getActiveIndices() {
+         return this._activeIndices.current
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8583-L8584` → after: `L30377-L30378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30377-L30378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30377-L30378) · [Before (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8583-L8584)

```diff
-       unlock() {
-         this.locked = !1
+       get totalActiveIndicesPerfCounter() {
+         return this._activeIndices
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8586-L8652` → after: `L30380-L30381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30380-L30381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30380-L30381) · [Before (L8586-L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8586-L8652)

```diff
-       initCanvasFPSObserver(mm, xm, Qm, am, Xm) {
-         const Om = ug(xm, Qm, am, !0),
-           nm = new Map,
-           gm = new Ag;
-         gm.onmessage = mm => {
-           const {
-             id: xm
-           } = mm.data;
-           if (nm.set(xm, !1), !("base64" in mm.data)) return;
-           const {
-             base64: Qm,
-             type: am,
-             width: Xm,
-             height: Om
-           } = mm.data;
-           this.mutationCb({
- ... (51 more removed lines; see GitHub link above)
+       getActiveParticles() {
+         return this._activeParticles.current
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8654-L8701` → after: `L30383-L30384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30383-L30384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30383-L30384) · [Before (L8654-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8654-L8701)

```diff
-       initCanvasMutationObserver(mm, xm, Qm) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const am = ug(mm, xm, Qm, !1),
-           Xm = function(mm, xm, Qm, am) {
-             const Xm = [],
-               Om = Object.getOwnPropertyNames(xm.CanvasRenderingContext2D.prototype);
-             for (const nm of Om) try {
-               if ("function" !== typeof xm.CanvasRenderingContext2D.prototype[nm]) continue;
-               const Om = CO(xm.CanvasRenderingContext2D.prototype, nm, (function(Xm) {
-                 return function() {
-                   for (var Om = arguments.length, gm = new Array(Om), Ym = 0; Ym < Om; Ym++) gm[Ym] = arguments[Ym];
-                   return Yn(this.canvas, Qm, am, !0) || setTimeout((() => {
-                     const Qm = Vg(gm, xm, this);
-                     mm(this.canvas, {
-                       type: hn["2D"],
-                       property: nm,
- ... (32 more removed lines; see GitHub link above)
+       get activeParticlesPerfCounter() {
+         return this._activeParticles
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8703-L8704` → after: `L30386-L30387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30386-L30387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30386-L30387) · [Before (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8703-L8704)

```diff
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
+       getActiveBones() {
+         return this._activeBones.current
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8706-L8736` → after: `L30389-L30390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30389-L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30389-L30390) · [Before (L8706-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8706-L8736)

```diff
-       startRAFTimestamping() {
-         const mm = xm => {
-           this.rafStamps.latestId = xm, requestAnimationFrame(mm)
-         };
-         requestAnimationFrame(mm)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((mm, xm) => {
-           const Qm = this.mirror.getId(xm);
-           this.flushPendingCanvasMutationFor(xm, Qm)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       flushPendingCanvasMutationFor(mm, xm) {
-         if (this.frozen || this.locked) return;
-         const Qm = this.pendingCanvasMutations.get(mm);
-         if (!Qm || -1 === xm) return;
- ... (15 more removed lines; see GitHub link above)
+       get activeBonesPerfCounter() {
+         return this._activeBones
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8738-L8752` → after: `L30392-L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30392-L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30392-L30393) · [Before (L8738-L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8738-L8752)

```diff
-     }
-     class kg {
-       constructor(mm) {
-         Om(this, "trackedLinkElements", new WeakSet), Om(this, "mutationCb"), Om(this, "adoptedStyleSheetCb"), Om(this, "styleMirror", new Zn), this.mutationCb = mm.mutationCb, this.adoptedStyleSheetCb = mm.adoptedStyleSheetCb
-       }
-       attachLinkElement(mm, xm) {
-         "_cssText" in xm.attributes && this.mutationCb({
-           adds: [],
-           removes: [],
-           texts: [],
-           attributes: [{
-             id: xm.id,
-             attributes: xm.attributes
-           }]
-         }), this.trackLinkElement(mm)
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8754-L8755` → after: `L30395-L30396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30395-L30396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30395-L30396) · [Before (L8754-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8754-L8755)

```diff
-       trackLinkElement(mm) {
-         this.trackedLinkElements.has(mm) || (this.trackedLinkElements.add(mm), this.trackStylesheetInLinkElement(mm))
+       getAnimationRatio() {
+         return void 0 !== this._animationRatio ? this._animationRatio : 1
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8757-L8774` → after: `L30398-L30399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30398-L30399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30398-L30399) · [Before (L8757-L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8757-L8774)

```diff
-       adoptStyleSheets(mm, xm) {
-         if (0 === mm.length) return;
-         const Qm = {
-             id: xm,
-             styleIds: []
-           },
-           am = [];
-         for (const Xm of mm) {
-           let mm;
-           this.styleMirror.has(Xm) ? mm = this.styleMirror.getId(Xm) : (mm = this.styleMirror.add(Xm), am.push({
-             styleId: mm,
-             rules: Array.from(Xm.rules || CSSRule, ((mm, xm) => ({
-               rule: om(mm, Xm.href),
-               index: xm
-             })))
-           })), Qm.styleIds.push(mm)
- ... (2 more removed lines; see GitHub link above)
+       getRenderId() {
+         return this._renderId
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8776-L8777` → after: `L30401-L30402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30401-L30402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30401-L30402) · [Before (L8776-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8776-L8777)

```diff
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
+       getFrameId() {
+         return this._frameId
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8779-L8783` → after: `L30404-L30405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30404-L30405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30404-L30405) · [Before (L8779-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8779-L8783)

```diff
-       trackStylesheetInLinkElement(mm) {}
-     }
-     class og {
-       constructor() {
-         Om(this, "nodeMap", new WeakMap), Om(this, "active", !1)
+       incrementRenderId() {
+         this._renderId++
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8785-L8787` → after: `L30407-L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30407-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30407-L30408) · [Before (L8785-L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8785-L8787)

```diff
-       inOtherBuffer(mm, xm) {
-         const Qm = this.nodeMap.get(mm);
-         return Qm && Array.from(Qm).some((mm => mm !== xm))
+       _createUbo() {
+         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8789-L8792` → after: `L30410-L30411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30410-L30411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30410-L30411) · [Before (L8789-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8789-L8792)

```diff
-       add(mm, xm) {
-         this.active || (this.active = !0, requestAnimationFrame((() => {
-           this.nodeMap = new WeakMap, this.active = !1
-         }))), this.nodeMap.set(mm, (this.nodeMap.get(mm) || new Set).add(xm))
+       simulatePointerMove(UU, pU) {
+         return this._inputManager.simulatePointerMove(UU, pU), this
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8794-L8800` → after: `L30413-L30414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30413-L30414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30413-L30414) · [Before (L8794-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8794-L8800)

```diff
-       destroy() {}
-     }
-     let Sg, Tg, rg, dg = !1;
-     try {
-       if (2 !== Array.from([1], (mm => 2 * mm))[0]) {
-         const mm = document.createElement("iframe");
-         document.body.appendChild(mm), Array.from = (null == (am = mm.contentWindow) ? void 0 : am.Array.from) || Array.from, document.body.removeChild(mm)
+       simulatePointerDown(UU, pU) {
+         return this._inputManager.simulatePointerDown(UU, pU), this
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8802-L8916` → after: `L30416-L30444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30416-L30444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30416-L30444) · [Before (L8802-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8802-L8916)

```diff
-     } catch (bY) {
-       console.debug("Unable to override Array.from", bY)
-     }
-     const sg = Tm();
- 
-     function Gg() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         emit: xm,
-         checkoutEveryNms: Qm,
-         checkoutEveryNth: am,
-         blockClass: Xm = "rr-block",
-         blockSelector: Om = null,
-         ignoreClass: nm = "rr-ignore",
-         ignoreSelector: gm = null,
-         maskTextClass: Ym = "rr-mask",
- ... (99 more removed lines; see GitHub link above)
+       simulatePointerUp(UU, pU, aU) {
+         return this._inputManager.simulatePointerUp(UU, pU, aU), this
+       }
+       isPointerCaptured() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._inputManager.isPointerCaptured(UU)
+       }
+       attachControl() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._inputManager.attachControl(UU, pU, aU)
+       }
+       detachControl() {
+         this._inputManager.detachControl()
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8918-L8923` → after: `L30446-L30448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30446-L30448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30446-L30448) · [Before (L8918-L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8918-L8923)

```diff
-         }),
-         im = mm => Sg({
-           type: dn.IncrementalSnapshot,
-           data: {
-             source: sn.CanvasMutation,
-             ...mm
+           const XU = EU.hasThinInstances || "InstancedMesh" === EU.getClassName() || "InstancedLinesMesh" === EU.getClassName() || aU.getCaps().instancedArrays && EU.instances.length > 0;
+           for (let UU = 0, pU = this._isReadyForMeshStage; UU < pU.length; UU++) {
+             pU[UU].action(EU, XU) || (cU = !1)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8925-L9222` → after: `L30450-L30461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30450-L30461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30450-L30461) · [Before (L8925-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L8925-L9222)

```diff
-         }),
-         Wm = new kg({
-           mutationCb: lm,
-           adoptedStyleSheetCb: mm => Sg({
-             type: dn.IncrementalSnapshot,
-             data: {
-               source: sn.AdoptedStyleSheet,
-               ...mm
-             }
-           })
-         }),
-         jm = new Yg({
-           mirror: sg,
-           mutationCb: lm,
-           stylesheetManager: Wm,
-           recordCrossOriginIframes: km,
- ... (282 more removed lines; see GitHub link above)
+           if (!pU) continue;
+           const dU = EU.material || this.defaultMaterial;
+           if (dU)
+             if (dU._storeEffectOnSubMeshes)
+               for (const UU of EU.TpU) {
+                 const pU = UU.NpU();
+                 pU && pU.hasRenderTargetTextures && null != pU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(pU) && (this._processedMaterials.push(pU), this._materialsRenderTargets.concatWithNoDuplicate(pU.getRenderTargetTextures()))
+               } else dU.hasRenderTargetTextures && null != dU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(dU) && (this._processedMaterials.push(dU), this._materialsRenderTargets.concatWithNoDuplicate(dU.getRenderTargetTextures()))
+         }
+         if (pU) {
+           for (UU = 0; UU < this._materialsRenderTargets.length; ++UU) {
+             this._materialsRenderTargets.data[UU].isReadyForRendering() || (cU = !1)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9224` → after: `L30463-L30498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30463-L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30463-L30498) · [Before (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9224)

```diff
-         }));
+           for (UU = 0; UU < this.customRenderTargets.length; ++UU) {
+             this.customRenderTargets[UU].isReadyForRendering() || (cU = !1)
+           }
+         }
+         for (UU = 0; UU < this.geometries.length; UU++) {
+           2 === this.geometries[UU].delayLoadState && (cU = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const XU of this.activeCameras) XU.isReady(!0) || (cU = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (cU = !1));
+         for (const XU of this.particleSystems) XU.isReady() || (cU = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const XU of this.proceduralTextures) XU.isReady() || (cU = !1);
+         if (this.layers)
+           for (const XU of this.layers) XU.isReady() || (cU = !1);
+         if (this.effectLayers)
+ ... (20 more added lines; see GitHub link above)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9226` → after: `L30500-L30502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30500-L30502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30500-L30502) · [Before (L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9226)

```diff
-           Tg(), mm.push(xm(document)), dg = !0
+           UU(), setTimeout((() => {
+             this.unregisterBeforeRender(pU)
+           }))
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9228-L9248` → after: `L30504-L30570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30504-L30570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30504-L30570) · [Before (L9228-L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9228-L9248)

```diff
-         return ["interactive", "complete"].includes(document.readyState) ? Qm() : (mm.push(HO("DOMContentLoaded", (() => {
-           Sg({
-             type: dn.DomContentLoaded,
-             data: {}
-           }), "DOMContentLoaded" === om && Qm()
-         }))), mm.push(HO("load", (() => {
-           Sg({
-             type: dn.Load,
-             data: {}
-           }), "load" === om && Qm()
-         }), window))), () => {
-           mm.forEach((mm => {
-             try {
-               mm()
-             } catch (xm) {
-               String(xm).toLowerCase().includes("cross-origin") || console.warn(xm)
- ... (5 more removed lines; see GitHub link above)
+         this.registerBeforeRender(pU)
+       }
+       executeOnceBeforeRender(UU, pU) {
+         void 0 !== pU ? setTimeout((() => {
+           this._executeOnceBeforeRender(UU)
+         }), pU) : this._executeOnceBeforeRender(UU)
+       }
+       addPendingData(UU) {
+         this._pendingData.push(UU)
+       }
+       removePendingData(UU) {
+         const pU = this.isLoading,
+           aU = this._pendingData.indexOf(UU); - 1 !== aU && this._pendingData.splice(aU, 1), pU && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+ ... (51 more added lines; see GitHub link above)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9250-L9268` → after: `L30572-L30573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30572-L30573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30572-L30573) · [Before (L9250-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9250-L9268)

```diff
-     }
- 
-     function fg() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in xm.documentElement.style && !0 !== mm.__forceSmoothScrollPolyfill__) return;
-       const Qm = mm.HTMLElement || mm.Element,
-         am = {
-           scroll: mm.scroll || mm.scrollTo,
-           scrollBy: mm.scrollBy,
-           elementScroll: Qm.prototype.scroll || gm,
-           scrollIntoView: Qm.prototype.scrollIntoView
-         },
-         Xm = mm.performance && mm.performance.now ? mm.performance.now.bind(mm.performance) : Date.now;
-       const Om = (nm = mm.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(nm) ? 1 : 0);
-       var nm;
- ... (3 more removed lines; see GitHub link above)
+       setTransformMatrix(UU, pU, aU, EU) {
+         this._multiviewSceneUboIsActive = !!(aU && EU && this._multiviewSceneUbo), this._viewUpdateFlag === UU.updateFlag && this._projectionUpdateFlag === pU.updateFlag || (this._viewUpdateFlag = UU.updateFlag, this._projectionUpdateFlag = pU.updateFlag, this._viewMatrix = UU, t … [truncated]
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9270-L9274` → after: `L30575-L30576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30575-L30576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30575-L30576) · [Before (L9270-L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9270-L9274)

```diff
- 
-       function Ym(mm) {
-         if (null === mm || "object" !== typeof mm || void 0 === mm.behavior || "auto" === mm.behavior || "instant" === mm.behavior) return !0;
-         if ("object" === typeof mm && "smooth" === mm.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + mm.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       getSceneUniformBuffer() {
+         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9276-L9278` → after: `L30578-L30581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30578-L30581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30578-L30581) · [Before (L9276-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9276-L9278)

```diff
- 
-       function cm(mm, xm) {
-         return "Y" === xm ? mm.clientHeight + Om < mm.scrollHeight : "X" === xm ? mm.clientWidth + Om < mm.scrollWidth : void 0
+       createSceneUniformBuffer(UU, pU) {
+         const aU = "boolean" === typeof pU ? pU : pU?.trackUBOsInFrame,
+           EU = new AU.d(this._engine, void 0, !1, UU ?? "ip", void 0, aU);
+         return EU.addUniform("viewProjection", 16), EU.addUniform("view", 16), EU.addUniform("projection", 16), EU.addUniform("vEyePosition", 4), EU.addUniform("inverseProjection", 16), EU
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9280-L9283` → after: `L30583-L30584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30583-L30584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30583-L30584) · [Before (L9280-L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9280-L9283)

```diff
- 
-       function Km(xm, Qm) {
-         const am = mm.getComputedStyle(xm, null)["overflow" + Qm];
-         return "auto" === am || "scroll" === am
+       setSceneUniformBuffer(UU) {
+         this._sceneUbo = UU, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9285-L9289` → after: `L30586-L30587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30586-L30587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30586-L30587) · [Before (L9285-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9285-L9289)

```diff
- 
-       function ym(mm) {
-         const xm = cm(mm, "Y") && Km(mm, "Y"),
-           Qm = cm(mm, "X") && Km(mm, "X");
-         return xm || Qm
+       get floatingOriginMode() {
+         return void 0 !== this._floatingOriginScene
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9291-L9295` → after: `L30589-L30590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30589-L30590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30589-L30590) · [Before (L9291-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9291-L9295)

```diff
- 
-       function em(xm) {
-         let Qm, am, Om, nm = (Xm() - xm.startTime) / 468;
-         var gm;
-         nm = nm > 1 ? 1 : nm, gm = nm, Qm = .5 * (1 - Math.cos(Math.PI * gm)), am = xm.startX + (xm.x - xm.startX) * Qm, Om = xm.startY + (xm.y - xm.startY) * Qm, xm.method.call(xm.scrollable, am, Om), am === xm.x && Om === xm.y || mm.requestAnimationFrame(em.bind(mm, xm))
+       get floatingOriginOffset() {
+         return this.floatingOriginMode ? this._eyePosition : DU.t.ZeroReadOnly
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9297-L9309` → after: `L30592-L30593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30592-L30593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30592-L30593) · [Before (L9297-L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9297-L9309)

```diff
- 
-       function Fm(Qm, Om, nm) {
-         let Ym, cm, Km, ym;
-         const Fm = Xm();
-         Qm === xm.body ? (Ym = mm, cm = mm.scrollX || mm.pageXOffset, Km = mm.scrollY || mm.pageYOffset, ym = am.scroll) : (Ym = Qm, cm = Qm.scrollLeft, Km = Qm.scrollTop, ym = gm), em({
-           scrollable: Ym,
-           method: ym,
-           startTime: Fm,
-           startX: cm,
-           startY: Km,
-           x: Om,
-           y: nm
-         })
+       getUniqueId() {
+         return kU.UniqueId
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9311-L9346` → after: `L30595-L30602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30595-L30602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30595-L30602) · [Before (L9311-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9311-L9346)

```diff
-       mm.scroll = mm.scrollTo = function() {
-         void 0 !== arguments[0] && (!0 !== Ym(arguments[0]) ? Fm.call(mm, xm.body, void 0 !== arguments[0].left ? ~~arguments[0].left : mm.scrollX || mm.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : mm.scrollY || mm.pageYOffset) : am.scroll.call(mm, void 0 !== a … [truncated]
-       }, mm.scrollBy = function() {
-         void 0 !== arguments[0] && (Ym(arguments[0]) ? am.scrollBy.call(mm, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Fm.ca … [truncated]
-       }, Qm.prototype.scroll = Qm.prototype.scrollTo = function() {
-         if (void 0 === arguments[0]) return;
-         if (!0 === Ym(arguments[0])) {
-           if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
-           return void am.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop … [truncated]
-         }
-         const mm = arguments[0].left,
-           xm = arguments[0].top;
-         Fm.call(this, this, "undefined" === typeof mm ? this.scrollLeft : ~~mm, "undefined" === typeof xm ? this.scrollTop : ~~xm)
-       }, Qm.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== Ym(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
- ... (20 more removed lines; see GitHub link above)
+       addMesh(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this._blockEntityCollection && (this.meshes.push(UU), UU._resyncLightSources(), UU.parent || UU._addToSceneRootNodes(), cU.c.SetImmediate((() => {
+             this.onNewMeshAddedObservable.notifyObservers(UU)
+           })), pU)) {
+           const pU = UU.getChildMeshes();
+           for (const UU of pU) this.addMesh(UU)
+         }
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9348-L9355` → after: `L30604-L30609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30604-L30609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30604-L30609) · [Before (L9348-L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9348-L9355)

```diff
-     }
-     Gg.addCustomEvent = (mm, xm) => {
-       if (!dg) throw new Error("please add custom event after start recording");
-       Sg({
-         type: dn.Custom,
-         data: {
-           tag: mm,
-           payload: xm
+       removeMesh(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const aU = this.meshes.indexOf(UU);
+         if (-1 !== aU && (this.meshes.splice(aU, 1), UU.parent || UU._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(UU), this.onMeshRemovedObservable.notifyObservers(UU), pU) {
+           const pU = UU.getChildMeshes();
+           for (const UU of pU) this.removeMesh(UU)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9357-L9368` → after: `L30611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30611) · [Before (L9357-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9357-L9368)

```diff
-       })
-     }, Gg.freezePage = () => {
-       qn.forEach((mm => mm.freeze()))
-     }, Gg.takeFullSnapshot = mm => {
-       if (!dg) throw new Error("please take full snapshot after start recording");
-       Tg(mm)
-     }, Gg.mirror = sg;
-     class hg {
-       constructor() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
-           xm = arguments.length > 1 ? arguments[1] : void 0;
-         Om(this, "timeOffset", 0), Om(this, "speed"), Om(this, "actions"), Om(this, "raf", null), Om(this, "lastTimestamp"), this.actions = mm, this.speed = xm.speed
+         return aU
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9370-L9375` → after: `L30613-L30623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30613-L30623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30613-L30623) · [Before (L9370-L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9370-L9375)

```diff
-       addAction(mm) {
-         const xm = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= mm.delay) this.actions.push(mm);
-         else {
-           const xm = this.findActionIndex(mm);
-           this.actions.splice(xm, 0, mm)
+       addTransformNode(UU) {
+         this._blockEntityCollection || UU.CpU() === this && -1 !== UU._indexInSceneTransformNodesArray || (UU._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(UU), UU.parent || UU._addToSceneRootNodes(), this.onNewTransformNodeAddedObservabl … [truncated]
+       }
+       removeTransformNode(UU) {
+         const pU = UU._indexInSceneTransformNodesArray;
+         if (-1 !== pU) {
+           if (pU !== this.transformNodes.length - 1) {
+             const UU = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[pU] = UU, UU._indexInSceneTransformNodesArray = pU
+           }
+           UU._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), UU.parent || UU._removeFromSceneRootNodes()
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9377` → after: `L30625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30625) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9377)

```diff
-         xm && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+         return this.onTransformNodeRemovedObservable.notifyObservers(UU), pU
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9379-L9380` → after: `L30627-L30629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30627-L30629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30627-L30629) · [Before (L9379-L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9379-L9380)

```diff
-       start() {
-         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       removeSkeleton(UU) {
+         const pU = this.skeletons.indexOf(UU);
+         return -1 !== pU && (this.skeletons.splice(pU, 1), this.onSkeletonRemovedObservable.notifyObservers(UU), this._executeActiveContainerCleanup(this._activeSkeletons)), pU
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9382-L9383` → after: `L30631-L30633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30631-L30633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30631-L30633) · [Before (L9382-L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9382-L9383)

```diff
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
+       removeMorphTargetManager(UU) {
+         const pU = this.morphTargetManagers.indexOf(UU);
+         return -1 !== pU && this.morphTargetManagers.splice(pU, 1), pU
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9385-L9390` → after: `L30635-L30639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30635-L30639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30635-L30639) · [Before (L9385-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9385-L9390)

```diff
-       rafCheck() {
-         const mm = performance.now();
-         for (this.timeOffset += (mm - this.lastTimestamp) * this.speed, this.lastTimestamp = mm; this.actions.length;) {
-           const mm = this.actions[0];
-           if (!(this.timeOffset >= mm.delay)) break;
-           this.actions.shift(), mm.doAction()
+       removeLight(UU) {
+         const pU = this.lights.indexOf(UU);
+         if (-1 !== pU) {
+           for (const pU of this.meshes) pU._removeLightSource(UU, !1);
+           this.lights.splice(pU, 1), this.sortLightsByPriority(), UU.parent || UU._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(UU)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9392` → after: `L30641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30641) · [Before (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9392)

```diff
-         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
+         return pU
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9394-L9395` → after: `L30643-L30648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30643-L30648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30643-L30648) · [Before (L9394-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9394-L9395)

```diff
-       clear() {
-         this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
+       removeCamera(UU) {
+         const pU = this.cameras.indexOf(UU);
+         if (-1 !== pU && (this.cameras.splice(pU, 1), UU.parent || UU._removeFromSceneRootNodes()), this.activeCameras) {
+           const pU = this.activeCameras.indexOf(UU); - 1 !== pU && this.activeCameras.splice(pU, 1)
+         }
+         return this.activeCamera === UU && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(UU), pU
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9397-L9398` → after: `L30650-L30652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30650-L30652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30650-L30652) · [Before (L9397-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9397-L9398)

```diff
-       setSpeed(mm) {
-         this.speed = mm
+       removeParticleSystem(UU) {
+         const pU = this.particleSystems.indexOf(UU);
+         return -1 !== pU && (this.particleSystems.splice(pU, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(UU), pU
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9400-L9401` → after: `L30654-L30656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30654-L30656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30654-L30656) · [Before (L9400-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       removeAnimation(UU) {
+         const pU = this.animations.indexOf(UU);
+         return -1 !== pU && this.animations.splice(pU, 1), pU
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9403-L9411` → after: `L30658-L30672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30658-L30672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30658-L30672) · [Before (L9403-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9403-L9411)

```diff
-       findActionIndex(mm) {
-         let xm = 0,
-           Qm = this.actions.length - 1;
-         for (; xm <= Qm;) {
-           const am = Math.floor((xm + Qm) / 2);
-           if (this.actions[am].delay < mm.delay) xm = am + 1;
-           else {
-             if (!(this.actions[am].delay > mm.delay)) return am + 1;
-             Qm = am - 1
+       stopAnimation(UU, pU, aU) {}
+       removeAnimationGroup(UU) {
+         const pU = this.animationGroups.indexOf(UU);
+         return -1 !== pU && this.animationGroups.splice(pU, 1), this.onAnimationGroupRemovedObservable.notifyObservers(UU), pU
+       }
+       removeMultiMaterial(UU) {
+         const pU = this.multiMaterials.indexOf(UU);
+         return -1 !== pU && this.multiMaterials.splice(pU, 1), this.onMultiMaterialRemovedObservable.notifyObservers(UU), pU
+       }
+       removeMaterial(UU) {
+         const pU = UU._indexInSceneMaterialArray;
+         if (-1 !== pU && pU < this.materials.length) {
+           if (pU !== this.materials.length - 1) {
+             const UU = this.materials[this.materials.length - 1];
+             this.materials[pU] = UU, UU._indexInSceneMaterialArray = pU
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9414` → after: `L30676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30676) · [Before (L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9414)

```diff
-         return xm
+         return this.onMaterialRemovedObservable.notifyObservers(UU), pU
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9416-L9422` → after: `L30678-L30680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30678-L30680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30678-L30680) · [Before (L9416-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9416-L9422)

```diff
-     }
- 
-     function Ug(mm, xm) {
-       if (mm.type === dn.IncrementalSnapshot && mm.data.source === sn.MouseMove && mm.data.positions && mm.data.positions.length) {
-         const Qm = mm.data.positions[0].timeOffset,
-           am = mm.timestamp + Qm;
-         return mm.delay = am - xm, am - xm
+       removeActionManager(UU) {
+         const pU = this.actionManagers.indexOf(UU);
+         return -1 !== pU && this.actionManagers.splice(pU, 1), pU
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9424-L9443` → after: `L30682-L30708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30682-L30708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30682-L30708) · [Before (L9424-L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9424-L9443)

```diff
-       return mm.delay = mm.timestamp - xm, mm.delay
-     }
- 
-     function Ng(mm, xm) {
-       var Qm = "function" == typeof Symbol && mm[Symbol.iterator];
-       if (!Qm) return mm;
-       var am, Xm, Om = Qm.call(mm),
-         nm = [];
-       try {
-         for (;
-           (void 0 === xm || xm-- > 0) && !(am = Om.next()).done;) nm.push(am.value)
-       } catch (gm) {
-         Xm = {
-           error: gm
-         }
-       } finally {
- ... (4 more removed lines; see GitHub link above)
+       removeTexture(UU) {
+         const pU = this.textures.indexOf(UU);
+         return -1 !== pU && this.textures.splice(pU, 1), this.onTextureRemovedObservable.notifyObservers(UU), pU
+       }
+       removeFrameGraph(UU) {
+         const pU = this.frameGraphs.indexOf(UU);
+         return -1 !== pU && this.frameGraphs.splice(pU, 1), this.onFrameGraphRemovedObservable.notifyObservers(UU), pU
+       }
+       removeObjectRenderer(UU) {
+         const pU = this.objectRenderers.indexOf(UU);
+         return -1 !== pU && this.objectRenderers.splice(pU, 1), this.onObjectRendererRemovedObservable.notifyObservers(UU), pU
+       }
+       removePostProcess(UU) {
+         const pU = this.postProcesses.indexOf(UU);
+         return -1 !== pU && this.postProcesses.splice(pU, 1), this.onPostProcessRemovedObservable.notifyObservers(UU), pU
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9446-L9461` → after: `L30711-L30712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30711-L30712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30711-L30712) · [Before (L9446-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9446-L9461)

```diff
-       return nm
-     }
-     var wg, Ig;
-     (Ig = wg || (wg = {}))[Ig.NotStarted = 0] = "NotStarted", Ig[Ig.Running = 1] = "Running", Ig[Ig.Stopped = 2] = "Stopped";
-     var Eg = {
-       type: "xstate.init"
-     };
- 
-     function Bg(mm) {
-       return void 0 === mm ? [] : [].concat(mm)
-     }
- 
-     function pg(mm) {
-       return {
-         type: "xstate.assign",
-         assignment: mm
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(gU.b.CompareLightsPriority)
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9463-L9476` → after: `L30714-L30717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30714-L30717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30714-L30717) · [Before (L9463-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9463-L9476)

```diff
-     }
- 
-     function lg(mm, xm) {
-       return "string" == typeof(mm = "string" == typeof mm && xm && xm[mm] ? xm[mm] : mm) ? {
-         type: mm
-       } : "function" == typeof mm ? {
-         type: mm.name,
-         exec: mm
-       } : mm
-     }
- 
-     function Mg(mm) {
-       return function(xm) {
-         return mm === xm
+       addCamera(UU) {
+         this._blockEntityCollection || (this.cameras.push(UU), cU.c.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(UU)
+         })), UU.parent || UU._addToSceneRootNodes())
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9478-L9492` → after: `L30719-L30722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30719-L30722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30719-L30722) · [Before (L9478-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9478-L9492)

```diff
-     }
- 
-     function ig(mm) {
-       return "string" == typeof mm ? {
-         type: mm
-       } : mm
-     }
- 
-     function Wg(mm, xm) {
-       return {
-         value: mm,
-         context: xm,
-         actions: [],
-         changed: !1,
-         matches: Mg(mm)
+       addSkeleton(UU) {
+         this._blockEntityCollection || (this.skeletons.push(UU), cU.c.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(UU)
+         })))
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9494-L9505` → after: `L30724-L30799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30724-L30799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30724-L30799) · [Before (L9494-L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9494-L9505)

```diff
-     }
- 
-     function jg(mm, xm, Qm) {
-       var am = xm,
-         Xm = !1;
-       return [mm.filter((function(mm) {
-         if ("xstate.assign" === mm.type) {
-           Xm = !0;
-           var xm = Object.assign({}, am);
-           return "function" == typeof mm.assignment ? xm = mm.assignment(am, Qm) : Object.keys(mm.assignment).forEach((function(Xm) {
-             xm[Xm] = "function" == typeof mm.assignment[Xm] ? mm.assignment[Xm](am, Qm) : mm.assignment[Xm]
-           })), am = xm, !1
+       addParticleSystem(UU) {
+         this._blockEntityCollection || (this.particleSystems.push(UU), cU.c.SetImmediate((() => {
+           this.onNewParticleSystemAddedObservable.notifyObservers(UU)
+         })))
+       }
+       addAnimation(UU) {
+         this._blockEntityCollection || this.animations.push(UU)
+       }
+       addAnimationGroup(UU) {
+         this._blockEntityCollection || (this.animationGroups.push(UU), cU.c.SetImmediate((() => {
+           this.onNewAnimationGroupAddedObservable.notifyObservers(UU)
+         })))
+       }
+       addMultiMaterial(UU) {
+         this._blockEntityCollection || (this.multiMaterials.push(UU), cU.c.SetImmediate((() => {
+           this.onNewMultiMaterialAddedObservable.notifyObservers(UU)
+ ... (60 more added lines; see GitHub link above)
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9507-L9719` → after: `L30801-L30804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30801-L30804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30801-L30804) · [Before (L9507-L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9507-L9719)

```diff
-         return !0
-       })), am, Xm]
-     }
- 
-     function qg(mm, xm) {
-       void 0 === xm && (xm = {});
-       var Qm = Ng(jg(Bg(mm.states[mm.initial].entry).map((function(mm) {
-           return lg(mm, xm.actions)
-         })), mm.context, Eg), 2),
-         am = Qm[0],
-         Xm = Qm[1],
-         Om = {
-           config: mm,
-           _options: xm,
-           initialState: {
-             value: mm.initial,
- ... (197 more removed lines; see GitHub link above)
+         if (UU)
+           for (let aU = 0; aU < this.multiMaterials.length; aU++) {
+             const UU = this.multiMaterials[aU];
+             if (pU(UU)) return UU
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9722-L9870` → after: `L30864-L30870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30864-L30870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30864-L30870) · [Before (L9722-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9722-L9870)

```diff
-       }, {
-         actions: {
-           castEvent: pg({
-             lastPlayedEvent: (mm, xm) => "CAST_EVENT" === xm.type ? xm.payload.event : mm.lastPlayedEvent
-           }),
-           recordTimeOffset: pg(((mm, xm) => {
-             let Qm = mm.timeOffset;
-             return "payload" in xm && "timeOffset" in xm.payload && (Qm = xm.payload.timeOffset), {
-               ...mm,
-               timeOffset: Qm,
-               baselineTime: mm.events[0].timestamp + Qm
-             }
-           })),
-           play(mm) {
-             var xm;
-             const {
- ... (133 more removed lines; see GitHub link above)
+         return null
+       }
+       getBoneByName(UU) {
+         for (let pU = 0; pU < this.skeletons.length; pU++) {
+           const aU = this.skeletons[pU];
+           for (let pU = 0; pU < aU.bones.length; pU++)
+             if (aU.bones[pU].name === UU) return aU.bones[pU]
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9872` → after: `L30872-L30882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30872-L30882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30872-L30882) · [Before (L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9872)

```diff
-         return am
+         return null
+       }
+       getLightByName(UU) {
+         for (let pU = 0; pU < this.lights.length; pU++)
+           if (this.lights[pU].name === UU) return this.lights[pU];
+         return null
+       }
+       getLightById(UU) {
+         for (let pU = 0; pU < this.lights.length; pU++)
+           if (this.lights[pU].id === UU) return this.lights[pU];
+         return null
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9874-L9906` → after: `L30884-L30887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30884-L30887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30884-L30887) · [Before (L9874-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9874-L9906)

```diff
-     }
-     const xY = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function QY(mm) {
-       let {
-         mutation: xm,
-         target: Qm,
-         type: am,
-         imageMap: Xm,
-         errorHandler: Om
-       } = mm;
-       try {
-         const mm = function(mm, xm) {
-           try {
-             return xm === hn.WebGL ? mm.getContext("webgl") || mm.getContext("experimental-webgl") : mm.getContext("webgl2")
-           } catch (Qm) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       getLightByUniqueId(UU) {
+         for (let pU = 0; pU < this.lights.length; pU++)
+           if (this.lights[pU].uniqueId === UU) return this.lights[pU];
+         return null
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9908-L9932` → after: `L30889-L30925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30889-L30925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30889-L30925) · [Before (L9908-L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9908-L9932)

```diff
-     }
-     async function aY(mm) {
-       let {
-         event: xm,
-         mutation: Qm,
-         target: am,
-         imageMap: Xm,
-         canvasEventMap: Om,
-         errorHandler: nm
-       } = mm;
-       try {
-         const mm = Om.get(xm) || Qm,
-           gm = "commands" in mm ? mm.commands : [mm];
-         if ([hn.WebGL, hn.WebGL2].includes(Qm.type)) {
-           for (let mm = 0; mm < gm.length; mm++) {
-             const xm = gm[mm];
- ... (9 more removed lines; see GitHub link above)
+       getParticleSystemById(UU) {
+         for (let pU = 0; pU < this.particleSystems.length; pU++)
+           if (this.particleSystems[pU].id === UU) return this.particleSystems[pU];
+         return null
+       }
+       getGeometryById(UU) {
+         for (let pU = 0; pU < this.geometries.length; pU++)
+           if (this.geometries[pU].id === UU) return this.geometries[pU];
+         return null
+       }
+       _getGeometryByUniqueId(UU) {
+         if (this._geometriesByUniqueId) {
+           const pU = this._geometriesByUniqueId[UU];
+           if (void 0 !== pU) return this.geometries[pU]
+         } else
+           for (let pU = 0; pU < this.geometries.length; pU++)
+ ... (21 more added lines; see GitHub link above)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9934-L9963` → after: `L30927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30927) · [Before (L9934-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9934-L9963)

```diff
-         await async function(mm) {
-           let {
-             event: xm,
-             mutations: Qm,
-             target: am,
-             imageMap: Xm,
-             errorHandler: Om
-           } = mm;
-           const nm = am.getContext("2d");
-           if (!nm) return void Om(Qm[0], new Error("Canvas context is null"));
-           const gm = Qm.map((async mm => Promise.all(mm.args.map(mY(Xm, nm)))));
-           (await Promise.all(gm)).forEach(((mm, am) => {
-             const gm = Qm[am];
-             try {
-               if (gm.setter) return void(nm[gm.property] = gm.args[0]);
-               const Qm = nm[gm.property];
- ... (14 more removed lines; see GitHub link above)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(UU), !0
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9965-L9969` → after: `L30929-L30939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30929-L30939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30929-L30939) · [Before (L9965-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9965-L9969)

```diff
-     }
-     class XY {
-       constructor(mm) {
-         Om(this, "mediaMap", new Map), Om(this, "warn"), Om(this, "service"), Om(this, "speedService"), Om(this, "emitter"), Om(this, "getCurrentTime"), Om(this, "metadataCallbackMap", new Map), this.warn = mm.warn, this.service = mm.service, this.speedService = mm.speedService,  … [truncated]
-           this.syncAllMediaElements()
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(UU) {
+         for (let pU = 0; pU < this.meshes.length; pU++)
+           if (this.meshes[pU].id === UU) return this.meshes[pU];
+         return null
+       }
+       getMeshesById(UU) {
+         return this.meshes.filter((function(pU) {
+           return pU.id === UU
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9972-L9977` → after: `L30942-L30954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30942-L30954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30942-L30954) · [Before (L9972-L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9972-L9977)

```diff
-       syncAllMediaElements() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((xm, Qm) => {
-           this.syncTargetWithState(Qm), mm.pause && Qm.pause()
+       getTransformNodeById(UU) {
+         for (let pU = 0; pU < this.transformNodes.length; pU++)
+           if (this.transformNodes[pU].id === UU) return this.transformNodes[pU];
+         return null
+       }
+       getTransformNodeByUniqueId(UU) {
+         for (let pU = 0; pU < this.transformNodes.length; pU++)
+           if (this.transformNodes[pU].uniqueId === UU) return this.transformNodes[pU];
+         return null
+       }
+       getTransformNodesById(UU) {
+         return this.transformNodes.filter((function(pU) {
+           return pU.id === UU
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9980-L9981` → after: `L30957-L30960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30957-L30960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30957-L30960) · [Before (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9980-L9981)

```diff
-       start() {
-         this.syncAllMediaElements()
+       getMeshByUniqueId(UU) {
+         for (let pU = 0; pU < this.meshes.length; pU++)
+           if (this.meshes[pU].uniqueId === UU) return this.meshes[pU];
+         return null
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9983-L9986` → after: `L30962-L30965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30962-L30965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30962-L30965) · [Before (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9983-L9986)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       getLastMeshById(UU) {
+         for (let pU = this.meshes.length - 1; pU >= 0; pU--)
+           if (this.meshes[pU].id === UU) return this.meshes[pU];
+         return null
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9988-L10016` → after: `L30967-L30970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30967-L30970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30967-L30970) · [Before (L9988-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L9988-L10016)

```diff
-       seekTo(mm) {
-         let {
-           time: xm,
-           target: Qm,
-           mediaState: am
-         } = mm;
-         if (am.isPlaying) {
-           const mm = (xm - am.lastInteractionTimeOffset) / 1e3 * am.playbackRate,
-             Xm = "duration" in Qm && Qm.duration;
-           if (Number.isNaN(Xm)) return void this.waitForMetadata(Qm);
-           let Om = am.currentTimeAtLastInteraction + mm;
-           Qm.loop && !1 !== Xm && (Om %= Xm), Qm.currentTime = Om
-         } else Qm.pause(), Qm.currentTime = am.currentTimeAtLastInteraction
-       }
-       waitForMetadata(mm) {
-         if (this.metadataCallbackMap.has(mm)) return;
- ... (13 more removed lines; see GitHub link above)
+       getLastTransformNodeById(UU) {
+         for (let pU = this.transformNodes.length - 1; pU >= 0; pU--)
+           if (this.transformNodes[pU].id === UU) return this.transformNodes[pU];
+         return null
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10018-L10040` → after: `L30972-L30985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30972-L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30972-L30985) · [Before (L10018-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10018-L10040)

```diff
-       getMediaStateFromMutation(mm) {
-         let {
-           target: xm,
-           timeOffset: Qm,
-           mutation: am
-         } = mm;
-         const Xm = this.mediaMap.get(xm),
-           {
-             type: Om,
-             playbackRate: nm,
-             currentTime: gm,
-             muted: Ym,
-             volume: cm,
-             loop: Km
-           } = am;
-         return {
- ... (7 more removed lines; see GitHub link above)
+       getLastEntryById(UU) {
+         let pU;
+         for (pU = this.meshes.length - 1; pU >= 0; pU--)
+           if (this.meshes[pU].id === UU) return this.meshes[pU];
+         for (pU = this.transformNodes.length - 1; pU >= 0; pU--)
+           if (this.transformNodes[pU].id === UU) return this.transformNodes[pU];
+         for (pU = this.cameras.length - 1; pU >= 0; pU--)
+           if (this.cameras[pU].id === UU) return this.cameras[pU];
+         for (pU = this.lights.length - 1; pU >= 0; pU--)
+           if (this.lights[pU].id === UU) return this.lights[pU];
+         for (pU = this.skeletons.length - 1; pU >= 0; pU--) {
+           const aU = this.skeletons[pU];
+           for (let pU = aU.bones.length - 1; pU >= 0; pU--)
+             if (aU.bones[pU].id === UU) return aU.bones[pU]
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10043-L10059` → after: `L30989-L31054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R30989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L30989-L31054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L30989-L31054) · [Before (L10043-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10043-L10059)

```diff
-       syncTargetWithState(mm) {
-         const xm = this.mediaMap.get(mm);
-         if (!xm) return;
-         const {
-           muted: Qm,
-           loop: am,
-           volume: Xm,
-           isPlaying: Om
-         } = xm, nm = this.service.state.matches("paused"), gm = xm.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: mm,
-             mediaState: xm
-           }), mm.volume !== Xm && (mm.volume = Xm), mm.muted = Qm, mm.loop = am, mm.playbackRate !== gm && (mm.playbackRate = gm), Om && !nm ? mm.play() : mm.pause()
-         } catch (Ym) {
- ... (1 more removed lines; see GitHub link above)
+       getNodeById(UU) {
+         const pU = this.getMeshById(UU);
+         if (pU) return pU;
+         const aU = this.getTransformNodeById(UU);
+         if (aU) return aU;
+         const EU = this.getLightById(UU);
+         if (EU) return EU;
+         const cU = this.getCameraById(UU);
+         if (cU) return cU;
+         const XU = this.getBoneById(UU);
+         return XU || null
+       }
+       getNodeByName(UU) {
+         const pU = this.getMeshByName(UU);
+         if (pU) return pU;
+         const aU = this.getTransformNodeByName(UU);
+ ... (50 more added lines; see GitHub link above)
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10062-L10100` → after: `L31058-L31066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31058-L31066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31058-L31066) · [Before (L10062-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10062-L10100)

```diff
-       addMediaElements(mm, xm, Qm) {
-         if (!["AUDIO", "VIDEO"].includes(mm.nodeName)) return;
-         const am = mm,
-           Xm = Qm.getMeta(am);
-         if (!Xm || !("attributes" in Xm)) return;
-         const Om = this.service.state.matches("paused"),
-           nm = Xm.attributes;
-         let gm = !1;
-         gm = nm.rr_mediaState ? "played" === nm.rr_mediaState : null !== am.getAttribute("autoplay"), gm && Om && am.pause();
-         let Ym = 1;
-         "number" === typeof nm.rr_mediaPlaybackRate && (Ym = nm.rr_mediaPlaybackRate);
-         let cm = !1;
-         cm = "boolean" === typeof nm.rr_mediaMuted ? nm.rr_mediaMuted : null !== am.getAttribute("muted");
-         let Km = !1;
-         Km = "boolean" === typeof nm.rr_mediaLoop ? nm.rr_mediaLoop : null !== am.getAttribute("loop");
-         let ym = 1;
- ... (23 more removed lines; see GitHub link above)
+       getMorphTargetByName(UU) {
+         for (let pU = 0; pU < this.morphTargetManagers.length; ++pU) {
+           const aU = this.morphTargetManagers[pU];
+           for (let pU = 0; pU < aU.numTargets; ++pU) {
+             const EU = aU.getTarget(pU);
+             if (EU.name === UU) return EU
+           }
+         }
+         return null
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10102-L10103` → after: `L31068-L31073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31068-L31073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31068-L31073) · [Before (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10102-L10103)

```diff
-       isSupportedMediaElement(mm) {
-         return ["AUDIO", "VIDEO"].includes(mm.nodeName)
+       getPostProcessByName(UU) {
+         for (let pU = 0; pU < this.postProcesses.length; ++pU) {
+           const aU = this.postProcesses[pU];
+           if (aU.name === UU) return aU
+         }
+         return null
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10105-L10106` → after: `L31075-L31076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31075-L31076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31075-L31076) · [Before (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10105-L10106)

```diff
-       reset() {
-         this.mediaMap.clear()
+       isActiveMesh(UU) {
+         return -1 !== this._activeMeshes.indexOf(UU)
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10108-L10143` → after: `L31078-L31096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31078-L31096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31078-L31096) · [Before (L10108-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10108-L10143)

```diff
-     }
- 
-     function OY(mm, xm) {
-       if ("DIALOG" !== mm.nodeName || mm instanceof xO) return;
-       const Qm = mm,
-         am = Qm.open,
-         Xm = am && Qm.matches("dialog:modal"),
-         Om = Qm.getAttribute("rr_open_mode"),
-         nm = "string" === typeof(null == xm ? void 0 : xm.attributes.open) || "string" === typeof Qm.getAttribute("open"),
-         gm = "modal" === Om;
-       am && !(Xm && "non-modal" === Om || !Xm && gm) || (Qm.isConnected ? (am && Qm.close(), nm && (gm ? Qm.showModal() : Qm.show())) : console.warn("dialog is not attached to the dom", Qm))
-     }
- 
-     function nY(mm, xm) {
-       if ("DIALOG" !== mm.nodeName || mm instanceof xO) return;
-       const Qm = mm;
- ... (20 more removed lines; see GitHub link above)
+       get uid() {
+         return this._uid || (this._uid = EU.g.RandomId()), this._uid
+       }
+       addExternalData(UU, pU) {
+         return this._externalData || (this._externalData = new sU), this._externalData.add(UU, pU)
+       }
+       getExternalData(UU) {
+         return this._externalData ? this._externalData.get(UU) : null
+       }
+       getOrAddExternalDataWithFactory(UU, pU) {
+         return this._externalData || (this._externalData = new sU), this._externalData.getOrAddWithFactory(UU, pU)
+       }
+       removeExternalData(UU) {
+         return this._externalData.remove(UU)
+       }
+       _evaluateSubMesh(UU, pU, aU, EU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10146-L10221` → after: `L31101-L31156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31101-L31156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31101-L31156) · [Before (L10146-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10146-L10221)

```diff
-       },
-       YY = "[replayer]",
-       vY = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function cY(mm) {
-       return mm.type == dn.IncrementalSnapshot && (mm.data.source == sn.TouchMove || mm.data.source == sn.MouseInteraction && mm.data.type == Gn.TouchStart)
-     }
-     class KY {
-       constructor(mm, xm) {
-         var Qm = this;
-         if (Om(this, "wrapper"), Om(this, "iframe"), Om(this, "UNSAFE_replayCanvas", !1), Om(this, "service"), Om(this, "speedService"), Om(this, "config"), Om(this, "usingVirtualDom", !1), Om(this, "virtualDom", new ZO), Om(this, "mouse"), Om(this, "mouseTail", null), Om(this, " … [truncated]
- ... (60 more removed lines; see GitHub link above)
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(UU) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== UU && (UU && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = UU)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let UU = 0; UU < this.activeCameras.length; UU++) {
+             const pU = this.activeCameras[UU];
+             pU && pU._activeMeshes && pU._activeMeshes.dispose()
+           }
+ ... (40 more added lines; see GitHub link above)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10223-L10240` → after: `L31158-L31217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31158-L31217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31158-L31217) · [Before (L10223-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10223-L10240)

```diff
-             return () => {
-               xm && xm();
-               for (const xm of Qm.config.plugins || []) xm.handler && xm.handler(mm, am, {
-                 replayer: Qm
-               });
-               Qm.service.send({
-                 type: "CAST_EVENT",
-                 payload: {
-                   event: mm
-                 }
-               });
-               const Xm = Qm.service.state.context.events.length - 1;
-               if (!Qm.config.liveMode && mm === Qm.service.state.context.events[Xm]) {
-                 const xm = () => {
-                   Xm < Qm.service.state.context.events.length - 1 || (Qm.backToNormal(), Qm.service.send("END"), Qm.emitter.emit(Nn.Finish))
-                 };
- ... (2 more removed lines; see GitHub link above)
+           })), this
+         }
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = XU, this._skipEvaluateActiveMeshesCompletely = UU, EU)
+               for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._freeze();
+             pU && pU()
+           } else aU && aU("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let UU = 0; UU < this.meshes.length; UU++) {
+           const pU = this.meshes[UU];
+           pU._internalAbstractMeshDataInfo && (pU._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+ ... (44 more added lines; see GitHub link above)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10242` → after: `L31219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31219) · [Before (L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10242)

```diff
-               Qm.emitter.emit(Nn.EventCast, mm)
+               pU._activate(this._renderId, !1) && (pU.isAnInstance ? pU._internalAbstractMeshDataInfo._actAsRegularMesh && (HU = pU) : HU._internalAbstractMeshDataInfo._onlyForInstances = !1, HU._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(pU, HU)), pU._postActi … [truncated]
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10244-L10291` → after: `L31221-L31299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31221-L31299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31221-L31299) · [Before (L10244-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10244-L10291)

```diff
-           })), !(null == xm ? void 0 : xm.liveMode) && mm.length < 2) throw new Error("Replayer need at least 2 events.");
-         const am = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
-           skipInactive: !1,
-           inactivePeriodThreshold: 1e4,
-           showWarning: !0,
-           showDebug: !1,
-           blockClass: "rr-block",
-           liveMode: !1,
-           insertStyleRules: [],
-           triggerFocus: !0,
-           UNSAFE_replayCanvas: !1,
-           pauseAnimation: !0,
- ... (32 more removed lines; see GitHub link above)
+           }
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let UU = 0; UU < this.particleSystems.length; UU++) {
+             const pU = this.particleSystems[UU];
+             if (!pU.isStarted() || !pU.emitter) continue;
+             const aU = pU.emitter;
+             aU.position && !aU.isEnabled() || (this._activeParticleSystems.push(pU), pU.animate(), this._renderingManager.dispatchParticles(pU))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(UU) {
+         this._skeletonsEnabled && UU.skeleton && (this._activeSkeletons.pushNoDuplicate(UU.skeleton) && (UU.skeleton.prepare(), this._activeBones.addCount(UU.skeleton.bones.length, !1)), UU.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(UU) && this.frameG … [truncated]
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10299-L10305` → after: `L31302-L31357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31302-L31357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31302-L31357) · [Before (L10299-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10299-L10305)

```diff
-             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
-               for (const mm in this.legacy_missingNodeRetryMap) try {
-                 const xm = this.legacy_missingNodeRetryMap[mm],
-                   am = tO(xm.node, this.mirror, this.virtualDom.mirror);
-                 uO(am, xm.node, Qm, this.virtualDom.mirror), xm.node = am
-               } catch (xm) {
-                 this.warn(xm)
+             pU && UU && (pU.renderList.data = UU, pU.renderList.length = UU.length), EU.g.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const pU = this.getBoundingBoxRenderer?.();
+             pU && !UU && (UU = pU.renderList.length > 0 ? pU.renderList.data.slice() : [], UU.length = pU.renderList.length);
+             for (let UU = 0, aU = this._cameraDrawRenderTargetStage; UU < aU.length; UU++) {
+               XU = aU[UU].action(this.activeCamera) || XU
+             }
+             pU && UU && (pU.renderList.data = UU, pU.renderList.length = UU.length)
+           }
+           this._intermediateRendering = !1
+         }
+         XU && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || UU._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let EU = 0, HU = this._beforeCameraDrawStage; EU < HU.length; EU++) {
+           HU[EU].action(this.activeCamera)
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10307-L10311` → after: `L31359-L31386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31359-L31386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31359-L31386) · [Before (L10307-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10307-L10311)

```diff
-             this.constructedStyleMutations.forEach((mm => {
-               this.applyStyleSheetMutation(mm)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((mm => {
-               this.applyAdoptedStyleSheet(mm)
-             })), this.adoptedStyleSheets = []
+             }
+         }
+       }
+       _advancePhysicsEngineStep(UU) {}
+       _animate(UU) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let UU = Math.max(da.MinDeltaTime, Math.min(this._engine.getDeltaTime(), da.MaxDeltaTime)) + this._timeAccumulator;
+           const pU = this._engine.getTimeStep(),
+             aU = 1e3 / pU / 1e3;
+           let EU = 0;
+           const cU = this._engine.getLockstepMaxSteps();
+           let XU = Math.floor(UU / pU);
+           for (XU = Math.min(XU, cU); UU > 0 && EU < XU;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = pU * aU, this._animate(pU), this.onAfterAnimationsObservable.notifyObservers(this), this.jpU && this._advancePhysicsEngineStep(pU), this.onAfterStep … [truncated]
+           this._timeAccumulator = UU < 0 ? 0 : UU
+         } else {
+ ... (12 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10313-L10315` → after: `L31388-L31415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31388-L31415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31388-L31415) · [Before (L10313-L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10313-L10315)

```diff
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [mm, xm] = this.lastMouseDownEvent;
-             mm.dispatchEvent(xm)
+       }
+       resetDrawCache(UU) {
+         if (this.meshes)
+           for (const pU of this.meshes) pU.resetDrawCache(UU)
+       }
+       _renderWithFrameGraph() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, UU)
+           for (const aU of this.cameras)
+             if (aU.update(), 0 !== aU.cameraRigMode)
+               for (let UU = 0; UU < aU._rigCameras.length; UU++) aU._rigCameras[UU].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(pU)
+         } finally {
+ ... (12 more added lines; see GitHub link above)
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10317-L10355` → after: `L31417-L31431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31417-L31431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31417-L31431) · [Before (L10317-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10317-L10355)

```diff
-           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
-         })), this.emitter.on(Nn.PlayBack, (() => {
-           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
-         }));
-         const Xm = new hg([], {
-           speed: this.config.speed
-         });
-         this.service = Cg({
-           events: mm.map((mm => xm && xm.unpackFn ? xm.unpackFn(mm) : mm)).sort(((mm, xm) => mm.timestamp - xm.timestamp)),
-           timer: Xm,
-           timeOffset: 0,
-           baselineTime: 0,
-           lastPlayedEvent: null
-         }, {
-           getCastFn: this.getCastFn,
-           applyEventsSynchronously: this.applyEventsSynchronously,
- ... (23 more removed lines; see GitHub link above)
+           EU.g.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let aU = 0, EU = this._beforeClearStage; aU < EU.length; aU++) {
+           EU[aU].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const pU = this.getActiveMeshCandidates(),
+             aU = pU.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let UU = 0; UU < aU; UU++) {
+                 const aU = pU.data[UU];
+                 aU._internalAbstractMeshDataInfo._wasActiveLastFrame && aU.computeWorldMatrix()
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10357-L10367` → after: `L31433-L31448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31433-L31448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31433-L31448) · [Before (L10357-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10357-L10367)

```diff
-             },
-             skipping: {
-               on: {
-                 BACK_TO_NORMAL: {
-                   target: "normal",
-                   actions: ["restoreSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
+             if (this.particlesEnabled) {
+               const UU = this._activeParticleSystems.length;
+               for (let pU = 0; pU < UU; pU++) this._activeParticleSystems.data[pU].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let EU = 0; EU < aU; EU++) {
+               const aU = pU.data[EU];
+               aU._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, aU.isBlocked || (this._totalVertices.addCount(aU.getTotalVertices(), !1), aU.isReady() && aU.isEnabled() && !aU.VA.hasAZeroComponent && (aU.computeWorldMatrix(UU), aU.actionManager && aU.actionManager.hasSpe … [truncated]
+             }
+             if (this.particlesEnabled)
+               for (let UU = 0; UU < this.particleSystems.length; UU++) {
+                 const pU = this.particleSystems[UU];
+                 if (!pU.isStarted() || !pU.emitter) continue;
+                 const aU = pU.emitter;
+                 aU.position && !aU.isEnabled() || (this._activeParticleSystems.push(pU), pU.animate())
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10371-L10380` → after: `L31502-L31566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31502-L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31502-L31566) · [Before (L10371-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10371-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (mm, xm) => {
-               "payload" in xm && mm.timer.setSpeed(xm.payload.speed)
-             },
-             recordSpeed: pg({
-               normalSpeed: mm => mm.timer.speed
-             }),
-             restoreSpeed: mm => {
-               mm.timer.setSpeed(mm.normalSpeed)
+           this._engine.currentRenderPassId = UU?.renderPassId ?? 0, this.activeCamera = UU, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let pU = 0, aU = this._beforeClearStage; pU < aU.length; pU++) {
+             aU[pU].action()
+           }
+           this._clearFrameBuffer(this.activeCamera);
+           for (let pU = 0, aU = this._gatherRenderTargetsStage; pU < aU.length; pU++) {
+             aU[pU].action(this._renderTargets)
+           }
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let pU = 0; pU < this.activeCameras.length; pU++) this._processSubCameras(this.activeCameras[pU], pU > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+ ... (49 more added lines; see GitHub link above)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10408-L10411` → after: `L31571-L31591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31571-L31591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31571-L31591) · [Before (L10408-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10408-L10411)

```diff
-         gm && setTimeout((() => {
-           var mm;
-           this.firstFullSnapshot || (this.firstFullSnapshot = gm, this.rebuildFullSnapshot(gm), null == (mm = this.iframe.contentWindow) || mm.scrollTo(gm.data.initialOffset))
-         }), 1), this.service.state.context.events.find(cY) && this.mouse.classList.add("touch-device")
+         EU = this._engine._virtualScenes.indexOf(this), EU > -1 && this._engine._virtualScenes.splice(EU, 1), this._engine.wipeCaches(!0), this.rpU.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
+       }
+       _disposeList(UU, pU) {
+         const aU = UU.slice(0);
+         pU = pU ?? (UU => UU.dispose());
+         for (const EU of aU) pU(EU);
+         UU.length = 0
+       }
+       get fpU() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let UU = 0; UU < this.meshes.length; UU++) {
+           const pU = this.meshes[UU].geometry;
+           pU && pU.clearCachedData()
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10413-L10414` → after: `L31593-L31611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31593-L31611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31593-L31611) · [Before (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10413-L10414)

```diff
-       get timer() {
-         return this.service.state.context.timer
+       getWorldExtends(UU) {
+         const pU = new DU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           aU = new DU.t(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         UU = UU || (() => !0);
+         const EU = this.meshes.filter(UU);
+         for (const cU of EU) {
+           if (cU.computeWorldMatrix(!0), !cU.TpU || 0 === cU.TpU.length || cU.infiniteDistance) continue;
+           const UU = cU.getBoundingInfo(),
+             EU = UU.boundingBox.minimumWorld,
+             XU = UU.boundingBox.maximumWorld;
+           DU.t.CheckExtends(EU, pU, aU), DU.t.CheckExtends(XU, pU, aU)
+         }
+         return pU.x === Number.MAX_VALUE ? {
+           min: DU.t.Zero(),
+           max: DU.t.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10416-L10417` → after: `L31613-L31614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31613-L31614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31613-L31614) · [Before (L10416-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10416-L10417)

```diff
-       on(mm, xm) {
-         return this.emitter.on(mm, xm), this
+       createPickingRay(UU, pU, aU, EU) {
+         throw (0, fU.g)("Ray")
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10419-L10420` → after: `L31616-L31617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31616-L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31616-L31617) · [Before (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10419-L10420)

```diff
-       off(mm, xm) {
-         return this.emitter.off(mm, xm), this
+       createPickingRayToRef(UU, pU, aU, EU, cU) {
+         throw (0, fU.g)("Ray")
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10422-L10430` → after: `L31619-L31620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31619-L31620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31619-L31620) · [Before (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10422-L10430)

```diff
-       setConfig(mm) {
-         Object.keys(mm).forEach((xm => {
-           mm[xm], this.config[xm] = mm[xm]
-         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof mm.speed && this.speedService.send({
-           type: "SET_SPEED",
-           payload: {
-             speed: mm.speed
-           }
-         }), "undefined" !== typeof mm.mouseTail && (!1 === mm.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
+       createPickingRayInCameraSpace(UU, pU, aU) {
+         throw (0, fU.g)("Ray")
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10432-L10439` → after: `L31622-L31623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31622-L31623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31622-L31623) · [Before (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10432-L10439)

```diff
-       getMetaData() {
-         const mm = this.service.state.context.events[0],
-           xm = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: mm.timestamp,
-           endTime: xm.timestamp,
-           totalTime: xm.timestamp - mm.timestamp
-         }
+       createPickingRayInCameraSpaceToRef(UU, pU, aU, EU) {
+         throw (0, fU.g)("Ray")
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10441-L10442` → after: `L31625-L31627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31625-L31627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31625-L31627) · [Before (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10441-L10442)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       mM(UU, pU, aU, EU, cU, XU) {
+         const dU = (0, fU.g)("Ray", !0);
+         return dU && pa.b.Warn(dU), new nU.b
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10444-L10449` → after: `L31629-L31631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31629-L31631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31629-L31631) · [Before (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10444-L10449)

```diff
-       getTimeOffset() {
-         const {
-           baselineTime: mm,
-           events: xm
-         } = this.service.state.context;
-         return mm - xm[0].timestamp
+       pickWithBoundingInfo(UU, pU, aU, EU, cU) {
+         const XU = (0, fU.g)("Ray", !0);
+         return XU && pa.b.Warn(XU), new nU.b
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10451-L10452` → after: `L31633-L31634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31633-L31634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31633-L31634) · [Before (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10451-L10452)

```diff
-       getMirror() {
-         return this.mirror
+       pickWithRay(UU, pU, aU, EU) {
+         throw (0, fU.g)("Ray")
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10454-L10464` → after: `L31636-L31637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31636-L31637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31636-L31637) · [Before (L10454-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10454-L10464)

```diff
-       play() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var xm, Qm;
-         this.service.state.matches("paused") || this.service.send({
-           type: "PAUSE"
-         }), this.service.send({
-           type: "PLAY",
-           payload: {
-             timeOffset: mm
-           }
-         }), null == (Qm = null == (xm = this.iframe.contentDocument) ? void 0 : xm.getElementsByTagName("html")[0]) || Qm.classList.remove("rrweb-paused"), this.emitter.emit(Nn.Start)
+       multiPick(UU, pU, aU, EU, cU) {
+         throw (0, fU.g)("Ray")
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10466-L10472` → after: `L31639-L31640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31639-L31640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31639-L31640) · [Before (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10466-L10472)

```diff
-       pause(mm) {
-         var xm, Qm;
-         void 0 === mm && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof mm && (this.play(mm), this.service.send({
-           type: "PAUSE"
-         })), null == (Qm = null == (xm = this.iframe.contentDocument) ? void 0 : xm.getElementsByTagName("html")[0]) || Qm.classList.add("rrweb-paused"), this.emitter.emit(Nn.Pause)
+       multiPickWithRay(UU, pU, aU) {
+         throw (0, fU.g)("Ray")
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10474-L10476` → after: `L31642-L31643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31642-L31643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31642-L31643) · [Before (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10474-L10476)

```diff
-       resume() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(mm), this.emitter.emit(Nn.Resume)
+       setPointerOverMesh(UU, pU, aU) {
+         this._inputManager.setPointerOverMesh(UU, pU, aU)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10478-L10479` → after: `L31645-L31646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31645-L31646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31645-L31646) · [Before (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10478-L10479)

```diff
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Nn.Destroy)
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10481-L10487` → after: `L31648-L31655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31648-L31655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31648-L31655) · [Before (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10481-L10487)

```diff
-       startLive(mm) {
-         this.service.send({
-           type: "TO_LIVE",
-           payload: {
-             baselineTime: mm
-           }
-         })
+       _rebuildGeometries() {
+         for (const UU of this.geometries) UU._rebuild();
+         for (const UU of this.meshes) UU._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const UU of this._components) UU.rebuild();
+         for (const UU of this.particleSystems) UU.rebuild();
+         if (this.spriteManagers)
+           for (const UU of this.spriteManagers) UU.rebuild()
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10489-L10496` → after: `L31657-L31659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31657-L31659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31657-L31659) · [Before (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10489-L10496)

```diff
-       addEvent(mm) {
-         const xm = this.config.unpackFn ? this.config.unpackFn(mm) : mm;
-         cY(xm) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: xm
-           }
-         })))
+       _rebuildTextures() {
+         for (const UU of this.textures) UU._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10498-L10499` → after: `L31661-L31668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31661-L31668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31661-L31668) · [Before (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10498-L10499)

```diff
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
+       _getByTags(UU, pU, aU) {
+         if (void 0 === pU) return UU;
+         const EU = [];
+         for (const cU in UU) {
+           const XU = UU[cU];
+           hU.d && hU.d.MatchesQuery(XU, pU) && (!aU || aU(XU)) && EU.push(XU)
+         }
+         return EU
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10501-L10502` → after: `L31670-L31671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31670-L31671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31670-L31671) · [Before (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10501-L10502)

```diff
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
+       getMeshesByTags(UU, pU) {
+         return this._getByTags(this.meshes, UU, pU)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10504-L10505` → after: `L31673-L31674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31673-L31674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31673-L31674) · [Before (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10504-L10505)

```diff
-       resetCache() {
-         this.cache = RQ()
+       getCamerasByTags(UU, pU) {
+         return this._getByTags(this.cameras, UU, pU)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10507-L10555` → after: `L31676-L31677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31676-L31677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31676-L31677) · [Before (L10507-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10507-L10555)

```diff
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var xm;
-           if (!mm.root.isConnected) throw new Error(HQ);
-           const Qm = mm.root.ownerDocument.createElement("iframe");
-           for (const [Xm, Om] of Object.entries(mm.iframeAttributes || {})) "sandbox" !== Xm && Qm.setAttribute(Xm, Om);
-           Qm.setAttribute("sandbox", "allow-same-origin"), mm.root.appendChild(Qm);
-           const am = Qm.contentDocument;
-           if (!am || !Qm.contentWindow) throw null == (xm = Qm.parentNode) || xm.removeChild(Qm), new Error(HQ);
-           return ma.add(am), Qm
-         }({
-           root: this.wrapper
-         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (fg(this.iframe.contentWindow, this.iframe.contentDocument), en(this.iframe.contentWindow))
-       }
-       rebuildFullSnapshot(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (33 more removed lines; see GitHub link above)
+       getLightsByTags(UU, pU) {
+         return this._getByTags(this.lights, UU, pU)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10557-L10575` → after: `L31679-L31680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31679-L31680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31679-L31680) · [Before (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10557-L10575)

```diff
-       insertStyleRules(mm, xm) {
-         var Qm;
-         const am = (Xm = this.config.blockClass, [`.${Xm} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var Xm;
-         if (this.config.pauseAnimation && am.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), am.length)
-           if (this.usingVirtualDom) {
-             const Qm = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(Qm, IO(Qm, this.virtualDom.unserializedId)), mm.insertBefore(Qm, xm), Qm.rules.push({
-               source: sn.StyleSheetRule,
-               adds: am.map(((mm, xm) => ({
-                 rule: mm,
-                 index: xm
-               })))
-             })
-           } else {
-             const Xm = document.createElement("style");
- ... (3 more removed lines; see GitHub link above)
+       getMaterialByTags(UU, pU) {
+         return this._getByTags(this.materials, UU, pU).concat(this._getByTags(this.multiMaterials, UU, pU))
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10577-L10619` → after: `L31682-L31683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31682-L31683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31682-L31683) · [Before (L10577-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10577-L10619)

```diff
-       attachDocumentToIframe(mm, xm) {
-         const Qm = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           am = [],
-           Xm = new Set,
-           Om = (mm, Om) => {
-             "DIALOG" === mm.nodeName && Xm.add(mm), this.collectIframeAndAttachDocument(am, mm);
-             const nm = Qm.getMeta(mm);
-             if ((null == nm ? void 0 : nm.type) === wn.Element && "HTML" === (null == nm ? void 0 : nm.tagName.toUpperCase())) {
-               const {
-                 documentElement: mm,
-                 head: Qm
-               } = xm.contentDocument;
-               this.insertStyleRules(mm, Qm)
-             }
-             if (!this.usingVirtualDom)
-               for (const xm of this.config.plugins || []) xm.onBuild && xm.onBuild(mm, {
- ... (27 more removed lines; see GitHub link above)
+       getTransformNodesByTags(UU, pU) {
+         return this._getByTags(this.transformNodes, UU, pU)
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10621-L10653` → after: `L31685-L31689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31685-L31689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31685-L31689) · [Before (L10621-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10621-L10653)

```diff
-       waitForStylesheetLoad() {
-         var mm;
-         const xm = null == (mm = this.iframe.contentDocument) ? void 0 : mm.head;
-         if (xm) {
-           const mm = new Set;
-           let Qm, am = this.service.state;
-           const Xm = () => {
-             am = this.service.state
-           };
-           this.emitter.on(Nn.Start, Xm), this.emitter.on(Nn.Pause, Xm);
-           const Om = () => {
-             this.emitter.off(Nn.Start, Xm), this.emitter.off(Nn.Pause, Xm)
-           };
-           xm.querySelectorAll('link[rel="stylesheet"]').forEach((xm => {
-             xm.sheet || (mm.add(xm), xm.addEventListener("load", (() => {
-               mm.delete(xm), 0 === mm.size && -1 !== Qm && (am.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Nn.LoadStylesheetEnd), Qm && clearTimeout(Qm), Om())
- ... (17 more removed lines; see GitHub link above)
+       setRenderingOrder(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(UU, pU, aU, EU)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10655-L10661` → after: `L31691-L31694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31691-L31694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31691-L31694) · [Before (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10655-L10661)

```diff
-       preloadImages(mm, xm) {
-         if ("drawImage" === mm.property && "string" === typeof mm.args[0] && !this.imageMap.has(xm)) {
-           const mm = document.createElement("canvas"),
-             xm = mm.getContext("2d"),
-             Qm = null == xm ? void 0 : xm.createImageData(mm.width, mm.height);
-           null == xm || xm.putImageData(Qm, 0, 0)
-         }
+       setRenderingAutoClearDepthStencil(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(UU, pU, aU, EU)
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10663-L10687` → after: `L31696-L31697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31696-L31697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31696-L31697) · [Before (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(mm, xm) {
-         if (!this.canvasEventMap.has(xm)) {
-           const Qm = {
-             isUnchanged: !0
-           };
-           if ("commands" in mm) {
-             const am = await Promise.all(mm.commands.map((async mm => {
-               const xm = await Promise.all(mm.args.map(mY(this.imageMap, null, Qm)));
-               return {
-                 ...mm,
-                 args: xm
-               }
-             })));
-             !1 === Qm.isUnchanged && this.canvasEventMap.set(xm, {
-               ...mm,
-               commands: am
- ... (9 more removed lines; see GitHub link above)
+       getAutoClearDepthStencilSetup(UU) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(UU)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10689-L10833` → after: `L31699-L31734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31699-L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31699-L31734) · [Before (L10689-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10689-L10833)

```diff
-       applyIncremental(mm, xm) {
-         var Qm, am, Xm;
-         const {
-           data: Om
-         } = mm;
-         switch (Om.source) {
-           case sn.Mutation:
-             try {
-               this.applyMutation(Om, xm)
-             } catch (nm) {
-               this.warn(`Exception in mutation ${nm.message||nm}`, Om)
-             }
-             break;
-           case sn.Drag:
-           case sn.TouchMove:
-           case sn.MouseMove:
- ... (129 more removed lines; see GitHub link above)
+       _forceBlockMaterialDirtyMechanism(UU) {
+         this._blockMaterialDirtyMechanism = UU
+       }
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
+       }
+       set blockMaterialDirtyMechanism(UU) {
+         this._blockMaterialDirtyMechanism !== UU && (this._blockMaterialDirtyMechanism = UU, UU || this.markAllMaterialsAsDirty(127))
+       }
+       markAllMaterialsAsDirty(UU, pU) {
+         if (!this._blockMaterialDirtyMechanism)
+           for (const aU of this.materials) pU && !pU(aU) || aU.markAsDirty(UU)
+       }
+       _loadFile(UU, pU, aU, EU, cU, XU, dU) {
+         const HU = (0, oU.h)(UU, pU, aU, EU ? this.offlineProvider : void 0, cU, XU, dU);
+         return this._activeRequests.push(HU), HU.onCompleteObservable.add((UU => {
+ ... (20 more added lines; see GitHub link above)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10835-L10849` → after: `L31736-L31739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31736-L31739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31736-L31739) · [Before (L10835-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10835-L10849)

```diff
-               const mm = new FontFace(Om.family, Om.buffer ? new Uint8Array(JSON.parse(Om.fontSource)) : Om.fontSource, Om.descriptors);
-               null == (Xm = this.iframe.contentDocument) || Xm.fonts.add(mm)
-             } catch (nm) {
-               this.warn(nm)
-             }
-             break;
-           case sn.Selection:
-             if (xm) {
-               this.lastSelectionData = Om;
-               break
-             }
-             this.applySelection(Om);
-             break;
-           case sn.AdoptedStyleSheet:
-             this.usingVirtualDom ? this.adoptedStyleSheets.push(Om) : this.applyAdoptedStyleSheet(Om)
+               await XU
+             } catch {}
+             this._delayedFileRequests?.delete(EU)
+           })(), this._delayedFileRequests.set(EU, cU)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10852-L11020` → after: `L31743-L31747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31743-L31747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31743-L31747) · [Before (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L10852-L11020)

```diff
-       applyMutation(mm, xm) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && xm && (this.usingVirtualDom = !0, NO(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const Ym in this.legacy_missingNodeRetryMap) try {
-             const mm = this.legacy_missingNodeRetryMap[Ym],
-               xm = UO(mm.node, this.virtualDom, this.mirror);
-             xm && (mm.node = xm)
-           } catch (gm) {
-             this.warn(gm)
-           }
-         const Qm = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         mm.removes = mm.removes.filter((xm => !!Qm.getNode(xm.id) || (this.warnNodeNotFound(mm, xm.id), !1))), mm.removes.forEach((xm => {
-           var am;
-           const Xm = Qm.getNode(xm.id);
-           if (!Xm) return;
-           let Om = Qm.getNode(xm.parentId);
-           if (!Om) return this.warnNodeNotFound(mm, xm.parentId);
- ... (153 more removed lines; see GitHub link above)
+       _requestFile(UU, pU, aU, EU, cU, XU, dU) {
+         const HU = (0, oU.v)(UU, pU, aU, EU ? this.offlineProvider : void 0, cU, XU, dU);
+         return this._activeRequests.push(HU), HU.onCompleteObservable.add((UU => {
+           this._activeRequests.splice(this._activeRequests.indexOf(UU), 1)
+         })), HU
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11022-L11043` → after: `L31749-L31756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31749-L31756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31749-L31756) · [Before (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11022-L11043)

```diff
-       applyScroll(mm, xm) {
-         var Qm, am;
-         const Xm = this.mirror.getNode(mm.id);
-         if (!Xm) return this.debugNodeNotFound(mm, mm.id);
-         const Om = this.mirror.getMeta(Xm);
-         if (Xm === this.iframe.contentDocument) null == (Qm = this.iframe.contentWindow) || Qm.scrollTo({
-           top: mm.y,
-           left: mm.x,
-           behavior: xm ? "auto" : "smooth"
-         });
-         else if ((null == Om ? void 0 : Om.type) === wn.Document) null == (am = Xm.defaultView) || am.scrollTo({
-           top: mm.y,
-           left: mm.x,
-           behavior: xm ? "auto" : "smooth"
-         });
-         else try {
- ... (6 more removed lines; see GitHub link above)
+       async _requestFileAsync(UU, pU, aU, EU, cU) {
+         return await new Promise(((XU, dU) => {
+           this._requestFile(UU, (UU => {
+             XU(UU)
+           }), pU, aU, EU, (UU => {
+             dU(UU)
+           }), cU)
+         }))
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11045-L11050` → after: `L31758-L31762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31758-L31762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31758-L31762) · [Before (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11045-L11050)

```diff
-       applyInput(mm) {
-         const xm = this.mirror.getNode(mm.id);
-         if (!xm) return this.debugNodeNotFound(mm, mm.id);
-         try {
-           xm.checked = mm.isChecked, xm.value = mm.text
-         } catch (Qm) {}
+       _readFile(UU, pU, aU, EU, cU) {
+         const XU = (0, oU.o)(UU, pU, aU, EU, cU);
+         return this._activeRequests.push(XU), XU.onCompleteObservable.add((UU => {
+           this._activeRequests.splice(this._activeRequests.indexOf(UU), 1)
+         })), XU
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11052-L11076` → after: `L31764-L31769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31764-L31769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31764-L31769) · [Before (L11052-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11052-L11076)

```diff
-       applySelection(mm) {
-         try {
-           const xm = new Set,
-             Qm = mm.iy.map((mm => {
-               let {
-                 start: Qm,
-                 startOffset: am,
-                 end: Xm,
-                 endOffset: Om
-               } = mm;
-               const nm = this.mirror.getNode(Qm),
-                 gm = this.mirror.getNode(Xm);
-               if (!nm || !gm) return;
-               const Ym = new Range;
-               Ym.setStart(nm, am), Ym.setEnd(gm, Om);
-               const cm = nm.ownerDocument,
- ... (9 more removed lines; see GitHub link above)
+       async _readFileAsync(UU, pU, aU) {
+         return await new Promise(((EU, cU) => {
+           this._readFile(UU, (UU => {
+             EU(UU)
+           }), pU, aU, (UU => {
+             cU(UU)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11078` → after: `L31771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31771) · [Before (L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11078)

```diff
-         } catch (xm) {}
+         }))
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11080-L11122` → after: `L31773-L31774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31773-L31774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31773-L31774) · [Before (L11080-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11080-L11122)

```diff
-       applyStyleSheetMutation(mm) {
-         var xm;
-         let Qm = null;
-         mm.styleId ? Qm = this.styleMirror.getStyle(mm.styleId) : mm.id && (Qm = (null == (xm = this.mirror.getNode(mm.id)) ? void 0 : xm.sheet) || null), Qm && (mm.source === sn.StyleSheetRule ? this.applyStyleSheetRule(mm, Qm) : mm.source === sn.StyleDeclaration && this.applySt … [truncated]
-       }
-       applyStyleSheetRule(mm, xm) {
-         var Qm, am, Xm, Om;
-         if (null == (Qm = mm.adds) || Qm.forEach((mm => {
-             let {
-               rule: Qm,
-               index: am
-             } = mm;
-             try {
-               if (Array.isArray(am)) {
-                 const {
-                   positions: mm,
- ... (27 more removed lines; see GitHub link above)
+       getPerfCollector() {
+         throw (0, fU.g)("performanceViewerSceneExtension")
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11124-L11132` → after: `L31776-L31777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31776-L31777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31776-L31777) · [Before (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11124-L11132)

```diff
-       applyStyleDeclaration(mm, xm) {
-         if (mm.set) {
-           const Qm = tn(xm.rules, mm.index);
-           (null == Qm ? void 0 : Qm.style) && Qm.style.setProperty(mm.set.property, mm.set.value, mm.set.priority)
-         }
-         if (mm.remove) {
-           const Qm = tn(xm.rules, mm.index);
-           (null == Qm ? void 0 : Qm.style) && Qm.style.removeProperty(mm.remove.property)
-         }
+       setActiveCameraByID(UU) {
+         return this.setActiveCameraById(UU)
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11134-L11154` → after: `L31779-L31780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31779-L31780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31779-L31780) · [Before (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11134-L11154)

```diff
-       applyAdoptedStyleSheet(mm) {
-         var xm;
-         const Qm = this.mirror.getNode(mm.id);
-         if (!Qm) return;
-         null == (xm = mm.styles) || xm.forEach((mm => {
-           var xm;
-           let am = null,
-             Xm = null;
-           if (Pn(Qm) ? Xm = (null == (xm = Qm.ownerDocument) ? void 0 : xm.defaultView) || null : "#document" === Qm.nodeName && (Xm = Qm.defaultView), Xm) try {
-             am = new Xm.CSSStyleSheet, this.styleMirror.add(am, mm.styleId), this.applyStyleSheetRule({
-               source: sn.StyleSheetRule,
-               adds: mm.rules
-             }, am)
-           } catch (Om) {}
-         }));
-         let am = 0;
- ... (5 more removed lines; see GitHub link above)
+       getMaterialByID(UU) {
+         return this.getMaterialById(UU)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11156-L11201` → after: `L31782-L31783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31782-L31783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31782-L31783) · [Before (L11156-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11156-L11201)

```diff
-       legacy_resolveMissingNode(mm, xm, Qm, am) {
-         const {
-           previousId: Xm,
-           nextId: Om
-         } = am, nm = Xm && mm[Xm], gm = Om && mm[Om];
-         if (nm) {
-           const {
-             node: am,
-             mutation: Xm
-           } = nm;
-           xm.insertBefore(am, Qm), delete mm[Xm.node.id], delete this.legacy_missingNodeRetryMap[Xm.node.id], (Xm.previousId || Xm.nextId) && this.legacy_resolveMissingNode(mm, xm, am, Xm)
-         }
-         if (gm) {
-           const {
-             node: am,
-             mutation: Xm
- ... (30 more removed lines; see GitHub link above)
+       getLastMaterialByID(UU) {
+         return this.getLastMaterialById(UU)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11203-L11209` → after: `L31785-L31786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31785-L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31785-L31786) · [Before (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11203-L11209)

```diff
-       hoverElements(mm) {
-         var xm;
-         null == (xm = this.lastHoveredRootNode || this.iframe.contentDocument) || xm.querySelectorAll(".\\:hover").forEach((mm => {
-           mm.classList.remove(":hover")
-         })), this.lastHoveredRootNode = mm.getRootNode();
-         let Qm = mm;
-         for (; Qm;) Qm.classList && Qm.classList.add(":hover"), Qm = Qm.parentElement
+       getTextureByUniqueID(UU) {
+         return this.getTextureByUniqueId(UU)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11211-L11212` → after: `L31788-L31789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31788-L31789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31788-L31789) · [Before (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11211-L11212)

```diff
-       isUserInteraction(mm) {
-         return mm.type === dn.IncrementalSnapshot && (mm.data.source > sn.Mutation && mm.data.source <= sn.Input)
+       getCameraByID(UU) {
+         return this.getCameraById(UU)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11214-L11219` → after: `L31791-L31792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31791-L31792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31791-L31792) · [Before (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11214-L11219)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(Nn.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       getCameraByUniqueID(UU) {
+         return this.getCameraByUniqueId(UU)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11221-L11222` → after: `L31794-L31795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31794-L31795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31794-L31795) · [Before (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11221-L11222)

```diff
-       warnNodeNotFound(mm, xm) {
-         this.warn(`Node with id '${xm}' not found. `, mm)
+       getBoneByID(UU) {
+         return this.getBoneById(UU)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11224-L11225` → after: `L31797-L31798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31797-L31798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31797-L31798) · [Before (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11224-L11225)

```diff
-       warnCanvasMutationFailed(mm, xm) {
-         this.warn("Has error on canvas update", xm, "canvas mutation:", mm)
+       getLightByID(UU) {
+         return this.getLightById(UU)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11227-L11228` → after: `L31800-L31801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31800-L31801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31800-L31801) · [Before (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11227-L11228)

```diff
-       debugNodeNotFound(mm, xm) {
-         this.debug(`Node with id '${xm}' not found. `, mm)
+       getLightByUniqueID(UU) {
+         return this.getLightByUniqueId(UU)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11230-L11234` → after: `L31803-L31804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31803-L31804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31803-L31804) · [Before (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11230-L11234)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-           this.config.logger.warn(YY, ...xm)
-         }
+       getParticleSystemByID(UU) {
+         return this.getParticleSystemById(UU)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11236-L11239` → after: `L31806-L31864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31806-L31864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31806-L31864) · [Before (L11236-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11236-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-           this.config.logger.log(YY, ...xm)
+       getGeometryByID(UU) {
+         return this.getGeometryById(UU)
+       }
+       getMeshByID(UU) {
+         return this.getMeshById(UU)
+       }
+       getMeshByUniqueID(UU) {
+         return this.getMeshByUniqueId(UU)
+       }
+       getLastMeshByID(UU) {
+         return this.getLastMeshById(UU)
+       }
+       getMeshesByID(UU) {
+         return this.getMeshesById(UU)
+       }
+       getTransformNodeByID(UU) {
+ ... (43 more added lines; see GitHub link above)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11243-L11249` → after: `L31930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R31930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L31930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L31930) · [Before (L11243-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L11243-L11249)

```diff
-     const {
-       addCustomEvent: yY
-     } = Gg, {
-       freezePage: eY
-     } = Gg, {
-       takeFullSnapshot: FY
-     } = Gg
+     "function" === typeof SuppressedError && SuppressedError
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/343.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/343.js#L4)

```diff
-   44308: (mm, xm, Qm) => {
+   44820: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/343.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/343.js#L6)

```diff
-       PRESET_SOURCES: () => am
+       default: () => FE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L9-L15` → after: `L100-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L100-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/343.js#L100-L678) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/343.js#L9-L15)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+       AltRight: "Right Alt",
+       MetaLeft: "Meta",
+       MetaRight: "Right Meta",
+       ArrowUp: "\u2191",
+ ... (563 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L17-L26` → after: `L680-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L680-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/343.js#L680-L2597) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/343.js#L17-L26)

```diff
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       vp = {
+         [JU.j.MouseUp]: "mouse",
+         [JU.j.TouchEnd]: "touch",
+         [JU.j.TouchCancel]: "touch"
+       };
+ 
+     function Ap(UU) {
+       var pU, aU;
+       const EU = UU.data;
+       if (UU.type !== JU.b.IncrementalSnapshot || (null === EU || void 0 === EU ? void 0 : EU.source) !== JU.f.MouseInteraction) return null;
+       const cU = Dp[null !== (pU = EU.type) && void 0 !== pU ? pU : -1],
+         XU = null !== cU && void 0 !== cU ? cU : vp[null !== (aU = EU.type) && void 0 !== aU ? aU : -1];
+       return void 0 === XU ? null : {
+         kind: 1 === EU.pointerType ? "touch" : XU,
+         change: void 0 === cU ? -1 : 1
+       }
+ ... (1902 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L28-L37` → after: `L2599-L2699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2599-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/343.js#L2599-L2699) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/343.js#L28-L37)

```diff
-       ultra: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       lE = {
+         mobile: "studio:replayTagMobile",
+         tablet: "studio:replayTagTablet",
+         chromebook: "studio:replayTagChromebook",
+         newPlayer: "studio:replayTagNewPlayer",
+         quickQuit: "studio:replayTagQuickQuit",
+         neverMoved: "studio:replayTagNeverMoved",
+         leftAfterDying: "studio:replayTagLeftAfterDying",
+         unboundKeys: "studio:replayTagUnboundKeys",
+         lowFps: "studio:replayTagLowFps",
+         error: "studio:replayTagError"
+       };
+ 
+     function RE(UU) {
+       let {
+         item: pU,
+ ... (85 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see f61kqq.344.00f18d86.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.344.41999726.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L10) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L24)

```diff
-   44322: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       FirebaseError: () => am.b,
-       SDK_VERSION: () => am.c,
-       _DEFAULT_ENTRY_NAME: () => am.f,
-       _addComponent: () => am.i,
-       _addOrOverwriteComponent: () => am.j,
-       _apps: () => am.k,
-       _clearComponents: () => am.m,
-       _components: () => am.q,
-       _getProvider: () => am.u,
-       _registerComponent: () => am.y,
-       _removeServiceInstance: () => am.z,
-       deleteApp: () => am.C,
-       getApp: () => am.F,
-       getApps: () => am.E,
- ... (4 more removed lines; see GitHub link above)
+   44824: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => MH,
+       f: () => KH,
+       j: () => VH,
+       k: () => Ch
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L26-L27` → after: `L12-L11358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L12-L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/344.js#L12-L11358) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/344.js#L26-L27)

```diff
-     var am = Qm(44329);
-     (0, am.O)("firebase", "9.23.0", "app")
+     var EU, cU = Object.defineProperty,
+       XU = (UU, pU, aU) => pU in UU ? cU(UU, pU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: aU
+       }) : UU[pU] = aU,
+       dU = (UU, pU, aU) => XU(UU, "symbol" !== typeof pU ? pU + "" : pU, aU),
+       HU = Object.defineProperty,
+       sU = (UU, pU, aU) => pU in UU ? HU(UU, pU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: aU
+       }) : UU[pU] = aU,
+       hU = (UU, pU, aU) => sU(UU, "symbol" !== typeof pU ? pU + "" : pU, aU),
+ ... (11331 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L30)

```diff
-   44343: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       A: () => em,
-       C: () => pm,
-       G: () => bm,
-       I: () => Dm,
-       L: () => Sm,
-       N: () => Pm,
-       P: () => tm,
-       S: () => Vm,
-       U: () => um,
-       W: () => sm,
-       Z: () => dm,
-       ab: () => Jm,
-       b: () => Fm,
-       d: () => km,
- ... (10 more removed lines; see GitHub link above)
+   44853: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       PRESET_SOURCES: () => EU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L651-L1231` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/345.js#L9-L37) · [Before (L651-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/345.js#L651-L1231)

```diff
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       cx = new Om.d("app", "Firebase", vx);
-     class Kx {
-       constructor(mm, xm, Qm) {
-         this._isDeleted = !1, this._options = Object.assign({}, mm), this._config = Object.assign({}, xm), this._name = xm.name, this._automaticDataCollectionEnabled = xm.automaticDataCollectionEnabled, this._container = Qm, this.container.Sxm(new am.h("app", (() => this), "PUBLI … [truncated]
- ... (565 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/346.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/346.js#L1)

```diff
- /*! For license information please see f61kqq.346.b7778c91.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.346.ef2a1dbc.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/346.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/346.js#L5)

```diff
-   44352: (mm, xm, Qm) => {
+   44862: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/346.js#L7-L24) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/346.js#L7-L18)

```diff
-       getAnalytics: () => qx,
-       getGoogleAnalyticsClientId: () => Rx,
-       initializeAnalytics: () => zx,
-       isSupported: () => Lx,
-       logEvent: () => aQ,
-       setAnalyticsCollectionEnabled: () => xQ,
-       setConsent: () => XQ,
-       setCurrentScreen: () => Cx,
-       setDefaultEventParameters: () => QQ,
-       setUserId: () => Hx,
-       setUserProperties: () => mQ,
-       settings: () => Wx
+       FirebaseError: () => EU.d,
+       SDK_VERSION: () => EU.f,
+       _DEFAULT_ENTRY_NAME: () => EU.j,
+       _addComponent: () => EU.n,
+       _addOrOverwriteComponent: () => EU.r,
+       _apps: () => EU.s,
+       _clearComponents: () => EU.w,
+       _components: () => EU.x,
+       _getProvider: () => EU.y,
+       _registerComponent: () => EU.A,
+       _removeServiceInstance: () => EU.E,
+       deleteApp: () => EU.F,
+       getApp: () => EU.J,
+       getApps: () => EU.H,
+       initializeApp: () => EU.M,
+       onLog: () => EU.N,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/346.js#L26-L27) · [Before (L20-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/346.js#L20-L1039)

```diff
-     var am = Qm(44329),
-       Xm = Qm(44345),
-       Om = Qm(44343),
-       nm = Qm(44337);
-     let gm, Ym;
-     const cm = new WeakMap,
-       Km = new WeakMap,
-       ym = new WeakMap,
-       em = new WeakMap,
-       Fm = new WeakMap;
-     let bm = {
-       get(mm, xm, Qm) {
-         if (mm instanceof IDBTransaction) {
-           if ("done" === xm) return Km.get(mm);
-           if ("objectStoreNames" === xm) return mm.objectStoreNames || ym.get(mm);
-           if ("store" === xm) return Qm.objectStoreNames[1] ? void 0 : Qm.objectStore(Qm.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var EU = aU(44868);
+     (0, EU.P)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L1)

```diff
- /*! For license information please see f61kqq.347.a651a8c9.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.347.6ffa8d8c.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L5-L98` → after: `L5-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L5-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L5-L119) · [Before (L5-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L5-L98)

```diff
-     44361: (mm, xm, Qm) => {
-         Qm.r(xm), Qm.d(xm, {
-           ActionCodeOperation: () => em,
-           ActionCodeURL: () => Rx,
-           AuthCredential: () => Ex,
-           AuthErrorCodes: () => um,
-           EmailAuthCredential: () => jx,
-           EmailAuthProvider: () => mQ,
-           FacebookAuthProvider: () => XQ,
-           FactorId: () => Ym,
-           GithubAuthProvider: () => nQ,
-           GoogleAuthProvider: () => OQ,
-           OAuthCredential: () => zx,
-           OAuthProvider: () => aQ,
-           OperationType: () => ym,
-           PhoneAuthCredential: () => Cx,
- ... (78 more removed lines; see GitHub link above)
+   44879: (UU, pU, aU) => {
+     aU.d(pU, {
+       A: () => MU,
+       E: () => VU,
+       F: () => yU,
+       J: () => CU,
+       N: () => TU,
+       O: () => xU,
+       S: () => WU,
+       U: () => qU,
+       V: () => rU,
+       X: () => fU,
+       _: () => YU,
+       bb: () => uU,
+       d: () => bU,
+       db: () => lU,
+ ... (99 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L101-L126` → after: `L122-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L122-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L122-L458) · [Before (L101-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L101-L126)

```diff
-         }
-         Object.create;
-         Object.create;
-         "function" === typeof SuppressedError && SuppressedError;
-         var nm = Qm(44345),
-           gm = Qm(44337);
-         const Ym = {
-             PHONE: "phone",
-             TOTP: "totp"
-           },
-           cm = {
-             FACEBOOK: "facebook.com",
-             GITHUB: "github.com",
-             GOOGLE: "google.com",
-             PASSWORD: "password",
-             PHONE: "phone",
- ... (10 more removed lines; see GitHub link above)
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let UU = 0; UU < this.ENCODED_VALS.length; UU++) this.byteToCharMap_[UU] = this.ENCODED_VALS.charAt(UU), this.charToByteMap_[this.byteToCharMap_[UU]] = UU, this.byteToCharMapWebSafe_[UU] = this.ENCODED_VALS_WEBSAFE.charAt(UU), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class dU extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const HU = function(UU) {
+         const pU = EU(UU);
+         return XU.encodeByteArray(pU, !0)
+ ... (321 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L128-L131` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L460-L461) · [Before (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L128-L131)

```diff
-           ym = {
-             LINK: "link",
-             REAUTHENTICATE: "reauthenticate",
-             SIGN_IN: "signIn"
+           cU = () => {
+             pU(bU(UU.result)), EU()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L133-L139` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L463-L464) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L133-L139)

```diff
-           em = {
-             EMAIL_SIGNIN: "EMAIL_SIGNIN",
-             PASSWORD_RESET: "PASSWORD_RESET",
-             RECOVER_EMAIL: "RECOVER_EMAIL",
-             REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
-             VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
-             VERIFY_EMAIL: "VERIFY_EMAIL"
+           XU = () => {
+             aU(UU.error), EU()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L141-L254` → after: `L466-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L466-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L466-L477) · [Before (L141-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L141-L254)

```diff
- 
-         function Fm() {
-           return {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }
-         }
-         const bm = function() {
-             return {
-               "admin-restricted-operation": "This operation is restricted to administrators only.",
-               "argument-error": "",
-               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
-               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
-               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
-               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
-               "cordova-not-ready": "Cordova framework is not ready.",
-               "cors-unsupported": "This browser is not supported.",
- ... (98 more removed lines; see GitHub link above)
+         UU.addEventListener("success", cU), UU.addEventListener("error", XU)
+       }));
+       return pU.then((pU => {
+         pU instanceof IDBCursor && sU.set(pU, UU)
+       })).catch((() => {})), AU.set(pU, UU), pU
+     }
+ 
+     function MU(UU) {
+       if (hU.has(UU)) return;
+       const pU = new Promise(((pU, aU) => {
+         const EU = () => {
+             UU.removeEventListener("complete", cU), UU.removeEventListener("error", XU), UU.removeEventListener("abort", XU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L256-L363` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L479-L480) · [Before (L256-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L256-L363)

```diff
-           Vm = Fm,
-           Dm = new am.d("auth", "Firebase", {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }),
-           um = {
-             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
-             ARGUMENT_ERROR: "auth/argument-error",
-             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
-             APP_NOT_INSTALLED: "auth/app-not-installed",
-             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
-             CODE_EXPIRED: "auth/code-expired",
-             CORDOVA_NOT_READY: "auth/cordova-not-ready",
-             CORS_UNSUPPORTED: "auth/cors-unsupported",
-             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
-             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
-             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
- ... (92 more removed lines; see GitHub link above)
+           cU = () => {
+             pU(), EU()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L365-L386` → after: `L482-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L482-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L482-L821) · [Before (L365-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L365-L386)

```diff
-           Pm = new nm.g("@firebase/auth");
- 
-         function tm(mm) {
-           if (Pm.logLevel <= nm.c.ERROR) {
-             for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
-             Pm.error(`Auth (${Xm.c}): ${mm}`, ...Qm)
-           }
-         }
- 
-         function Jm(mm) {
-           for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
-           throw om(mm, ...Qm)
-         }
- 
-         function Am(mm) {
-           for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
- ... (6 more removed lines; see GitHub link above)
+           XU = () => {
+             aU(UU.error || new DOMException("AbortError", "AbortError")), EU()
+           };
+         UU.addEventListener("complete", cU), UU.addEventListener("error", XU), UU.addEventListener("abort", XU)
+       }));
+       hU.set(UU, pU)
+     }
+     let KU = {
+       get(UU, pU, aU) {
+         if (UU instanceof IDBTransaction) {
+           if ("done" === pU) return hU.get(UU);
+           if ("objectStoreNames" === pU) return UU.objectStoreNames || DU.get(UU);
+           if ("store" === pU) return aU.objectStoreNames[1] ? void 0 : aU.objectStore(aU.objectStoreNames[0])
+         }
+         return bU(UU[pU])
+       },
+ ... (324 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L388-L389` → after: `L823-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L823-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L823-L930) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L388-L389)

```diff
-           return new am.d("auth", "Firebase", Xm).create(xm, {
-             appName: mm.name
+           IU.warn(UU.message)
+         }
+       }
+     }
+     async function Fp(UU, pU) {
+       try {
+         const aU = (await lp()).transaction(Wp, "readwrite"),
+           EU = aU.objectStore(Wp);
+         await EU.put(pU, Pp(UU)), await aU.done
+       } catch (aU) {
+         if (aU instanceof XU.g) IU.warn(aU.message);
+         else {
+           const UU = Ap.create("idb-set", {
+             originalErrorMessage: null === aU || void 0 === aU ? void 0 : aU.message
+           });
+           IU.warn(UU.message)
+ ... (92 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L392-L519` → after: `L933-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L933-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L933-L941) · [Before (L392-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L392-L519)

```diff
- 
-         function km(mm, xm, Qm) {
-           if (!(xm instanceof Qm)) throw Qm.name !== xm.constructor.name && Jm(mm, "argument-error"), Zm(mm, "argument-error", `Type of ${xm.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
-         }
- 
-         function om(mm) {
-           for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
-           if ("string" !== typeof mm) {
-             const xm = Qm[0],
-               am = [...Qm.slice(1)];
-             return am[0] && (am[0].appName = mm.name), mm._errorFactory.create(xm, ...am)
-           }
-           return Dm.create(mm, ...Qm)
-         }
- 
-         function Sm(mm, xm) {
- ... (112 more removed lines; see GitHub link above)
+       }
+       async add(UU) {
+         var pU;
+         if (await this._canUseIndexedDBPromise) {
+           const aU = await this.read();
+           return Fp(this.app, {
+             lastSentHeartbeatDate: null !== (pU = UU.lastSentHeartbeatDate) && void 0 !== pU ? pU : aU.lastSentHeartbeatDate,
+             heartbeats: [...aU.heartbeats, ...UU.heartbeats]
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L521-L526` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L943-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L943-L989) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L521-L526)

```diff
-         async function Em(mm, xm, Qm, Xm) {
-           return Bm(mm, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
-             let Om = {},
-               nm = {};
-             Xm && ("GET" === xm ? nm = Xm : Om = {
-               body: JSON.stringify(Xm)
+       }
+     }
+ 
+     function Bp(UU) {
+       return (0, XU.p)(JSON.stringify({
+         version: 2,
+         heartbeats: UU
+       })).length
+     }
+     var Yp;
+     Yp = "", Hp(new EU.e("platform-logger", (UU => new lU(UU)), "PRIVATE")), Hp(new EU.e("heartbeat", (UU => new Ip(UU)), "PRIVATE")), rp(FU, PU, Yp), rp(FU, PU, "esm2017"), rp("fire-js", "")
+   },
+   44877: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => sU,
+       e: () => cU
+ ... (31 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L528-L601` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L991) · [Before (L528-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L528-L601)

```diff
-             const gm = (0, am.Z)(Object.assign({
-                 key: mm.config.apiKey
-               }, nm)).slice(1),
-               Ym = await mm._getAdditionalHeaders();
-             return Ym["Content-Type"] = "application/json", mm.languageCode && (Ym["X-Firebase-Locale"] = mm.languageCode), Um.fetch()(lm(mm, mm.config.apiHost, Qm, gm), Object.assign({
-               method: xm,
-               headers: Ym,
-               referrerPolicy: "no-referrer"
-             }, Om))
-           }))
-         }
-         async function Bm(mm, xm, Qm) {
-           mm._canInitEmulator = !1;
-           const Xm = Object.assign(Object.assign({}, Nm), xm);
-           try {
-             const xm = new Mm(mm),
- ... (58 more removed lines; see GitHub link above)
+             aU && UU.resolve(aU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L604-L848` → after: `L994-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L994-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L994-L1006) · [Before (L604-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L604-L848)

```diff
- 
-         function jm(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return (0, am.C)(mm).getIdToken(xm)
-         }
-         async function qm(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Qm = (0, am.C)(mm),
-             Xm = await Qm.getIdToken(xm),
-             Om = Lm(Xm);
-           Sm(Om && Om.exp && Om.auth_time && Om.iat, Qm.auth, "internal-error");
-           const nm = "object" === typeof Om.firebase ? Om.firebase : void 0,
-             gm = null === nm || void 0 === nm ? void 0 : nm.sign_in_provider;
-           return {
-             claims: Om,
-             token: Xm,
- ... (229 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(pU).promise
+       }
+       getImmediate(UU) {
+         var pU;
+         const aU = this.normalizeInstanceIdentifier(null === UU || void 0 === UU ? void 0 : UU.identifier),
+           EU = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.optional) && void 0 !== pU && pU;
+         if (!this.isInitialized(aU) && !this.shouldAutoInitialize()) {
+           if (EU) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: aU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L850-L920` → after: `L1008-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1008-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1008-L1022) · [Before (L850-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L850-L920)

```diff
-         }
-         class Xx {
-           constructor(mm) {
-             var {
-               uid: xm,
-               auth: Qm,
-               stsTokenManager: am
-             } = mm, Xm = Om(mm, ["uid", "auth", "stsTokenManager"]);
-             this.providerId = "firebase", this.proactiveRefresh = new Rm(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = xm, this.auth = Qm, this.stsTokenManager = am, this.accessToken = am.accessToken, this.displayName = Xm.displayName || null, this.ema … [truncated]
-           }
-           async getIdToken(mm) {
-             const xm = await Cm(this, this.stsTokenManager.getToken(this.auth, mm));
-             return Sm(xm, this.auth, "internal-error"), this.accessToken !== xm && (this.accessToken = xm, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), xm
-           }
-           getIdTokenResult(mm) {
-             return qm(this, mm)
- ... (55 more removed lines; see GitHub link above)
+         } catch (cU) {
+           if (EU) return null;
+           throw cU
+         }
+       }
+       getComponent() {
+         return this.component
+       }
+       setComponent(UU) {
+         if (UU.name !== this.name) throw Error(`Mismatching Component ${UU.name} for Provider ${this.name}.`);
+         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
+         if (this.component = UU, this.shouldAutoInitialize()) {
+           if (HU(UU)) try {
+             this.getOrInitializeService({
+               instanceIdentifier: XU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L922-L1053` → after: `L1024-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1024-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1024-L1031) · [Before (L922-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L922-L1053)

```diff
-           }
-           get refreshToken() {
-             return this.stsTokenManager.refreshToken || ""
-           }
-           static _fromJSON(mm, xm) {
-             var Qm, am, Xm, Om, nm, gm, Ym, cm;
-             const Km = null !== (Qm = xm.displayName) && void 0 !== Qm ? Qm : void 0,
-               ym = null !== (am = xm.email) && void 0 !== am ? am : void 0,
-               em = null !== (Xm = xm.phoneNumber) && void 0 !== Xm ? Xm : void 0,
-               Fm = null !== (Om = xm.photoURL) && void 0 !== Om ? Om : void 0,
-               bm = null !== (nm = xm.tenantId) && void 0 !== nm ? nm : void 0,
-               Vm = null !== (gm = xm._redirectEventId) && void 0 !== gm ? gm : void 0,
-               Dm = null !== (Ym = xm.createdAt) && void 0 !== Ym ? Ym : void 0,
-               um = null !== (cm = xm.lastLoginAt) && void 0 !== cm ? cm : void 0,
-               {
-                 uid: Pm,
- ... (116 more removed lines; see GitHub link above)
+           } catch (pU) {}
+           for (const [UU, aU] of this.instancesDeferred.entries()) {
+             const EU = this.normalizeInstanceIdentifier(UU);
+             try {
+               const UU = this.getOrInitializeService({
+                 instanceIdentifier: EU
+               });
+               aU.resolve(UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1256-L1276` → after: `L1035-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1035-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1035-L1236) · [Before (L1256-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L1256-L1276)

```diff
-         class sx {
-           constructor(mm) {
-             this.auth = mm, this.queue = []
-           }
-           pushCallback(mm, xm) {
-             const Qm = xm => new Promise(((Qm, am) => {
-               try {
-                 Qm(mm(xm))
-               } catch (Xm) {
-                 am(Xm)
-               }
-             }));
-             Qm.onAbort = xm, this.queue.push(Qm);
-             const am = this.queue.length - 1;
-             return () => {
-               this.queue[am] = () => Promise.resolve()
- ... (5 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU;
+         this.instancesDeferred.delete(UU), this.instancesOptions.delete(UU), this.instances.delete(UU)
+       }
+       async delete() {
+         const UU = Array.from(this.instances.values());
+         await Promise.all([...UU.filter((UU => "INTERNAL" in UU)).map((UU => UU.INTERNAL.delete())), ...UU.filter((UU => "_delete" in UU)).map((UU => UU._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU;
+         return this.instances.has(UU)
+       }
+ ... (186 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1278` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1238) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L1278)

```diff
-               for (const Qm of this.queue) await Qm(mm), Qm.onAbort && xm.push(Qm.onAbort)
+               return JSON.stringify(UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1280-L1286` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1240) · [Before (L1280-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L1280-L1286)

```diff
-               xm.reverse();
-               for (const mm of xm) try {
-                 mm()
-               } catch (am) {}
-               throw this.auth._errorFactory.create("login-blocked", {
-                 originalMessage: null === Qm || void 0 === Qm ? void 0 : Qm.message
-               })
+               return null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1288` → after: `L1242-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1242-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1242-L1248) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L1288)

```diff
-           }
+           })).filter((UU => UU)).join(" ");
+           aU >= (null !== EU && void 0 !== EU ? EU : pU.logLevel) && UU({
+             level: cU[aU].toLowerCase(),
+             message: sU,
+             args: dU,
+             type: pU.name
+           })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1290-L4026` → after: `L1250-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1250-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/347.js#L1250-L1255) · [Before (L1290-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/347.js#L1290-L4026)

```diff
-         class Gx {
-           constructor(mm, xm, Qm, am) {
-             this.app = mm, this.heartbeatServiceProvider = xm, this.appCheckServiceProvider = Qm, this.config = am, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new hx(this), this.idTokenSubscription = new  … [truncated]
-               appVerificationDisabledForTesting: !1
-             }, this.frameworks = [], this.name = mm.name, this.clientVersion = am.sdkClientVersion
-           }
-           _initializeWithPersistence(mm, xm) {
-             return xm && (this._popupRedirectResolver = nx(xm)), this._initializationPromise = this.queue((async () => {
-               var Qm, am;
-               if (!this._deleted && (this.persistenceManager = await cx.create(this, mm), !this._deleted)) {
-                 if (null === (Qm = this._popupRedirectResolver) || void 0 === Qm ? void 0 : Qm._shouldInitProactively) try {
-                   await this._popupRedirectResolver._initialize(this)
-                 } catch (Xm) {}
-                 await this.initializeCurrentUser(xm), this.lastNotifiedUid = (null === (am = this.currentUser) || void 0 === am ? void 0 : am.uid) || null, this._deleted || (this._isInitialized = !0)
-               }
-             })), this._initializationPromise
- ... (2721 more removed lines; see GitHub link above)
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const UU in modules) Object.freeze(modules[UU]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/348.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/348.js#L4)

```diff
-   44370: (mm, xm, Qm) => {
+   44892: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L6-L9` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/348.js#L7-L18) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/348.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => ym,
-       hashEmailForVenatus: () => Km,
-       normaliseEmailForVenatus: () => cm,
-       startVenatusHashedEmailId: () => em
+       getAnalytics: () => Pa,
+       getGoogleAnalyticsClientId: () => za,
+       initializeAnalytics: () => Ia,
+       isSupported: () => Za,
+       logEvent: () => La,
+       setAnalyticsCollectionEnabled: () => Ya,
+       setConsent: () => Ga,
+       setCurrentScreen: () => xa,
+       setDefaultEventParameters: () => Na,
+       setUserId: () => Ba,
+       setUserProperties: () => ua,
+       settings: () => la
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L11-L21` → after: `L20-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/348.js#L20-L200) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/348.js#L11-L21)

```diff
-     var am = Qm(1059),
-       Xm = Qm(1165),
-       Om = Qm(1733),
-       nm = Qm(6875),
-       gm = Qm(23),
-       Ym = Qm(1397);
- 
-     function cm(mm) {
-       const xm = mm.trim().toLowerCase(),
-         Qm = xm.lastIndexOf("@");
-       return "gmail.com" !== xm.slice(Qm + 1) ? xm : `${xm.slice(0,Qm).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     var EU = aU(44868),
+       cU = aU(44887),
+       XU = aU(44879),
+       dU = aU(44877);
+     let HU, sU;
+     const hU = new WeakMap,
+       DU = new WeakMap,
+       vU = new WeakMap,
+       AU = new WeakMap,
+       nU = new WeakMap;
+ 
+     function MU(UU) {
+       const pU = new Promise(((pU, aU) => {
+         const EU = () => {
+             UU.removeEventListener("success", cU), UU.removeEventListener("error", XU)
+           },
+ ... (165 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L24-L25` → after: `L203-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L203-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/348.js#L203-L854) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/348.js#L24-L25)

```diff
-       const xm = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(cm(mm)));
-       return (0, nm.e)(new Uint8Array(xm))
+       const pU = await UU();
+       return pU.status >= 500 && pU.status < 600 ? UU() : pU
+     }
+ 
+     function SU(UU) {
+       return `${IU} ${UU}`
+     }
+     async function iU(UU, pU) {
+       let {
+         appConfig: aU,
+         heartbeatServiceProvider: EU
+       } = UU, {
+         fid: cU
+       } = pU;
+       const XU = BU(aU),
+         dU = NU(aU),
+ ... (636 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L28-L41` → after: `L857-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L857-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/348.js#L857-L968) · [Before (L28-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/348.js#L28-L41)

```diff
-       constructor(mm, xm, Qm) {
-         this.firebaseSdk = mm, this.setHashedEmail = xm, this.clearHashedEmail = Qm, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(mm) {
-         const xm = ++this.latestUpdate,
-           Qm = (0, am.g)(Xm.m, mm) ? await this.emailOf(mm) : null,
-           Om = null === Qm ? null : await Km(Qm);
-         xm === this.latestUpdate && Om !== this.sentHash && (this.sentHash = Om, null === Om ? this.clearHashedEmail() : this.setHashedEmail(Om))
-       }
-       async emailOf(mm) {
-         var xm, Qm;
-         const am = null !== (xm = await (null === (Qm = await this.firebaseSdk()) || void 0 === Qm ? void 0 : Qm.getCurrentUserEmail(mm))) && void 0 !== xm ? xm : null;
-         return null === am && console.warn(`AD: The ${mm} login has no email to hash for Venatus`), am
-       }
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(UU) {
+         this.listeners.push(UU)
+       }
+       abort() {
+         this.listeners.forEach((UU => UU()))
+       }
+     }
+     let Ea, ca;
+     async function Xa(UU, pU, aU, EU, cU) {
+       if (cU && cU.global) UU("event", aU, EU);
+       else {
+         const cU = await pU;
+         UU("event", aU, Object.assign(Object.assign({}, EU), {
+ ... (96 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L45-L61` → after: `L972-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L972-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/348.js#L972-L1083) · [Before (L45-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/348.js#L45-L61)

```diff
-       const mm = new ym((() => Om.bloxdSdkManager.firebase()), (mm => {
-           window.__VM.push(((xm, Qm) => {
-             Qm.Instances.userIdentityManager.setUserHashedUserEmail(mm), console.log("AD: Gave Venatus the hashed email ID", mm)
-           }))
-         }), (() => {
-           window.__VM.push(((mm, xm) => {
-             xm.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         xm = xm => {
-           mm.onLogin(xm.type).catch((mm => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", mm)
-           }))
-         },
-         Qm = Ym.userContextManager.peekCurrentUserContext();
-       null !== Qm && xm(Qm), gm.k.subscribe("userContextUpdated", xm)
- ... (1 more removed lines; see GitHub link above)
+       const UU = [];
+       if ((0, XU.N)() && UU.push("This is a browser extension environment."), (0, XU.j)() || UU.push("Cookies are not available."), UU.length > 0) {
+         const pU = UU.map(((UU, pU) => `(${pU+1}) ${UU}`)).join(" "),
+           aU = Lp.create("invalid-analytics-context", {
+             errorInfo: pU
+           });
+         Yp.warn(aU.message)
+       }
+     }
+ 
+     function Fa(UU, pU, aU) {
+       Ra();
+       const EU = UU.options.appId;
+       if (!EU) throw Lp.create("no-app-id");
+       if (!UU.options.apiKey) {
+         if (!UU.options.measurementId) throw Lp.create("no-api-key");
+ ... (96 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L145` → after: `L5-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L5-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L5-L88) · [Before (L4-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L145)

```diff
-   44376: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       $: () => Fm,
-       $b: () => Hm,
-       $c: () => Sm,
-       $d: () => Lx,
-       Ac: () => Wx,
-       Af: () => rQ,
-       Ag: () => kQ,
-       Bb: () => Bm,
-       C: () => Wm,
-       Cc: () => lm,
-       Ce: () => uQ,
-       Dd: () => hm,
-       Dg: () => JQ,
-       Eb: () => aQ,
- ... (126 more removed lines; see GitHub link above)
+   44900: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       ActionCodeOperation: () => AU,
+       ActionCodeURL: () => Ra,
+       AuthCredential: () => aa,
+       AuthErrorCodes: () => bU,
+       EmailAuthCredential: () => Ma,
+       EmailAuthProvider: () => Pa,
+       FacebookAuthProvider: () => za,
+       FactorId: () => sU,
+       GithubAuthProvider: () => ua,
+       GoogleAuthProvider: () => Ba,
+       OAuthCredential: () => Va,
+       OAuthProvider: () => xa,
+       OperationType: () => vU,
+       PhoneAuthCredential: () => Wa,
+ ... (68 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L147-L705` → after: `L90-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L90-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L90-L109) · [Before (L147-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L147-L705)

```diff
-     const am = -2147483648,
-       Xm = 12,
-       Om = 12,
-       nm = 4095,
-       gm = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       Ym = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (543 more removed lines; see GitHub link above)
+     var EU = aU(44879),
+       cU = aU(44868);
+ 
+     function XU(UU, pU) {
+       var aU = {};
+       for (var EU in UU) Object.prototype.hasOwnProperty.call(UU, EU) && pU.indexOf(EU) < 0 && (aU[EU] = UU[EU]);
+       if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
+         var cU = 0;
+         for (EU = Object.getOwnPropertySymbols(UU); cU < EU.length; cU++) pU.indexOf(EU[cU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, EU[cU]) && (aU[EU[cU]] = UU[EU[cU]])
+       }
+       return aU
+     }
+     Object.create;
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var dU = aU(44887),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L708-L711` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L112-L117) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L708-L711)

```diff
-         BYTES: 8,
-         amount: (mm, xm) => mm.getUint32(xm + 0, !0),
-         item: (mm, xm) => mm.getUint16(xm + 4, !0),
-         from: (mm, xm) => mm.getUint16(xm + 6, !0)
+         FACEBOOK: "facebook.com",
+         GITHUB: "github.com",
+         GOOGLE: "google.com",
+         PASSWORD: "password",
+         PHONE: "phone",
+         TWITTER: "twitter.com"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L714-L722` → after: `L120-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L120-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L120-L126) · [Before (L714-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L714-L722)

```diff
-         BYTES: 16,
-         serverId: (mm, xm) => mm.getInt32(xm + 0, !0),
-         len: (mm, xm) => mm.getUint32(xm + 4, !0),
-         kind: (mm, xm) => mm.getUint16(xm + 8, !0),
-         variation: (mm, xm) => mm.getUint16(xm + 10, !0),
-         pose: (mm, xm) => mm.getUint8(xm + 12),
-         meta: (mm, xm) => mm.getUint8(xm + 13),
-         mesh: (mm, xm) => mm.getUint8(xm + 14),
-         flags: (mm, xm) => mm.getUint8(xm + 15)
+         EMAIL_LINK: "emailLink",
+         EMAIL_PASSWORD: "password",
+         FACEBOOK: "facebook.com",
+         GITHUB: "github.com",
+         GOOGLE: "google.com",
+         PHONE: "phone",
+         TWITTER: "twitter.com"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L725-L751` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L129-L131) · [Before (L725-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L725-L751)

```diff
-         BYTES: 104,
-         terrainOpaque: (mm, xm) => mm.getUint32(xm + 0, !0),
-         terrainTransparent: (mm, xm) => mm.getUint32(xm + 4, !0),
-         terrainPack: (mm, xm) => mm.getUint32(xm + 8, !0),
-         earthSky: (mm, xm) => mm.getUint32(xm + 12, !0),
-         skyMeshes: (mm, xm) => mm.getUint32(xm + 16, !0),
-         regular: (mm, xm) => mm.getUint32(xm + 20, !0),
-         thin: (mm, xm) => mm.getUint32(xm + 24, !0),
-         line: (mm, xm) => mm.getUint32(xm + 28, !0),
-         text: (mm, xm) => mm.getUint32(xm + 32, !0),
-         particles: (mm, xm) => mm.getUint32(xm + 36, !0),
-         terrainParts: (mm, xm) => mm.getUint32(xm + 40, !0),
-         terrainCompiling: (mm, xm) => mm.getUint32(xm + 44, !0),
-         ringCopiesMax: (mm, xm) => mm.getUint32(xm + 48, !0),
-         ringBusyWrites: (mm, xm) => mm.getUint32(xm + 52, !0),
-         glCalls: (mm, xm) => mm.getUint32(xm + 56, !0),
- ... (11 more removed lines; see GitHub link above)
+         LINK: "link",
+         REAUTHENTICATE: "reauthenticate",
+         SIGN_IN: "signIn"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L754-L758` → after: `L134-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L134-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L134-L254) · [Before (L754-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L754-L758)

```diff
-         BYTES: 16,
-         fov: (mm, xm) => mm.getFloat32(xm + 0, !0),
-         baseFov: (mm, xm) => mm.getFloat32(xm + 4, !0),
-         aspect: (mm, xm) => mm.getFloat32(xm + 8, !0),
-         bodyHeading: (mm, xm) => mm.getFloat32(xm + 12, !0)
+         EMAIL_SIGNIN: "EMAIL_SIGNIN",
+         PASSWORD_RESET: "PASSWORD_RESET",
+         RECOVER_EMAIL: "RECOVER_EMAIL",
+         REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
+         VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
+         VERIFY_EMAIL: "VERIFY_EMAIL"
+       };
+ 
+     function nU() {
+       return {
+         "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+       }
+     }
+     const MU = function() {
+         return {
+           "admin-restricted-operation": "This operation is restricted to administrators only.",
+ ... (105 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L761-L764` → after: `L261-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L261-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L261-L363) · [Before (L761-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L761-L764)

```diff
-         BYTES: 32,
-         eye: (mm, xm, Qm) => mm.getFloat64(xm + 0 + 8 * Qm, !0),
-         heading: (mm, xm) => mm.getFloat32(xm + 24, !0),
-         pitch: (mm, xm) => mm.getFloat32(xm + 28, !0)
+         ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+         ARGUMENT_ERROR: "auth/argument-error",
+         APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+         APP_NOT_INSTALLED: "auth/app-not-installed",
+         CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+         CODE_EXPIRED: "auth/code-expired",
+         CORDOVA_NOT_READY: "auth/cordova-not-ready",
+         CORS_UNSUPPORTED: "auth/cors-unsupported",
+         CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+         CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+         CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
+         DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
+         DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
+         EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
+         EMAIL_EXISTS: "auth/email-already-in-use",
+         EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
+ ... (87 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L766-L775` → after: `L365-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L365-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L365-L525) · [Before (L766-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L766-L775)

```diff
-       OQ = {
-         BYTES: 56,
-         feet: (mm, xm, Qm) => mm.getFloat64(xm + 0 + 8 * Qm, !0),
-         eyeHeight: (mm, xm) => mm.getFloat32(xm + 24, !0),
-         heading: (mm, xm) => mm.getFloat32(xm + 28, !0),
-         headingIsDrawn: (mm, xm) => mm.getUint32(xm + 32, !0),
-         pitch: (mm, xm) => mm.getFloat32(xm + 36, !0),
-         lookHeading: (mm, xm) => mm.getFloat32(xm + 40, !0),
-         armourWorn: (mm, xm) => mm.getUint32(xm + 44, !0),
-         opacity: (mm, xm) => mm.getFloat32(xm + 48, !0)
+       CU = new dU.f("@firebase/auth");
+ 
+     function rU(UU) {
+       if (CU.logLevel <= dU.e.WARN) {
+         for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
+         CU.warn(`Auth (${cU.f}): ${UU}`, ...aU)
+       }
+     }
+ 
+     function TU(UU) {
+       if (CU.logLevel <= dU.e.ERROR) {
+         for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
+         CU.error(`Auth (${cU.f}): ${UU}`, ...aU)
+       }
+     }
+ 
+ ... (145 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L777-L804` → after: `L527-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L527-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L527-L604) · [Before (L777-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L777-L804)

```diff
-       nQ = 32,
-       gQ = 63,
-       YQ = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (12 more removed lines; see GitHub link above)
+       GU = new uU(3e4, 6e4);
+ 
+     function SU(UU, pU) {
+       return UU.tenantId && !pU.tenantId ? Object.assign(Object.assign({}, pU), {
+         tenantId: UU.tenantId
+       }) : pU
+     }
+     async function iU(UU, pU, aU, cU) {
+       return jU(UU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
+         let XU = {},
+           dU = {};
+         cU && ("GET" === pU ? dU = cU : XU = {
+           body: JSON.stringify(cU)
+         });
+         const HU = (0, EU.bb)(Object.assign({
+             key: UU.config.apiKey
+ ... (62 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L807-L861` → after: `L620-L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L620-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L620-L2964) · [Before (L807-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L807-L861)

```diff
-     function vQ(mm, xm, Qm, am, Xm) {
-       var Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm, Tm, rm, dm, sm;
-       switch (mm) {
-         case 32:
-           return 4 === am && (null === (Om = Xm.tickEnd) || void 0 === Om || Om.call(Xm, ux.Py(xm, Qm)), !0);
-         case 33:
-           return 12 === am && (null === (nm = Xm.entitySpawned) || void 0 === nm || nm.call(Xm, Px.serverId(xm, Qm), Px.index(xm, Qm), Px.kind(xm, Qm)), !0);
-         case 34:
-           return 12 === am && (null === (gm = Xm.entityDespawned) || void 0 === gm || gm.call(Xm, Px.serverId(xm, Qm), Px.index(xm, Qm), Px.kind(xm, Qm)), !0);
-         case 39:
-           return !(am < 20) && (null === (Ym = Xm.changeBlockFail) || void 0 === Ym || Ym.call(Xm, tx.pos(xm, Qm, 0), tx.pos(xm, Qm, 1), tx.pos(xm, Qm, 2), tx.actual(xm, Qm), tx.dataLen(xm, Qm), Qm + 20, am - 20), !0);
-         case 46:
-           return 0 === am && (null === (cm = Xm.changeBlockFailEnd) || void 0 === cm || cm.call(Xm), !0);
-         case 48:
-           return 20 === am && (null === (Km = Xm.inventoryEvent) || void 0 === Km || Km.call(Xm, Jx.what(xm, Qm), Jx.value(xm, Qm), Jx.pos(xm, Qm, 0), Jx.pos(xm, Qm, 1), Jx.pos(xm, Qm, 2), Jx.block(xm, Qm)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function gU(UU) {
+       if (UU) try {
+         const pU = new Date(Number(UU));
+         if (!isNaN(pU.getTime())) return pU.toUTCString()
+       } catch (pU) {}
+     }
+ 
+     function mU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return (0, EU.F)(UU).getIdToken(pU)
+     }
+     async function wU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const aU = (0, EU.F)(UU),
+         cU = await aU.getIdToken(pU),
+         XU = Up(cU);
+ ... (2329 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L864-L920` → after: `L2967-L2977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR2967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L2967-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L2967-L2977) · [Before (L864-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L864-L920)

```diff
-     const cQ = {
-       SetChunkAddDistance: 2,
-       WatchEntityInfo: 66,
-       EventResync: 67,
-       WatchPromptPick: 68,
-       SetLocalDbId: 69,
-       SetAltVeto: 128,
-       EnchantOfferRequest: 130,
-       ClearPickupDelay: 131,
-       SyncOpMarker: 132,
-       SetHooks: 133,
-       SetPublicLobby: 144,
-       ClickCodeBlock: 145,
-       Send: 256,
-       Leave: 257,
-       SetPaused: 258,
- ... (41 more removed lines; see GitHub link above)
+     ac.type = "LOCAL";
+     const Ec = ac;
+     class cc extends Uc {
+       constructor() {
+         super((() => window.sessionStorage), "SESSION")
+       }
+       _addListener(UU, pU) {}
+       _removeListener(UU, pU) {}
+     }
+     cc.type = "SESSION";
+     const Xc = cc;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L923` → after: `L2980-L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L2980-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L2980-L2992) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L923)

```diff
-       return KQ.buffer !== mm.buffer && (KQ = new Uint8Array(mm.buffer)), KQ
+       return Promise.all(UU.map((async UU => {
+         try {
+           return {
+             fulfilled: !0,
+             value: await UU
+           }
+         } catch (pU) {
+           return {
+             fulfilled: !1,
+             reason: pU
+           }
+         }
+       })))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L925-L929` → after: `L2994-L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L2994-L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L2994-L3035) · [Before (L925-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L925-L929)

```diff
- 
-     function eQ(mm, xm, Qm) {
-       const am = mm.yy(66, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint8(am + 0, Qm), !0
+     class Hc {
+       constructor(UU) {
+         this.eventTarget = UU, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
+       }
+       static _getInstance(UU) {
+         const pU = this.receivers.find((pU => pU.isListeningto(UU)));
+         if (pU) return pU;
+         const aU = new Hc(UU);
+         return this.receivers.push(aU), aU
+       }
+       isListeningto(UU) {
+         return this.eventTarget === UU
+       }
+       async handleEvent(UU) {
+         const pU = UU,
+           {
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L932-L935` → after: `L3038-L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3038-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3038-L3043) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L932-L935)

```diff
-     function FQ(mm, xm, Qm) {
-       const am = mm.yy(67, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint32(am + 0, Qm, !0), !0
+     function sc() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
+         pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
+         aU = "";
+       for (let EU = 0; EU < pU; EU++) aU += Math.floor(10 * Math.random());
+       return UU + aU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L937-L941` → after: `L3045-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3045-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3045-L3089) · [Before (L937-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L937-L941)

```diff
- 
-     function bQ(mm, xm, Qm) {
-       const am = mm.yy(68, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint8(am + 0, Qm), !0
+     Hc.receivers = [];
+     class hc {
+       constructor(UU) {
+         this.target = UU, this.handlers = new Set
+       }
+       removeMessageHandler(UU) {
+         UU.messageChannel && (UU.messageChannel.port1.removeEventListener("message", UU.NA), UU.messageChannel.port1.close()), this.handlers.delete(UU)
+       }
+       async _send(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
+         const EU = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
+         if (!EU) throw new Error("connection_unavailable");
+         let cU, XU;
+         return new Promise(((dU, HU) => {
+           const sU = sc("", 20);
+           EU.port1.start();
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L944-L948` → after: `L3092-L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3092-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3092-L3093) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L944-L948)

```diff
-     function VQ(mm, xm, Qm, am) {
-       const Xm = mm.yy(69, xm, 4 + am.length);
-       if (Xm < 0) return !1;
-       const Om = mm.view;
-       return Om.setUint8(Xm + 0, Qm), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
+     function Dc() {
+       return window
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L951-L955` → after: `L3096-L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3096-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3096-L3097) · [Before (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L951-L955)

```diff
-     function DQ(mm, xm, Qm, am, Xm) {
-       const Om = mm.yy(128, xm, 4 + Xm.length);
-       if (Om < 0) return !1;
-       const nm = mm.view;
-       return nm.setUint8(Om + 0, Qm), nm.setUint16(Om + 2, am, !0), yQ(nm).set(Xm, nm.byteOffset + Om + 4), !0
+     function vc(UU) {
+       Dc().location.href = UU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L958-L961` → after: `L3100-L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3100-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3100-L3101) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L958-L961)

```diff
-     function uQ(mm, xm, Qm) {
-       const am = mm.yy(131, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setInt32(am + 0, Qm, !0), !0
+     function Ac() {
+       return "undefined" !== typeof Dc().WorkerGlobalScope && "function" === typeof Dc().importScripts
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L963-L967` → after: `L3103-L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3103-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3103-L3109) · [Before (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L963-L967)

```diff
- 
-     function PQ(mm, xm, Qm) {
-       const am = mm.yy(132, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint32(am + 0, Qm, !0), !0
+     async function nc() {
+       if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
+       try {
+         return (await navigator.serviceWorker.ready).active
+       } catch (UU) {
+         return null
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L970-L973` → after: `L3112-L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3112-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3112-L3114) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L970-L973)

```diff
-     function tQ(mm, xm, Qm) {
-       const am = mm.yy(133, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint32(am + 0, Qm, !0), !0
+     function Mc() {
+       var UU;
+       return (null === (UU = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === UU ? void 0 : UU.controller) || null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L975-L979` → after: `L3116-L3131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3116-L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3116-L3131) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L975-L979)

```diff
- 
-     function JQ(mm, xm, Qm) {
-       const am = mm.yy(144, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint8(am + 0, Qm), !0
+     const Kc = "firebaseLocalStorageDb",
+       Vc = "firebaseLocalStorage",
+       bc = "fbase_key";
+     class Cc {
+       constructor(UU) {
+         this.request = UU
+       }
+       toPromise() {
+         return new Promise(((UU, pU) => {
+           this.request.addEventListener("success", (() => {
+             UU(this.request.result)
+           })), this.request.addEventListener("error", (() => {
+             pU(this.request.error)
+           }))
+         }))
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L982-L986` → after: `L3134-L3135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3134-L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3134-L3135) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L982-L986)

```diff
-     function AQ(mm, xm, Qm, am, Xm) {
-       const Om = mm.yy(145, xm, 12);
-       if (Om < 0) return !1;
-       const nm = mm.view;
-       return nm.setInt32(Om + 0, Qm, !0), nm.setInt32(Om + 4, am, !0), nm.setInt32(Om + 8, Xm, !0), !0
+     function rc(UU, pU) {
+       return UU.transaction([Vc], pU ? "readwrite" : "readonly").objectStore(Vc)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L989-L993` → after: `L3138-L3140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3138-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3138-L3140) · [Before (L989-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L989-L993)

```diff
-     function ZQ(mm, xm, Qm, am) {
-       const Xm = mm.yy(256, xm, 4 + am.length);
-       if (Xm < 0) return !1;
-       const Om = mm.view;
-       return Om.setUint16(Xm + 0, Qm, !0), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
+     function Tc() {
+       const UU = indexedDB.deleteDatabase(Kc);
+       return new Cc(UU).toPromise()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L996-L999` → after: `L3143-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3143-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3143-L3161) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L996-L999)

```diff
-     function kQ(mm, xm, Qm) {
-       const am = mm.yy(258, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint8(am + 0, Qm), !0
+     function fc() {
+       const UU = indexedDB.open(Kc, 1);
+       return new Promise(((pU, aU) => {
+         UU.addEventListener("error", (() => {
+           aU(UU.error)
+         })), UU.addEventListener("upgradeneeded", (() => {
+           const pU = UU.result;
+           try {
+             pU.createObjectStore(Vc, {
+               keyPath: bc
+             })
+           } catch (EU) {
+             aU(EU)
+           }
+         })), UU.addEventListener("success", (async () => {
+           const aU = UU.result;
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1001-L1009` → after: `L3163-L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3163-L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3163-L3168) · [Before (L1001-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1001-L1009)

```diff
- 
-     function oQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-       const cm = mm.yy(320, xm, 48 + Ym.length);
-       if (cm < 0) return !1;
-       const Km = mm.view;
-       Km.setUint32(cm + 0, Qm, !0), Km.setUint16(cm + 4, am, !0), Km.setUint16(cm + 6, Xm, !0), Km.setUint32(cm + 8, Om, !0);
-       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 12 + 8 * ym, nm[ym], !0);
-       for (let ym = 0; ym < 3; ym++) Km.setFloat32(cm + 36 + 4 * ym, gm[ym], !0);
-       return yQ(Km).set(Ym, Km.byteOffset + cm + 48), !0
+     async function Wc(UU, pU, aU) {
+       const EU = rc(UU, !0).put({
+         [bc]: pU,
+         value: aU
+       });
+       return new Cc(EU).toPromise()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1011-L1019` → after: `L3170-L3173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3170-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3170-L3173) · [Before (L1011-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1011-L1019)

```diff
- 
-     function SQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-       const cm = mm.yy(321, xm, 48 + Ym.length);
-       if (cm < 0) return !1;
-       const Km = mm.view;
-       Km.setUint32(cm + 0, Qm, !0), Km.setInt32(cm + 4, am, !0), Km.setUint16(cm + 8, Xm, !0), Km.setUint16(cm + 10, Om, !0);
-       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 12 + 8 * ym, nm[ym], !0);
-       for (let ym = 0; ym < 3; ym++) Km.setFloat32(cm + 36 + 4 * ym, gm[ym], !0);
-       return yQ(Km).set(Ym, Km.byteOffset + cm + 48), !0
+     async function qc(UU, pU) {
+       const aU = rc(UU, !1).get(pU),
+         EU = await new Cc(aU).toPromise();
+       return void 0 === EU ? null : EU.value
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1022-L1029` → after: `L3176-L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3176-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3176-L3178) · [Before (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1022-L1029)

```diff
-     function TQ(mm, xm, Qm, am, Xm, Om, nm) {
-       const gm = mm.yy(322, xm, 44 + nm.length);
-       if (gm < 0) return !1;
-       const Ym = mm.view;
-       Ym.setUint32(gm + 0, Qm, !0), Ym.setUint32(gm + 4, am, !0);
-       for (let cm = 0; cm < 3; cm++) Ym.setFloat64(gm + 8 + 8 * cm, Xm[cm], !0);
-       for (let cm = 0; cm < 3; cm++) Ym.setFloat32(gm + 32 + 4 * cm, Om[cm], !0);
-       return yQ(Ym).set(nm, Ym.byteOffset + gm + 44), !0
+     function lc(UU, pU) {
+       const aU = rc(UU, !0).delete(pU);
+       return new Cc(aU).toPromise()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1031-L1035` → after: `L3180-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3180-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3180-L3279) · [Before (L1031-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1031-L1035)

```diff
- 
-     function rQ(mm, xm, Qm) {
-       const am = mm.yy(323, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint32(am + 0, Qm, !0), !0
+     class Rc {
+       constructor() {
+         this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._worke … [truncated]
+       }
+       async _openDb() {
+         return this.db || (this.db = await fc()), this.db
+       }
+       async _withRetries(UU) {
+         let pU = 0;
+         for (;;) try {
+           const pU = await this._openDb();
+           return await UU(pU)
+         } catch (aU) {
+           if (pU++ > 3) throw aU;
+           this.db && (this.db.close(), this.db = void 0)
+         }
+ ... (84 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1038-L1044` → after: `L3284-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3284-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3284-L3285) · [Before (L1038-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1038-L1044)

```diff
-     function dQ(mm, xm, Qm, am, Xm, Om) {
-       const nm = mm.yy(324, xm, 32 + Om.length);
-       if (nm < 0) return !1;
-       const gm = mm.view;
-       gm.setUint32(nm + 0, Qm, !0), gm.setUint32(nm + 4, am, !0);
-       for (let Ym = 0; Ym < 3; Ym++) gm.setFloat64(nm + 8 + 8 * Ym, Xm[Ym], !0);
-       return yQ(gm).set(Om, gm.byteOffset + nm + 32), !0
+     function Pc(UU, pU) {
+       return iU(UU, "POST", "/v2/accounts/mfaSignIn:start", SU(UU, pU))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1048` → after: `L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3289) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1048)

```diff
-       return !(mm.yy(325, xm, 0) < 0)
+       return iU(UU, "POST", "/v2/accounts/mfaSignIn:finalize", SU(UU, pU))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1051-L1055` → after: `L3292-L3293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3292-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3292-L3293) · [Before (L1051-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1051-L1055)

```diff
-     function GQ(mm, xm, Qm, am, Xm, Om) {
-       const nm = mm.yy(384, xm, 16);
-       if (nm < 0) return !1;
-       const gm = mm.view;
-       return gm.setUint32(nm + 0, Qm, !0), gm.setUint32(nm + 4, am, !0), gm.setFloat32(nm + 8, Xm, !0), gm.setFloat32(nm + 12, Om, !0), !0
+     function Zc(UU, pU) {
+       return iU(UU, "POST", "/v2/accounts/mfaSignIn:finalize", SU(UU, pU))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1057-L1064` → after: `L3295-L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3295-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3295-L3356) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1057-L1064)

```diff
- 
-     function fQ(mm, xm, Qm, am, Xm, Om, nm) {
-       const gm = mm.yy(385, xm, 36 + nm.length);
-       if (gm < 0) return !1;
-       const Ym = mm.view;
-       Ym.setUint32(gm + 0, Qm, !0), Ym.setUint32(gm + 4, am, !0);
-       for (let cm = 0; cm < 3; cm++) Ym.setFloat64(gm + 8 + 8 * cm, Xm[cm], !0);
-       return Ym.setUint32(gm + 32, Om, !0), yQ(Ym).set(nm, Ym.byteOffset + gm + 36), !0
+     const xc = 1e12;
+     class zc {
+       constructor(UU) {
+         this.auth = UU, this.counter = xc, this._widgets = new Map
+       }
+       render(UU, pU) {
+         const aU = this.counter;
+         return this._widgets.set(aU, new Bc(UU, this.auth.name, pU || {})), this.counter++, aU
+       }
+       reset(UU) {
+         var pU;
+         const aU = UU || xc;
+         null === (pU = this._widgets.get(aU)) || void 0 === pU || pU.delete(), this._widgets.delete(aU)
+       }
+       getResponse(UU) {
+         var pU;
+ ... (46 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1067-L1074` → after: `L3359-L3399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3359-L3399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3359-L3399) · [Before (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1067-L1074)

```diff
-     function hQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-       const cm = mm.yy(386, xm, 56 + Ym.length);
-       if (cm < 0) return !1;
-       const Km = mm.view;
-       Km.setUint32(cm + 0, Qm, !0), Km.setUint8(cm + 4, am);
-       for (let ym = 0; ym < 4; ym++) Km.setFloat32(cm + 8 + 4 * ym, Xm[ym], !0);
-       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 24 + 8 * ym, Om[ym], !0);
-       return Km.setUint32(cm + 48, nm, !0), Km.setUint32(cm + 52, gm, !0), yQ(Km).set(Ym, Km.byteOffset + cm + 56), !0
+     function uc(UU) {
+       const pU = [],
+         aU = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
+       for (let EU = 0; EU < UU; EU++) pU.push(aU.charAt(Math.floor(62 * Math.random())));
+       return pU.join("")
+     }
+     const Yc = jp("rcb"),
+       Nc = new uU(3e4, 6e4);
+     class Lc {
+       constructor() {
+         var UU;
+         this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (UU = Dc().grecaptcha) || void 0 === UU ? void 0 : UU.render)
+       }
+       load(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         return FU(Gc(pU), UU, "argument-error"), this.shouldResolveImmediately(pU) && Np(Dc().grecaptcha) ? Promise.resolve(Dc().grecaptcha) : new Promise(((aU, cU) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1077-L1086` → after: `L3402-L3487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3402-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3402-L3487) · [Before (L1077-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1077-L1086)

```diff
-     function UQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-       const cm = mm.yy(387, xm, 56);
-       if (cm < 0) return !1;
-       const Km = mm.view;
-       Km.setUint32(cm + 0, Qm, !0), Km.setUint16(cm + 4, am, !0), Km.setUint8(cm + 6, Xm);
-       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 8 + 8 * ym, Om[ym], !0);
-       for (let ym = 0; ym < 2; ym++) Km.setFloat32(cm + 32 + 4 * ym, nm[ym], !0);
-       Km.setFloat32(cm + 40, gm, !0);
-       for (let ym = 0; ym < 3; ym++) Km.setFloat32(cm + 44 + 4 * ym, Ym[ym], !0);
-       return !0
+     function Gc(UU) {
+       return UU.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(UU)
+     }
+     class Sc {
+       async load(UU) {
+         return new zc(UU)
+       }
+       clearedOneInstance() {}
+     }
+     const ic = "recaptcha",
+       jc = {
+         theme: "light",
+         type: "image"
+       };
+     class ec {
+       constructor(UU) {
+ ... (70 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1089-L1092` → after: `L3490-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3490-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3490-L3596) · [Before (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1089-L1092)

```diff
-     function NQ(mm, xm, Qm) {
-       const am = mm.yy(388, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint32(am + 0, Qm, !0), !0
+     function Qc() {
+       let UU = null;
+       return new Promise((pU => {
+         "complete" !== document.readyState ? (UU = () => pU(), window.addEventListener("load", UU)) : pU()
+       })).catch((pU => {
+         throw UU && window.removeEventListener("load", UU), pU
+       }))
+     }
+     class tc {
+       constructor(UU, pU) {
+         this.verificationId = UU, this.onConfirmation = pU
+       }
+       confirm(UU) {
+         const pU = Wa._fromVerification(this.verificationId, UU);
+         return this.onConfirmation(pU)
+       }
+ ... (91 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1095-L1099` → after: `L3599-L3627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3599-L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3599-L3627) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1095-L1099)

```diff
-     function wQ(mm, xm, Qm, am) {
-       const Xm = mm.yy(389, xm, 8);
-       if (Xm < 0) return !1;
-       const Om = mm.view;
-       return Om.setInt32(Xm + 0, Qm, !0), Om.setFloat32(Xm + 4, am, !0), !0
+     function wc(UU, pU) {
+       return pU ? Mp(pU) : (FU(UU._popupRedirectResolver, UU, "argument-error"), UU._popupRedirectResolver)
+     }
+     mc.PROVIDER_ID = "phone", mc.PHONE_SIGN_IN_METHOD = "phone";
+     class Oc extends aa {
+       constructor(UU) {
+         super("custom", "custom"), this.params = UU
+       }
+       _getIdTokenResponse(UU) {
+         return Ka(UU, this._buildIdpRequest())
+       }
+       _linkToIdToken(UU, pU) {
+         return Ka(UU, this._buildIdpRequest(pU))
+       }
+       _getReauthenticationResolver(UU) {
+         return Ka(UU, this._buildIdpRequest())
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1102-L1106` → after: `L3630-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3630-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3630-L3631) · [Before (L1102-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1102-L1106)

```diff
-     function IQ(mm, xm, Qm, am) {
-       const Xm = mm.yy(390, xm, 8);
-       if (Xm < 0) return !1;
-       const Om = mm.view;
-       return Om.setInt32(Xm + 0, Qm, !0), Om.setFloat32(Xm + 4, am, !0), !0
+     function UX(UU) {
+       return ga(UU.auth, new Oc(UU), UU.bypassAuthState)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1109-L1113` → after: `L3634-L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3634-L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3634-L3816) · [Before (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1109-L1113)

```diff
-     function EQ(mm, xm, Qm, am, Xm, Om) {
-       const nm = mm.yy(391, xm, 12);
-       if (nm < 0) return !1;
-       const gm = mm.view;
-       return gm.setFloat32(nm + 0, Qm, !0), gm.setFloat32(nm + 4, am, !0), gm.setUint8(nm + 8, Xm), gm.setUint8(nm + 9, Om), !0
+     function pX(UU) {
+       const {
+         auth: pU,
+         user: aU
+       } = UU;
+       return FU(aU, pU, "internal-error"), oa(aU, new Oc(UU), UU.bypassAuthState)
+     }
+     async function aX(UU) {
+       const {
+         auth: pU,
+         user: aU
+       } = UU;
+       return FU(aU, pU, "internal-error"), ya(aU, new Oc(UU), UU.bypassAuthState)
+     }
+     class EX {
+       constructor(UU, pU, aU, EU) {
+ ... (167 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1116-L1119` → after: `L3819-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3819-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3819-L3820) · [Before (L1116-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1116-L1119)

```diff
-     function BQ(mm, xm, Qm) {
-       const am = mm.yy(392, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint32(am + 0, Qm, !0), !0
+     function MX(UU, pU) {
+       DX.set(UU._key(), pU)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1122-L1126` → after: `L3823-L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3823-L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3823-L3824) · [Before (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1122-L1126)

```diff
-     function pQ(mm, xm, Qm, am, Xm) {
-       const Om = mm.yy(393, xm, 12);
-       if (Om < 0) return !1;
-       const nm = mm.view;
-       return nm.setUint32(Om + 0, Qm, !0), nm.setUint16(Om + 4, am, !0), nm.setFloat32(Om + 8, Xm, !0), !0
+     function KX(UU) {
+       return Mp(UU._redirectPersistence)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1129-L1137` → after: `L3827-L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3827-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3827-L3828) · [Before (L1129-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1129-L1137)

```diff
-     function lQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em) {
-       const Fm = mm.yy(394, xm, 60 + em.length);
-       if (Fm < 0) return !1;
-       const bm = mm.view;
-       bm.setUint32(Fm + 0, Qm, !0), bm.setUint16(Fm + 4, am, !0), bm.setUint8(Fm + 6, Xm), bm.setUint8(Fm + 7, Om);
-       for (let Vm = 0; Vm < 3; Vm++) bm.setFloat64(Fm + 8 + 8 * Vm, nm[Vm], !0);
-       bm.setFloat32(Fm + 32, gm, !0), bm.setInt32(Fm + 36, Ym, !0);
-       for (let Vm = 0; Vm < 3; Vm++) bm.setFloat32(Fm + 40 + 4 * Vm, cm[Vm], !0);
-       return bm.setFloat32(Fm + 52, Km, !0), bm.setFloat32(Fm + 56, ym, !0), yQ(bm).set(em, bm.byteOffset + Fm + 60), !0
+     function VX(UU) {
+       return bp(hX, UU.config.apiKey, UU.name)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1141-L1143` → after: `L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3832) · [Before (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1141-L1143)

```diff
-       const am = mm.yy(398, xm, 4);
-       if (am < 0) return !1;
-       return mm.view.setUint32(am + 0, Qm, !0), !0
+       return CX(UU, pU, aU)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1145-L1150` → after: `L3834-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L3834-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/349.js#L3834-L3838) · [Before (L1145-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/349.js#L1145-L1150)

```diff
- 
-     function iQ(mm, xm, Qm, am, Xm) {
-       const Om = mm.yy(399, xm, 12);
-       if (Om < 0) return !1;
-       const nm = mm.view;
-       return nm.setUint32(Om + 0, Qm, !0), nm.setUint32(Om + 4, am, !0), nm.setFloat32(Om + 8, Xm, !0), !0
+     async function CX(UU, pU, aU) {
+       const EU = yp(UU);
+       lU(UU, pU, Ia), await EU._initializationPromise;
+       const cU = wc(EU, aU);
+       return await nX(cU, EU), cU._openRedirect(EU, pU, "signInViaRedirect")
```
