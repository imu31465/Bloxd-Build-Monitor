# Changed — Bundle Modifications Report (Part 064 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `64 / 127` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 063](part-063.md) · [Part 065 →](part-065.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (176 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 172. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2341` → after: `L17521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17521) · [Before (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2341)

```diff
-       g: () => ae
+       f: () => Ut
```

#### 173. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2343-L2344` → after: `L17523-L17530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17523-L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17523-L17530) · [Before (L2343-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2343-L2344)

```diff
-     const le = 1400,
-       Me = .45;
+     var Lt = ht(432),
+       Rt = ht(37457),
+       At = ht(5678);
+ 
+     function bt(tt) {
+       const pt = (0, At.c)(tt);
+       return (0, Lt.hc)(tt, void 0 === pt ? void 0 : (0, Rt.displayNameOf)(pt))
+     }
```

#### 174. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2347-L2348` → after: `L17533-L17569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17533-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17533-L17569) · [Before (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2347-L2348)

```diff
-       const je = Math.max(ee, Qe);
-       return je < le ? Math.pow(le / je, Me) : 1
+       return tt(bt(pt))
+     }
+   },
+   42734: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       const Lt = new Set,
+         Rt = new ResizeObserver(ht),
+         At = () => {
+           const pt = new Set(document.querySelectorAll(tt));
+           let At = !1;
+           for (const tt of Lt) pt.has(tt) || (Rt.unobserve(tt), Lt.delete(tt), At = !0);
+           for (const tt of pt) Lt.has(tt) || (Rt.observe(tt), bt.observe(tt, {
+             attributes: !0,
+             attributeFilter: ["class", "style"]
+           }), Lt.add(tt));
+           At && ht()
+ ... (21 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2350` → after: `L17571-L17586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17571-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17571-L17586) · [Before (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2350)

```diff
-     const Re = .9;
+     ht.d(pt, {
+       e: () => Lt
+     })
+   },
+   42719: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ut
+     });
+     var Lt = ht(42711);
+     const Rt = 5,
+       At = [0, 0, 0],
+       bt = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
```

#### 176. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2353-L2355` → after: `L17589-L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R17589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L17589-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/314.js#L17589-L17641) · [Before (L2353-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/314.js#L2353-L2355)

```diff
-       if (!(Me > 0 && Me < ae && Qe > 0)) return ee;
-       const ne = 2 * je * le * (Me / ae);
-       return ne > 0 ? Math.min(ee, Re * ne / Qe) : ee
+       let [kt, mt, Tt] = Ut;
+       const Ot = (kt + .5 - ht[0]) ** 2 + (mt - ht[1]) ** 2 + (Tt + .5 - ht[2]) ** 2;
+       let rt = null;
+       Ot <= et ** 2 && (At[0] = kt + .5, At[1] = mt + Gt, At[2] = Tt + .5, rt = pt.projectWorldPosToViewport(At));
+       const ft = null !== rt && rt.x > -Rt && rt.x < 100 + Rt && rt.y > -Rt && rt.y < 100 + Rt;
+       return (0, Lt.f)(tt, !ft), ft ? (bt.x = rt.x, bt.y = rt.y, bt.distSq = Ot, bt) : null
+     }
+   },
+   42707: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At,
+       f: () => Ut,
+       h: () => bt
+     });
+     var Lt = ht(1192);
+     const Rt = "(max-height: 420px), (max-width: 650px)";
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L4)

```diff
-   43118: (ee, Qe, je) => {
+   57779: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L6-L7)

```diff
-       d: () => ne,
-       h: () => ae
+       e: () => At
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L9-L13` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L8-L48) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L9-L13)

```diff
-     var le = je(3422);
-     let Me = null;
- 
-     function ae(ee) {
-       return null !== Me && ee === Me
+     var Lt = ht(44943),
+       Rt = ht(57788);
+     class At {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = ht, this.fkt = [], this._maxBlockCapacity = pt || 64, this._selectionContent = new Lt.e(1024), this._creationFunc = tt
+       }
+       update(tt, pt, ht) {
+         Rt.c._CreateBlocks(tt, pt, ht, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       LUt(tt) {
+         for (let pt = 0; pt < this.blocks.length; pt++) {
+           this.blocks[pt].addEntry(tt)
+         }
+       }
+       xJ(tt) {
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L15-L17` → after: `L50-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L50-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L50-L198) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L15-L17)

```diff
- 
-     function Re() {
-       this.Kee = !1, this.stopPropagation = !1, this.iee = !1, this.disabled = !1
+     At.CreationFuncForMeshes = (tt, pt) => {
+       const ht = tt.I6();
+       !tt.isBlocked && ht.boundingBox.intersectsMinMax(pt.Ukt, pt.bkt) && pt.entries.push(tt)
+     }, At.CreationFuncForSubMeshes = (tt, pt) => {
+       tt.I6().boundingBox.intersectsMinMax(pt.Ukt, pt.bkt) && pt.entries.push(tt)
+     }
+   },
+   57788: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At
+     });
+     var Lt = ht(41225),
+       Rt = ht(45146);
+     class At {
+       constructor(tt, pt, ht, Lt, Rt, At) {
+         this.entries = [], this.Kkt = new Array, this._capacity = ht, this._depth = Lt, this._maxDepth = Rt, this._creationFunc = At, this._minPoint = tt, this._maxPoint = pt, this.Kkt.push(tt.clone()), this.Kkt.push(pt.clone()), this.Kkt.push(tt.clone()), this.Kkt[2].x = pt.x, t … [truncated]
+ ... (133 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L21-L37` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L249-L251) · [Before (L21-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L21-L37)

```diff
-         this.version = "0.7.0";
-         var je = Object.assign({}, new Re, Qe || {});
-         this.element = ee || document, this.Kee = !!je.Kee, this.stopPropagation = !!je.stopPropagation, this.iee = !!je.iee, this.disabled = !!je.disabled, this.filterEvents = (ee, Qe) => !0, this.ignoreEvent = ee => !1, this.down = new le.EventEmitter, this.up = new le.EventEmi … [truncated]
-           dx: 0,
-           dy: 0,
-           FMe: 0,
-           gMe: 0,
-           tMe: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
-         }, "loading" !== document.readyState ? re(this) : document.addEventListener("DOMContentLoaded", (ee => {
-           re(this)
-         }), {
-           once: !0
- ... (1 more removed lines; see GitHub link above)
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lt.d;
+         this.origin = tt, this.direction = pt, this.length = ht, this.epsilon = Rt
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L39-L58` → after: `L253-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L253-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L253-L417) · [Before (L39-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L39-L58)

```diff
-       bind(ee) {
-         for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
-         je.forEach((Qe => {
-           var je = this._keyBindmap[Qe] || [];
-           je.includes(ee) || (je.push(ee), this._keyBindmap[Qe] = je)
-         })), this.state[ee] = !!this.state[ee], this.pressCount[ee] = this.pressCount[ee] || 0, this.releaseCount[ee] = this.releaseCount[ee] || 0
-       }
-       unbind(ee) {
-         for (var Qe in this._keyBindmap) {
-           var je = this._keyBindmap[Qe],
-             le = je.indexOf(ee);
-           le > -1 && je.splice(le, 1)
-         }
-       }
-       getBindings() {
-         var ee = {};
- ... (4 more removed lines; see GitHub link above)
+       clone() {
+         return new mt(this.origin.clone(), this.direction.clone(), this.length)
+       }
+       intersectsBoxMinMax(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const Lt = mt._TmpVector3[0].MLt(tt.x - ht, tt.y - ht, tt.z - ht),
+           Rt = mt._TmpVector3[1].MLt(pt.x + ht, pt.y + ht, pt.z + ht);
+         let At, bt, Ut, Gt, et = 0,
+           kt = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < Lt.x || this.origin.x > Rt.x) return !1
+         } else if (At = 1 / this.direction.x, bt = (Lt.x - this.origin.x) * At, Ut = (Rt.x - this.origin.x) * At, Ut === -1 / 0 && (Ut = 1 / 0), bt > Ut && (Gt = bt, bt = Ut, Ut = Gt), et = Math.max(bt, et), kt = Math.min(Ut, kt), et > kt) return !1;
+         if (Math.abs(this.direction.y) < 1e-7) {
+           if (this.origin.y < Lt.y || this.origin.y > Rt.y) return !1
+         } else if (At = 1 / this.direction.y, bt = (Lt.y - this.origin.y) * At, Ut = (Rt.y - this.origin.y) * At, Ut === -1 / 0 && (Ut = 1 / 0), bt > Ut && (Gt = bt, bt = Ut, Ut = Gt), et = Math.max(bt, et), kt = Math.min(Ut, kt), et > kt) return !1;
+         if (Math.abs(this.direction.z) < 1e-7) {
+ ... (149 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L62-L63` → after: `L421-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L421-L430) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L62-L63)

```diff
-       IK() {
-         Ye(this.Aee), Ye(this.pressCount), Ye(this.releaseCount)
+       unprojectRayToRef(tt, pt, ht, Lt, At, bt, Ut) {
+         const et = Rt.n.Matrix[0];
+         At.multiplyToRef(bt, et), et.multiplyToRef(Ut, et), et.invert();
+         const kt = Gt.d.LastCreatedEngine,
+           mt = Rt.n.ar[0];
+         mt.x = tt / ht * 2 - 1, mt.y = -(pt / Lt * 2 - 1), mt.z = kt?.RUt ? 1 : kt?.isNDCHalfZRange ? 0 : -1;
+         const Tt = Rt.n.ar[1].MLt(mt.x, mt.y, 1 - 1e-8),
+           Ot = Rt.n.ar[2],
+           rt = Rt.n.ar[3];
+         Rt.s.TransformCoordinatesToRef(mt, et, Ot), Rt.s.TransformCoordinatesToRef(Tt, et, rt), this.origin.Jw(Ot), rt.subtractToRef(Ot, this.direction), this.direction.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L67-L68` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L434-L437) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L67-L68)

```diff
-     function Ye(ee) {
-       for (var Qe in ee) ee[Qe] = 0
+     function Tt(tt, pt, ht, Lt, Rt) {
+       let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const bt = mt.Zero();
+       return Ot(tt, pt, ht, Lt, bt, Rt, At), bt
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L71-L78` → after: `L440-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L440-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L440-L485) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L71-L78)

```diff
-     function re(ee) {
-       window.addEventListener("keydown", Ne.bind(null, ee, !0), !1), window.addEventListener("keyup", Ne.bind(null, ee, !1), !1);
-       var Qe = {
-         passive: !0
-       };
-       ee.element.addEventListener("touchstart", Ae.bind(void 0, ee), {
-         passive: !1
-       }), ee.element.addEventListener("touchend", fe.bind(void 0, ee), Qe), ee.element.addEventListener("mousedown", Pe.bind(null, ee, !0), Qe), window.document.addEventListener("mouseup", Pe.bind(null, ee, !1), Qe), ee.element.addEventListener("touchmove", me.bind(null, ee), Qe) … [truncated]
+     function Ot(tt, pt, ht, Lt, At, bt) {
+       let Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const et = tt.Vr();
+       if (!bt && !(bt = tt.activeCamera) && !(bt = tt.cameraToUseForPointers)) return tt;
+       const kt = bt.viewport,
+         mt = et.getRenderHeight(),
+         {
+           x: Tt,
+           y: Ot,
+           width: rt,
+           height: ft
+         } = kt.toGlobal(et.getRenderWidth(), mt),
+         Kt = 1 / et.getHardwareScalingLevel();
+       return pt = pt * Kt - Tt, ht = ht * Kt - (mt - Ot - ft), At.update(pt, ht, rt, ft, Lt || Rt.c.IdentityReadOnly, Ut ? Rt.c.IdentityReadOnly : bt.getViewMatrix(), bt.getProjectionMatrix(), Gt), tt
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L85` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L489) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L85)

```diff
-       Qe.preventDefault(), we(Qe)
+       return "InstancedLinesMesh" === tt || "LinesMesh" === tt ? pt.intersectionThreshold : 0
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L89-L96` → after: `L493-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L493-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L493-L501) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L89-L96)

```diff
-       let Qe = !1;
-       for (let je = 0; je < ee.touches.length; ++je)
-         if (ee.touches[je].identifier === ie) {
-           Qe = !0;
-           break
-         } if (!Qe) {
-         const Qe = ee.changedTouches[0];
-         oe = Qe.clientX, Ke = Qe.clientY, ie = Qe.identifier
+       const pt = tt.getClassName();
+       if ("GreasedLineMesh" === pt) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const ht = tt.rawBoundingInfo;
+       return {
+         rawBoundingInfo: ht,
+         intersectionThreshold: ht ? qt(pt, tt) : 0
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L100-L101` → after: `L505-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L505-L507) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L100-L101)

```diff
-     function fe(ee, Qe) {
-       for (var je = Qe.changedTouches, le = 0; le < je.length; ++le) je[le].identifier === ie && (ie = null)
+     function It(tt, pt, ht, Lt, Rt) {
+       const At = tt(ht, pt.enableDistantPicking);
+       return At.intersectsSphere(Lt.Dkt, Rt) && At.intersectsBox(Lt.boundingBox, Rt) ? At : null
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L104-L108` → after: `L510-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L510-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L510-L548) · [Before (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L104-L108)

```diff
-     function Ne(ee, Qe, je) {
-       if (!ee.ignoreEvent(je)) try {
-         Ge(ee, je), Qe && je.isTrusted && !je.repeat && ee._keyStates[je.code] && te(ee, je.code)
-       } finally {
-         Be(je.code, Qe, ee, je)
+     function Qt(tt, pt, ht, Lt, At, bt) {
+       let Gt = null;
+       const et = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
+         mt = tt.cameraToUseForPointers || tt.activeCamera,
+         Tt = kt.internalPickerForMesh || Kt,
+         Ot = Tt === Kt;
+       for (let Ut = 0; Ut < tt.meshes.length; Ut++) {
+         const kt = tt.meshes[Ut];
+         if (ht) {
+           if (!ht(kt, -1)) continue
+         } else if (!kt.isEnabled() || !kt.isVisible || !kt.GK) continue;
+         const rt = et && kt.isWorldMatrixCameraDependent(),
+           ft = kt.computeWorldMatrix(rt, mt);
+         if (kt.hasThinInstances && kt.hAt) {
+           const tt = Tt(Gt, pt, kt, ft, !0, !0, bt);
+           if (tt) {
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L112-L117` → after: `L553-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L553-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L553-L572) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L112-L117)

```diff
-     function Pe(ee, Qe, je) {
-       if (!ee.ignoreEvent(je)) try {
-         Ge(ee, je), ge(ee, je, je.button, Qe)
-       } finally {
-         ! function(ee, Qe, je) {
-           if ("pointerId" in je)
+     function Yt(tt, pt, ht, Lt) {
+       if (!Ut.c) return null;
+       const At = [],
+         bt = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
+         Gt = tt.cameraToUseForPointers || tt.activeCamera,
+         et = kt.internalPickerForMesh || Kt,
+         mt = et === Kt;
+       for (let Ut = 0; Ut < tt.meshes.length; Ut++) {
+         const kt = tt.meshes[Ut];
+         if (ht) {
+           if (!ht(kt, -1)) continue
+         } else if (!kt.isEnabled() || !kt.isVisible || !kt.GK) continue;
+         const Tt = bt && kt.isWorldMatrixCameraDependent(),
+           Ot = kt.computeWorldMatrix(Tt, Gt);
+         if (kt.hasThinInstances && kt.hAt) {
+           if (et(null, pt, kt, Ot, !0, !0, Lt)) {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L119-L176` → after: `L574-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L574-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L574-L593) · [Before (L119-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L119-L176)

```diff
-               if (null !== ee._touches.currID) return;
-               ee._touches.currID = je.pointerId
-             } else {
-               if (ee._touches.currID !== je.pointerId) return;
-               ee._touches.currID = null
-             } var le = "button" in je ? je.button + 1 : 1;
-           Be("Mouse" + le, Qe, ee, je)
-         }(ee, Qe, je)
-       }
-     }
- 
-     function me(ee, Qe) {
-       var je = Qe.movementX || Qe.mozMovementX || 0,
-         le = Qe.movementY || Qe.mozMovementY || 0;
-       if (Qe.touches && 0 === (je | le)) {
-         var Me = function(ee) {
- ... (42 more removed lines; see GitHub link above)
+               const Gt = Rt.n.Matrix[0],
+                 Tt = Rt.n.Matrix[1],
+                 rt = Math.min(kt.LLt, Ut.length >> 4);
+               for (let ft = 0; ft < rt; ft++) {
+                 if (ht && !ht(kt, ft)) continue;
+                 Rt.c.FromArrayToRef(Ut, ft << 4, Gt), Gt.multiplyToRef(Ot, Tt);
+                 const rt = mt && tt ? It(pt, kt, Tt, tt, bt) : null;
+                 if (mt && tt && !rt) continue;
+                 const Kt = mt && rt ? it(null, kt, Tt, rt, !1, !1, Lt, !0) : et(null, pt, kt, Tt, !1, !1, Lt, !0);
+                 Kt && (Kt.thinInstanceIndex = ft, At.push(Kt))
+               }
+             }
+           }
+         } else {
+           const tt = et(null, pt, kt, Ot, !1, !1, Lt);
+           tt && At.push(tt)
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L178-L179` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L595-L598) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L178-L179)

```diff
-     function Se(ee, Qe) {
-       return !!ee[ve[Qe]] || ("AltRight" === Qe || "ControlLeft" === Qe) && "function" === typeof ee.getModifierState && !0 === ee.getModifierState("AltGraph")
+     function Bt(tt, pt, ht, Lt, At, bt) {
+       if (!Ut.c) return null;
+       const Gt = Qt(tt, (Lt => (tt._tempPickingRay || (tt._tempPickingRay = mt.Zero()), Ot(tt, pt, ht, Lt, tt._tempPickingRay, bt || null), tt._tempPickingRay)), Lt, At, !0);
+       return Gt && (Gt.ray = Tt(tt, pt, ht, Rt.c.Identity(), bt || null)), Gt
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L182-L193` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L601-L603) · [Before (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L182-L193)

```diff
-     function he(ee, Qe) {
-       for (var je in ee._modifiersHeldThroughBlur = {}, ve) ee._keyStates[je] && (ee._modifiersHeldThroughBlur[je] = !0);
-       Qe && Qe.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (ee) {
-           return !0
-         }
-       }() && (clearTimeout(ee._blurRelease), ee._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var Qe in ee._modifiersHeldThroughBlur = {}, ee._keyStates) ee._keyStates[Qe] && !/^Mouse\d/.test(Qe) && te(ee, Qe)
-       }), 160))
+     function Dt(tt, pt, ht, Lt, At, bt, Ut) {
+       const Gt = Qt(tt, ((Lt, Rt) => (tt._tempPickingRay || (tt._tempPickingRay = mt.Zero()), Ot(tt, pt, ht, Lt, tt._tempPickingRay, bt || null, !1, Rt), tt._tempPickingRay)), Lt, At, !1, Ut);
+       return Gt && (Gt.ray = Tt(tt, pt, ht, Rt.c.Identity(), bt || null)), Gt
```

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L196-L199` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L606-L608) · [Before (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L196-L199)

```diff
-     function Ge(ee, Qe) {
-       var je = ee._modifiersHeldThroughBlur;
-       if (je && Qe.isTrusted && document.hasFocus())
-         for (var le in je) delete je[le], ee._keyStates[le] && le !== Qe.code && (Se(Qe, le) || te(ee, le))
+     function Mt(tt, pt, ht, Lt, At) {
+       const bt = Qt(tt, (ht => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = Rt.c.Identity()), ht.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = mt.Zero()), mt.TransformToRef(pt, tt._pickWithRayInverseMatrix … [truncated]
+       return bt && (bt.ray = pt), bt
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L202-L203` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L611-L612) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L202-L203)

```diff
-     function Fe(ee) {
-       return 1 === ee ? 4 : 2 === ee ? 2 : 1 << ee
+     function Ct(tt, pt, ht, Lt, Rt, At) {
+       return Yt(tt, (Lt => Tt(tt, pt, ht, Lt, Rt || null)), Lt, At)
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L207-L213` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L616) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L207-L213)

```diff
-       var Me = Qe.isTrusted && "number" === typeof Qe.buttons,
-         ae = ee._maskedPresses || (ee._maskedPresses = {});
-       if (le && (ae["Mouse" + (je + 1)] = Me && 0 !== (Qe.buttons & Fe(je))), Me && (-1 === je && 0 !== Qe.buttons && (ee._wheelButtonsReported = !0), -1 !== je || ee._wheelButtonsReported))
-         for (var Re = 0; Re < 5; Re++) {
-           var ne = "Mouse" + (Re + 1);
-           Re === je || !ae[ne] || !ee._keyStates[ne] || Qe.buttons & Fe(Re) || (ae[ne] = !1, te(ee, ne))
-         }
+       return Yt(tt, (ht => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = Rt.c.Identity()), ht.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = mt.Zero()), mt.TransformToRef(pt, tt._pickWithRayInverseMatrix, tt … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L217-L247` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L620-L627) · [Before (L217-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L217-L247)

```diff
-       const je = {
-           code: Qe,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         le = Me;
-       Me = je;
-       try {
-         Be(Qe, !1, ee, je)
-       } finally {
-         Me = le
-       }
-     }
- 
-     function Be(ee, Qe, je, le) {
-       var Me = je._keyBindmap[ee];
- ... (15 more removed lines; see GitHub link above)
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         Lt = arguments.length > 3 ? arguments[3] : void 0,
+         At = arguments.length > 4 ? arguments[4] : void 0;
+       Lt || (Lt = tt.getWorldMatrix()), pt.length = ht, At ? pt.origin.Jw(At) : pt.origin.Jw(tt.position);
+       const bt = Rt.n.ar[2];
+       bt.set(0, 0, tt._scene.useRightHandedSystem ? -1 : 1);
+       const Ut = Rt.n.ar[3];
+       return Rt.s.TransformNormalToRef(bt, Lt, Ut), Rt.s.NormalizeToRef(Ut, pt.direction), pt
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L251` → after: `L631-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L631-L640) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L251)

```diff
-       return ee ? !Qe : Qe
+       pt && (pt.prototype.getForwardRay = function() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
+           pt = arguments.length > 1 ? arguments[1] : void 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0;
+         return lt(this, new mt(Rt.s.Zero(), Rt.s.Zero(), tt), tt, pt, ht)
+       }, pt.prototype.getForwardRayToRef = function(tt) {
+         return lt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
+       }), tt && (et.c._IsPickingAvailable = !0, tt.prototype.createPickingRay = function(tt, pt, ht, Lt) {
+         return Tt(this, tt, pt, ht, Lt, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L254-L261` → after: `L644-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L644-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L644-L925) · [Before (L254-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L254-L261)

```diff
-   43007: (ee, Qe, je) => {
-     function le(ee, Qe, je, le, Me) {
-       var ae = {};
-       return Object.keys(le).forEach((function(ee) {
-         ae[ee] = le[ee]
-       })), ae.enumerable = !!ae.enumerable, ae.configurable = !!ae.configurable, ("value" in ae || ae.initializer) && (ae.writable = !0), ae = je.slice().reverse().reduce((function(je, le) {
-         return le(ee, Qe, je) || je
-       }), ae), Me && void 0 !== ae.initializer && (ae.value = ae.initializer ? ae.initializer.call(Me) : void 0, ae.initializer = void 0), void 0 === ae.initializer && (Object.defineProperty(ee, Qe, ae), ae = null), ae
+   57720: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At.B
+     });
+     var Lt = ht(44923),
+       Rt = ht(45044),
+       At = ht(57729);
+     let bt = !1;
+     bt || (bt = !0, (0, At.c)(Lt.g, Rt.c), Lt.g.prototype.createPickingRayToRef = function(tt, pt, ht, Lt, Rt) {
+       let bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, At.k)(this, tt, pt, ht, Lt, Rt, bt, Ut)
+     }, Lt.g.prototype.createPickingRayInCameraSpace = function(tt, pt, ht) {
+       return (0, At.h)(this, tt, pt, ht)
+     }, Lt.g.prototype.createPickingRayInCameraSpaceToRef = function(tt, pt, ht, Lt) {
+       return (0, At.g)(this, tt, pt, ht, Lt)
+ ... (266 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L265` → after: `L953-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L953-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L953-L998) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L265)

```diff
-     })
+     });
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(42956);
+     class bt {
+       constructor() {
+         this.direction1 = new Lt.s(0, 1, 0), this.direction2 = new Lt.s(0, 1, 0), this.minEmitBox = new Lt.s(-.5, -.5, -.5), this.maxEmitBox = new Lt.s(.5, .5, .5)
+       }
+       startDirectionFunction(tt, pt, ht, At) {
+         const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
+           Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
+           Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
+         if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
+         Lt.s.TransformNormalFromFloatsToRef(bt, Ut, Gt, tt, pt)
+       }
+       startPositionFunction(tt, pt, ht, At) {
+ ... (30 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L267-L274` → after: `L1000-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1000-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L1000-L1092) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L267-L274)

```diff
-   43004: (ee, Qe, je) => {
-     function le(ee, Qe, je, le) {
-       je && Object.defineProperty(ee, Qe, {
-         enumerable: je.enumerable,
-         configurable: je.configurable,
-         writable: je.writable,
-         value: je.initializer ? je.initializer.call(le) : void 0
-       })
+   42951: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       c: () => bt
+     });
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(42956);
+     class bt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = tt, this.height = pt, this.radiusRange = ht, this.directionRandomizer = Rt, this._tempVector = Lt.s.Zero()
+       }
+ ... (77 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L278` → after: `L1098-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1098-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/315.js#L1098-L4594) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/315.js#L278)

```diff
-     })
+     });
+     var Lt = ht(43006),
+       Rt = ht(41258),
+       At = ht(41225),
+       bt = ht(44980),
+       Ut = ht(57758),
+       Gt = ht(41251),
+       et = ht(45103),
+       kt = ht(41329),
+       mt = ht(43015),
+       Tt = ht(42956),
+       Ot = ht(41267);
+     class rt {
+       constructor() {
+         this.direction1 = new At.s(0, 1, 0), this.direction2 = new At.s(0, 1, 0)
+       }
+ ... (3481 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   45284: (ee, Qe, je) => {
+   45888: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/316.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/316.js#L7-L8)

```diff
-       g: () => re,
-       i: () => Ke
+       i: () => kt,
+       l: () => et
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L89` → after: `L10-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L10-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/316.js#L10-L294) · [Before (L10-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/316.js#L10-L89)

```diff
-     var le = je(43018),
-       Me = je(2388),
-       ae = je(1529),
-       Re = je(45057),
-       ne = je(45066),
-       Ye = je(45080);
-     const re = new le.b;
-     let oe = {};
- 
-     function Ke(ee) {
-       return oe[ee]
-     }
-     const ie = new ae.b;
- 
-     function Ae(ee) {
-       return ie.add(ee)
- ... (64 more removed lines; see GitHub link above)
+     var Lt, Rt = ht(41267),
+       At = ht(41225);
+     ! function(tt) {
+       tt[tt.CW = 0] = "CW", tt[tt.CCW = 1] = "CCW"
+     }(Lt || (Lt = {}));
+     class bt {
+       static Interpolate(tt, pt, ht, Lt, Rt) {
+         if (0 === tt) return 0;
+         const At = 1 - 3 * Lt + 3 * pt,
+           bt = 3 * Lt - 6 * pt,
+           Ut = 3 * pt;
+         let Gt = tt;
+         for (let et = 0; et < 5; et++) {
+           const pt = Gt * Gt;
+           Gt -= (At * (pt * Gt) + bt * pt + Ut * Gt - tt) * (1 / (3 * At * pt + 2 * bt * Gt + Ut)), Gt = Math.min(1, Math.max(0, Gt))
+         }
+ ... (269 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L91-L222` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/316.js#L296) · [Before (L91-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/316.js#L91-L222)

```diff
-   58374: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       packetTapSource: () => ie
-     });
-     var le = je(2407),
-       Me = je(45026),
-       ae = je(6823),
-       Re = je(45284),
-       ne = je(39735),
-       Ye = je(20),
-       re = je(6834);
- 
-     function oe(ee) {
-       const Qe = ee.host(),
-         je = [],
-         le = [NaN, NaN, NaN];
- ... (116 more removed lines; see GitHub link above)
+   42956: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L226-L282` → after: `L300-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L300-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/316.js#L300-L408) · [Before (L226-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/316.js#L226-L282)

```diff
-     class le {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ee) {
-         const Qe = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const le of ee.Ye) {
-           let ee = this.members.get(le.oe);
-           if (ee || (ee = {
-               name: null,
-               settings: {}
-             }, this.members.set(le.oe, ee), Qe.added.push(le.oe)), null !== le.Ke && (ee.name = le.Ke), null !== le.ie || le.Ae.length > 0) {
- ... (41 more removed lines; see GitHub link above)
+     var Lt = ht(42964);
+     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
+       ...tt
+     } : null : tt.clone(pt) : null;
+     class At {
+       static DeepCopy(tt, pt, ht, At) {
+         let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Ut = function(tt) {
+           const pt = [];
+           do {
+             const ht = Object.getOwnPropertyNames(tt);
+             for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
+           } while (tt = Object.getPrototypeOf(tt));
+           return pt
+         }(tt);
+         for (const et of Ut) {
+ ... (93 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L6` → after: `L4-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L4-L70) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L4-L6)

```diff
-   43765: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       default: () => vQ
+   43107: (tt, pt, ht) => {
+     var Lt = {
+       "./cape_cow_cream.png": 30747,
+       "./cape_cow_normal.png": 30755,
+       "./cape_creator_level1.png": 30758,
+       "./cape_creator_level2.png": 30763,
+       "./cape_creator_level3.png": 30770,
+       "./cape_gift.png": 30775,
+       "./cape_none.png": 30779,
+       "./cape_pig.png": 30788,
+       "./cape_sheep.png": 30792,
+       "./cape_super.png": 30800,
+       "./cape_super_inverted.png": 30806,
+       "./cape_youtuber.png": 30814
+     };
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L9` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L72) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L8-L9)

```diff
-     const le = 2.5,
-       Me = 1500,
+     const Lt = 130,
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L29` → after: `L74-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L74-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L74-L224) · [Before (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L11-L29)

```diff
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var Re = je(69),
-       ne = je(3916),
-       Ye = je(1315),
-       re = je.n(Ye),
-       oe = je(40440),
-       Ke = je(1412),
-       ie = je(1765);
- 
-     function Ae(ee, Qe) {
-       (0, Re.useLayoutEffect)((() => {
-         if (!Qe) return;
- ... (3 more removed lines; see GitHub link above)
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+           hat_13_6: 148,
+           hat_14_0: 170,
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L31-L42` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L226-L238) · [Before (L31-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L31-L42)

```diff
-       }), [ee, Qe])
-     }
-     var we = je(40467),
-       fe = je(28);
-     const Ne = "fortsRoundChanged",
-       Pe = "fortsSelfChanged",
-       me = "fortsToastChanged",
-       pe = "fortsMarkersChanged",
-       ce = "fortsRoundEndChanged",
-       ve = "fortsFrozenByChanged",
-       Se = "fortsItemChanged",
-       he = "fortsBoardChanged";
+       }
+   },
+   43507: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Ut,
+       f: () => et,
+       i: () => Gt,
+       m: () => mt
+     });
+     var Lt = ht(131),
+       Rt = ht(2945),
+       At = ht(43514);
+     const bt = ["hat", "head"];
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L45-L70` → after: `L241-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L241-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L241-L249) · [Before (L45-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L45-L70)

```diff
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
-           intro: null
- ... (10 more removed lines; see GitHub link above)
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = tt, this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           moving: !1,
+           clip: void 0
+         }, this.sK = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L72-L78` → after: `L251-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L251-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L251-L284) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L72-L78)

```diff
-       receiveRound(ee) {
-         let Qe = "round" === ee[0] && "starting" !== ee[5] ? performance.now() + ee[4] : 0;
-         const je = this.round.endsAt;
-         0 !== Qe && 0 !== je && Math.abs(Qe - je) < 1e3 && (Qe = je), this.round = {
-           wire: ee,
-           endsAt: Qe
-         }, "round" === ee[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), fe.i.iK(Ne, this.round, !0)
+       step(tt) {
+         var pt;
+         const {
+           feet: ht,
+           heading: Lt,
+           tuning: Rt
+         } = tt, At = Math.min(Math.max(tt.dt, 0), .1), {
+           pose: bt,
+           sK: Ut,
+           target: et
+         } = this;
+         if (this.started && At > 0) {
+           const tt = Math.hypot(ht[0] - this.lastFeet[0], ht[1] - this.lastFeet[1], ht[2] - this.lastFeet[2]);
+           this.speed += (tt / At - this.speed) * Math.min(At / .15, 1)
+         }
+         this.lastFeet[0] = ht[0], this.lastFeet[1] = ht[1], this.lastFeet[2] = ht[2];
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L80-L93` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L286-L287) · [Before (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L80-L93)

```diff
-       receiveSelf(ee) {
-         let [Qe, je, le, Me, ae, Re, ne] = ee;
-         const Ye = performance.now(),
-           re = this.self.frozenEndsAt > Ye;
-         this.self = {
-           reloadEndsAt: Ye + Qe,
-           reloadMs: Math.max(1, je),
-           frozenEndsAt: le > 0 ? Ye + le : 0,
-           frozenMs: le > 0 ? re ? this.self.frozenMs : le : 1,
-           thawing: Me,
-           protectedEndsAt: ae > 0 ? Ye + ae : 0,
-           frost: Re,
-           frostMax: Math.max(1, ne)
-         }, fe.i.iK(Pe, this.self, !0)
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L95-L103` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L289-L290) · [Before (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L95-L103)

```diff
-       receiveToast(ee) {
-         this.toasts = {
-           ...this.toasts,
-           [ee[0]]: {
-             wire: ee,
-             key: ++this.toastKey,
-             until: performance.now() + ee[4]
-           }
-         }, fe.i.iK(me, this.toasts, !0)
+       tricking(tt) {
+         return void 0 !== tt.trick && this.trickS < tt.trick.lengthS
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L105-L106` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L292-L298) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L105-L106)

```diff
-       receiveMarkers(ee) {
-         this.markers = ee, this.markersAt = performance.now(), fe.i.iK(pe, this.markers, !0)
+       stepTrick(tt, pt, ht) {
+         var Lt;
+         this.trickS += ht;
+         const {
+           trick: Rt
+         } = tt;
+         Rt && void 0 !== (null === (Lt = tt.clips) || void 0 === Lt ? void 0 : Lt.trick) && pt && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Rt)), this.untilTrickS -= ht, this.untilTrickS <= 0 && !this.tricking(tt) && (this.trickS = 0, this.untilTrickS = … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L108-L114` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L300-L305) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L108-L114)

```diff
-       receiveRoundEnd(ee) {
-         const Qe = "roundEnd" === ee[0] ? performance.now() + ee[6] : 0;
-         this.roundEnd = {
-           wire: ee,
-           key: this.roundEnd.key + 1,
-           nextAt: Qe
-         }, fe.i.iK(ce, this.roundEnd, !0)
+       trickGap(tt) {
+         let {
+           minGapS: pt,
+           maxGapS: ht
+         } = tt;
+         return pt + (ht - pt) * this.random()
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L116-L123` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L307-L308) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L116-L123)

```diff
-       receiveItem(ee) {
-         let [Qe, je, le, Me] = ee;
-         this.item = {
-           item: Qe,
-           charges: je,
-           endsAt: performance.now() + le,
-           ms: Math.max(1, Me)
-         }, fe.i.iK(Se, this.item, !0)
+       zh(tt, pt) {
+         return "perched" === tt ? this.perchLocked ? "perch" : "land" : this.tricking(pt) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 12. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L125-L126` → after: `L310-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L310-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L310-L322) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L125-L126)

```diff
-       receiveBoard(ee) {
-         this.board = ee, fe.i.iK(he, this.board, !0)
+     }
+ 
+     function Gt(tt, pt) {
+       return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * pt)
+     }
+ 
+     function et(tt, pt) {
+       let ht = At.g;
+       for (const Ut of bt) {
+         const bt = tt[Ut];
+         if (void 0 === bt) continue;
+         const Gt = (0, Lt.b)(At.c[Ut], bt);
+         void 0 !== Gt && Gt > ht && !kt((0, Lt.b)(Rt.d[Ut], bt), pt) && (ht = Gt)
```

#### 13. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L128-L129` → after: `L324-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L324-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L324-L453) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L128-L129)

```diff
-       receiveFrozenBy(ee) {
-         this.frozenBy = ee, fe.i.iK(ve, this.frozenBy, !0)
+       return (ht - At.g) / 64
+     }
+ 
+     function kt(tt, pt) {
+       var ht;
+       const Lt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.attachments) && void 0 !== ht ? ht : [];
+       return Lt.length > 0 && Lt.every((tt => {
+         var ht, Lt;
+         return null !== (ht = null === (Lt = tt.hideOnArmourPartsEquip) || void 0 === Lt ? void 0 : Lt.some(pt)) && void 0 !== ht && ht
+       }))
+     }
+ 
+     function mt(tt, pt, ht, Lt, Rt) {
+       const [At, bt, Ut] = ht;
+       tt[0] = pt[0] + At * Rt + Ut * Lt, tt[1] = pt[1] + bt, tt[2] = pt[2] - At * Lt + Ut * Rt
+     }
+ ... (114 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L132` → after: `L456-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L456-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L456-L469) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L132)

```diff
-     var Fe = je(1515);
+ 
+     function Qt() {
+       return Promise.all([ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(337), ht.e(331), ht.e(332), ht.e(315), ht.e(0)]).then((() => ht(57714)))
+     }
+     async function Yt() {
+       return (await Qt()).createSceneParticleSystem
+     }
+     async function Bt() {
+       Promise.all([ht.e(328), ht.e(670)]).then((() => ht(57806))).then((tt => {
+         tt.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [tt, pt] = await Promise.all([Qt(), Promise.all([ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(337), ht.e(331), ht.e(332), ht.e(315), ht.e(0)]).then((() => ht(57821))), Promise.all([ht.e(328), ht.e(3 … [truncated]
+       return (0, Ut.h)(pt.SkyMaterial), tt.default
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L135-L161` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L472) · [Before (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L135-L161)

```diff
-       let {
-         className: Qe
-       } = ee;
-       return (0, Fe.jsx)("svg", {
-         className: Qe,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, Fe.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((ee => (0, Fe.jsxs)("g", {
-             transform: `rotate(${ee})`,
-             children: [(0, Fe.jsx)("line", {
-               x1: "0",
- ... (11 more removed lines; see GitHub link above)
+       return "lite" === (0, bt.m)((0, bt.l)(tt, !1)).choice && (0, Tt.getWebGpuSupported)() && !rt.g.getItem(it.G)
```

#### 16. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L165-L208` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L476-L478) · [Before (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L165-L208)

```diff
-       let {
-         className: Qe
-       } = ee;
-       return (0, Fe.jsxs)("svg", {
-         className: Qe,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, Fe.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, Fe.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
-           r: "5",
- ... (28 more removed lines; see GitHub link above)
+       Dt(tt) || Bt().catch((tt => {
+         console.warn("Failed to prefetch noa's Babylon backend.", tt)
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L212-L241` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L482-L486) · [Before (L212-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L212-L241)

```diff
-       let {
-         className: Qe
-       } = ee;
-       return (0, Fe.jsxs)("svg", {
-         className: Qe,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, Fe.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, Fe.jsx)("rect", {
-           x: "2",
-           y: "6",
- ... (14 more removed lines; see GitHub link above)
+       (0, Kt.g)((() => {
+         Dt(tt) ? (0, At.q)().load().catch((tt => {
+           console.warn("Failed to prefetch the Lite renderer.", tt)
+         })) : Mt(tt)
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L245-L259` → after: `L499-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L499-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L499-L542) · [Before (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L245-L259)

```diff
-       let {
-         className: Qe
-       } = ee;
-       return (0, Fe.jsx)("svg", {
-         className: Qe,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Fe.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
+       var pt;
+       return null !== (pt = tt.parentElement) && void 0 !== pt ? pt : tt
+     }
+ 
+     function Ut(tt, pt) {
+       if (tt.clientWidth <= 0 || tt.clientHeight <= 0 || Rt.b.isHeld()) return null;
+       const ht = (0, At.n)(),
+         [bt, Ut] = pt.size(ht);
+       return (0, At.t)(bt, Ut, ht, Lt.b.get("clientEscMenuOptions").pixelScale)
+     }
+   },
+   43183: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Lt,
+       e: () => Rt
+     });
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L261-L539` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L544-L553) · [Before (L261-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L261-L539)

```diff
-     const Le = {
-       gift: {
-         Icon: Be,
-         fill: "Gold"
-       },
-       crate: {
-         Icon: function(ee) {
-           let {
-             className: Qe
-           } = ee;
-           return (0, Fe.jsxs)("svg", {
-             className: Qe,
-             viewBox: "0 0 24 24",
-             "aria-hidden": !0,
-             children: [(0, Fe.jsx)("rect", {
-               x: "3",
- ... (263 more removed lines; see GitHub link above)
+ 
+     function kt(tt, pt) {
+       return null !== tt && void 0 !== tt ? tt : pt
+     }
+ 
+     function mt(tt, pt, ht) {
+       return pt && !ht ? Math.max(1, tt / Gt) : 1
+     }
+     const Tt = new WeakMap,
+       Ot = [0, 0, 0];
```

#### 20. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L542-L546` → after: `L556-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L556-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L556-L612) · [Before (L542-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L542-L546)

```diff
-       let {
-         icon: Qe,
-         className: je
-       } = ee;
-       if (!Qe || !(Qe in Le)) return null;
+       const pt = tt.camera,
+         ht = Math.min(pt.Jtt, pt.ept),
+         Lt = 0 !== ht ? pt.Kpt() : tt.fC.Ett(pt.ctt).ipt,
+         Rt = ht * tt.bloxd.Ipt(tt.LJ),
+         bt = pt.lpt();
+       for (let At = 0; At < 3; At++) Ot[At] = Lt[At] - bt[At] * Rt;
+       return (0, At.c)(pt, pt.heading, pt.pitch, 0 !== ht, tt.Wm.vpt().Zpt, Ot), Ot
+     }
+ 
+     function ft(tt, pt, ht, Rt) {
+       const At = tt.fC.NRt(ht),
+         bt = At.offset;
+       bt[0] = bt[1] = bt[2] = 0;
+       const Ut = tt.fC.NRt(pt);
+       if (Rt || !Ut || !At.mesh.isEnabled() || !At.mesh.isVisible) return 1;
+       const Gt = tt.fC.Ett(ht).ipt,
+ ... (41 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L548-L554` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L614-L617) · [Before (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L548-L554)

```diff
-         Icon: le,
-         fill: Me
-       } = Le[Qe];
-       return (0, Fe.jsx)("div", {
-         className: `FortsBadge Fill-${Me}${je?` ${je}`:""}`,
-         children: (0, Fe.jsx)(le, {})
-       })
+         mesh: ht,
+         offset: Lt
+       } = tt.fC.NRt(pt), At = tt.fC.Ett(pt).ipt, bt = At[0] + Lt[0], Ut = At[1] + Lt[1], Gt = At[2] + Lt[2];
+       (0, Rt.n)(ht, bt, Ut, Gt)
```

#### 22. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L556` → after: `L619-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L619-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L619-L628) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L556)

```diff
-     var Ue = je(37294);
+   },
+   43098: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Tt
+     });
+     var Lt = ht(41340),
+       Rt = ht(41463),
+       At = ht(41439),
+       bt = ht(41356),
+       Ut = ht(41342);
```

#### 23. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L559-L580` → after: `L631-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L631-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L631-L652) · [Before (L559-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L559-L580)

```diff
-       const [Qe, je] = (0, Re.useState)(null);
-       return (0, Re.useLayoutEffect)((() => {
-         if (!ee) return;
-         const Qe = [Ue.g, Ue.j].map((ee => document.querySelector(`.${ee}`))).filter((ee => null !== ee)),
-           le = () => {
-             const le = ee.getBoundingClientRect();
-             let Me = null;
-             for (const ee of Qe) {
-               const Qe = ee.getBoundingClientRect();
-               var ae;
-               if (Qe.width > 0 && le.left < Qe.right + Ue.d && le.right > Qe.left - Ue.d) Me = Math.max(null !== (ae = Me) && void 0 !== ae ? ae : 0, Math.ceil(Qe.bottom) + Ue.d / 2)
-             }
-             je(Me)
-           };
-         le();
-         const Me = new ResizeObserver(le);
- ... (6 more removed lines; see GitHub link above)
+       return `\n\t\t\t\t${(0,Ut.o)(tt,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, Ut.s)(tt, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, Ut.s)(tt, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, Ut.h)(tt, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
+     }
+ 
+     function et(tt, pt) {
+       let ht = (0, Ut.xb)(tt, "skele" + (pt - 1));
+       for (let Rt = pt - 2; Rt >= 0; Rt--) ht = (0, Ut.kb)(tt, `boneIdx == ${Rt}`, (0, Ut.xb)(tt, `skele${Rt}`), ht);
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L583-L585` → after: `L655-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L655-L660) · [Before (L583-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L583-L585)

```diff
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
+         x: 0,
+         y: 0,
+         z: 0,
+         Gm(tt, pt) {
+           return this.x = tt[pt], this.y = tt[pt + 1], this.z = tt[pt + 2], this
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L588-L590` → after: `L663-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L663-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L663-L682) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L588-L590)

```diff
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (tt, pt) => ({
+           ...(0, Lt.b)("CAPE"),
+           BLOXD_CAPE_BONES: `${tt}`,
+           BLOXD_CAPE_MAX_Y: (0, Rt.rb)(pt)
+         }),
+         getUniforms(tt) {
+           return (0, At.b)(function(tt) {
+             const pt = [];
+             for (let ht = 0; ht < tt; ht++) pt.push({
+               name: `skele${ht}`,
+               type: "highp vec3"
+             });
+             return pt
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L592-L594` → after: `L684-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L684-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L684-L692) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L592-L594)

```diff
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
+         uniformsVersion() {
+           return this.bonesVersion
+         },
+         getCustomCode(tt, pt) {
+           return "vertex" !== tt ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: Gt(pt),
+             CUSTOM_VERTEX_UPDATE_POSITION: et(pt, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: kt(pt)
+           }
```

#### 27. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L599-L653` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L752) · [Before (L599-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L599-L653)

```diff
-       let {
-         toast: Qe,
-         team: je
-       } = ee;
-       const {
-         t: le
-       } = (0, Ke.F)(), Me = function(ee) {
-         const [, Qe] = (0, Re.useState)(0);
-         return (0, Re.useEffect)((() => {
-           const je = ee ? ee.until - performance.now() : 0;
-           if (je <= 0) return;
-           const le = window.setTimeout((() => {
-             Qe((ee => ee + 1))
-           }), je);
-           return () => {
-             window.clearTimeout(le)
- ... (39 more removed lines; see GitHub link above)
+       bt = tt
```

#### 28. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L657-L669` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L756-L757) · [Before (L657-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L657-L669)

```diff
-       let {
-         icon: Qe,
-         text: je
-       } = ee;
-       return (0, Fe.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, Fe.jsx)(Te, {
-           icon: Qe,
-           className: "FortsStepBadge"
-         }), (0, Fe.jsx)("span", {
-           children: je
-         })]
-       })
+       if (!bt) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new bt("sky", tt)
```

#### 29. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L671-L701` → after: `L759-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L759-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L759-L861) · [Before (L671-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L671-L701)

```diff
-     const Ie = (0, Re.memo)((function(ee) {
-       let {
-         store: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, Ke.F)(), le = (0, ie.f)(ce, Qe.roundEnd), Me = Math.max(0, Math.ceil((0, we.f)(le.nextAt))), ae = "roundEnd" === le.wire[0];
-       if (Ae("FortsStateRoundOver", ae), !ae) return null;
-       const [, Re, ne, Ye, oe, fe, , Ne] = le.wire;
-       return (0, Fe.jsxs)("div", {
-         className: re()("FortsRoundEnd", `Result-${Re}`, ne && `Winner-${ne}`),
-         children: [(0, Fe.jsx)("div", {
-           className: "FortsRibbonWrap",
-           children: (0, Fe.jsx)("div", {
-             className: "FortsRibbon",
-             children: (0, Fe.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+ 
+     function et(tt, pt, ht) {
+       if (!(0, Lt.h)(tt)) return void tt.material.forceCompilation(tt, pt);
+       const bt = () => {
+         if (tt.mF()) return void At.delete(tt);
+         const Lt = (0, Rt.$)(tt.material);
+         if (![null === Lt || void 0 === Lt ? void 0 : Lt.diffuseTexture, null === Lt || void 0 === Lt ? void 0 : Lt.opacityTexture, null === Lt || void 0 === Lt ? void 0 : Lt.emissiveTexture, null === Lt || void 0 === Lt ? void 0 : Lt.reflectionTexture].every((tt => !tt || ht.pre … [truncated]
+         At.delete(tt), pt()
+       };
+       bt()
+     }
+   },
+   43160: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => yt,
+       f: () => pp,
+ ... (87 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L703` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L863-L864) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L703)

```diff
-                 width: Ye / oe * 100 + "%"
+                 fontSize: null !== (bt = null === Lt || void 0 === Lt ? void 0 : Lt.fontSize) && void 0 !== bt ? bt : `${pt}px`,
+                 opacity: null === Lt || void 0 === Lt ? void 0 : Lt.opacity
```

#### 31. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L705` → after: `L866-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L866-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L866-L891) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L705)

```diff
-             }), (0, Fe.jsx)("b", {
+             }]
+           }
+           const Lt = (0, lt.u)(tt.action, Xt.b.get("isTouchScreen")),
+             Rt = (0, lt.q)(tt.action);
+           null === Lt && null === Rt && console.warn(`No key binding found for action: ${tt.action}`), tt = {
+             str: null !== Lt && void 0 !== Lt ? Lt : (0, lt.n)(Rt),
+             style: tt.style
+           }
+         }
+         let Ut;
+         return Ut = "string" !== typeof tt && "str" in tt ? tt : {
+             str: tt
+           }, null !== (ht = Ut.style) && void 0 !== ht && ht.fontSize ? Ut.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Ut.style ? Ut.style.fontSize = `${pt}px` : Ut.style = {
+             fontSize: `${pt}px`
+           },
+           function(tt) {
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L707` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L893-L894) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L707)

```diff
-                 left: Ye / oe * 100 + "%"
+                 fontSize: tt.style.fontSize,
+                 opacity: tt.style.opacity
```

#### 33. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L709-L746` → after: `L896-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L896-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L896-L899) · [Before (L709-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L709-L746)

```diff
-             })]
-           }), (0, Fe.jsx)(te, {
-             className: "FortsRoundEndCrest Snow"
-           })]
-         }), fe.length > 0 && (0, Fe.jsx)("div", {
-           className: "FortsAwards",
-           children: fe.map((ee => {
-             let [Qe, le, Me, ae] = ee;
-             return (0, Fe.jsxs)("div", {
-               className: re()("FortsAward", `Team-${ae}`),
-               children: [(0, Fe.jsx)("div", {
-                 className: "FortsAwardTitle",
-                 children: je(We[Qe].title)
-               }), (0, Fe.jsx)("div", {
-                 className: re()("FortsAwardName", {
-                   Long: le.length > 14
- ... (22 more removed lines; see GitHub link above)
+             }))
+           }(Ut)
+       }))
+     }
```

#### 34. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L749-L783` → after: `L902-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L902-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L902-L906) · [Before (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L749-L783)

```diff
-       let {
-         store: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, Ke.F)(), [le, Me] = (0, ie.f)(he, Qe.board);
-       return le || 0 !== Me.length ? (0, Fe.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [le && (0, Fe.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [je("snowballFortsHud:nextMapLabel"), (0, Fe.jsx)("b", {
-             children: le
-           })]
-         }), Me.length > 0 && (0, Fe.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, Fe.jsx)(ze, {
- ... (19 more removed lines; see GitHub link above)
+       const pt = Object.keys(tt).length;
+       return {
+         width: yt.EFFECT_ICON_SIZE * pt,
+         height: pt > 0 ? yt.EFFECT_ICON_SIZE : 0
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L799-L839` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L910) · [Before (L799-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L799-L839)

```diff
-       let {
-         store: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, Ke.F)(), le = (0, ie.f)(Se, Qe.item), Me = (0, we.f)(le.endsAt);
-       if (!le.item || Me <= 0) return null;
-       const Re = ae[le.item];
-       return (0, Fe.jsxs)("div", {
-         className: re()("FortsItemChip", `Item-${le.item}`),
-         children: [(0, Fe.jsx)(Te, {
-           icon: le.item,
-           className: "FortsItemBadge"
-         }), (0, Fe.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, Fe.jsxs)("div", {
- ... (25 more removed lines; see GitHub link above)
+       return tt && void 0 !== tt.str
```

#### 36. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L871-L916` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L914) · [Before (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L871-L916)

```diff
-       let {
-         store: Qe,
-         reticle: je,
-         markers: le
-       } = ee;
-       const Me = (0, ie.f)(Ne, Qe.round),
-         ae = (0, ie.f)(Pe, Qe.self),
-         Re = (0, ie.f)(me, Qe.toasts),
-         ne = (0, ie.f)(pe, Qe.markers),
-         Ye = (0, ie.f)(ve, Qe.frozenBy),
-         re = "roundEnd" === (0, ie.f)(ce, Qe.roundEnd).wire[0],
-         Ke = "round" === Me.wire[0] ? Me.wire[1] : null;
-       return (0, Fe.jsxs)(Fe.Fragment, {
-         children: [(0, Fe.jsx)(eQ, {
-           wire: ne,
-           markers: le
- ... (30 more removed lines; see GitHub link above)
+       return tt && "object" === typeof tt && "icon" in tt && !("mainRGB" in tt)
```

#### 37. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L983-L1006` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L918) · [Before (L983-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L983-L1006)

```diff
-       let {
-         round: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, Ke.F)(), le = Math.max(0, Math.ceil((0, we.f)(Qe.endsAt)));
-       if ("round" !== Qe.wire[0]) return null;
-       const Me = Qe.wire[5],
-         ae = "starting" === Me ? Math.ceil(Qe.wire[4] / 1e3) : le;
-       return (0, Fe.jsxs)("div", {
-         className: re()("FortsClock", {
-           Urgent: "starting" !== Me && le <= 10
-         }),
-         children: ["blizzard" === Me && (0, Fe.jsx)("span", {
-           className: "FortsClockTag",
-           children: je("snowballFortsHud:blizzard")
- ... (8 more removed lines; see GitHub link above)
+       return tt && "object" === typeof tt && "mainRGB" in tt
```

#### 38. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1043-L1069` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L922-L924) · [Before (L1043-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1043-L1069)

```diff
-       let {
-         self: Qe
-       } = ee;
-       const {
-         frost: je,
-         frostMax: le,
-         frozenEndsAt: Me
-       } = Qe;
-       return je <= 0 || 0 !== Me ? null : (0, Fe.jsxs)(Fe.Fragment, {
-         children: [(0, Fe.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: je / le
-           }
-         }), (0, Fe.jsx)("div", {
-           className: re()("FortsFrostBar", {
- ... (11 more removed lines; see GitHub link above)
+       var pt, ht;
+       const Lt = null !== (pt = Vt(tt) ? null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize : void 0) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
+       return Nt.text(Number(Lt.replace("px", "")))
```

#### 39. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1073-L1125` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L928-L930) · [Before (L1073-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1073-L1125)

```diff
-       let {
-         self: Qe,
-         frozenByName: je,
-         markers: le
-       } = ee;
-       const {
-         t: Me
-       } = (0, Ke.F)(), ae = (0, we.f)(Qe.frozenEndsAt), Re = 0 !== Qe.frozenEndsAt && ae > 0, ne = (0, we.f)(Qe.protectedEndsAt) > 0 && 0 !== Qe.protectedEndsAt;
-       return Ae("FortsStateFrozen", Re), Re ? (0, Fe.jsxs)("div", {
-         className: re()("FortsFrozen", {
-           Thawing: Qe.thawing
-         }),
-         children: [(0, Fe.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, Fe.jsxs)("div", {
-           className: "FortsFrozenCard",
- ... (37 more removed lines; see GitHub link above)
+       var pt;
+       const ht = null !== (pt = Object.hasOwn(nt.b, tt) ? nt.b[tt] : null) && void 0 !== pt ? pt : (0, Gt.c)(tt, (0, Gt.j)(tt));
+       return ht || console.warn(`Unknown rank icon "${tt}" \u2014 not in the bundled Font Awesome subset.`), ht
```

#### 40. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1228-L1272` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L934) · [Before (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1228-L1272)

```diff
-       let {
-         toast: Qe,
-         className: je
-       } = ee;
-       const le = function(ee) {
-         const [, Qe] = (0, Re.useState)(0);
-         (0, Re.useEffect)((() => {
-           if (!ee) return;
-           const je = [ee.until, ee.until + QQ].map((ee => window.setTimeout((() => {
-             Qe((ee => ee + 1))
-           }), Math.max(0, ee - performance.now()))));
-           return () => {
-             for (const ee of je) window.clearTimeout(ee)
-           }
-         }), [ee]);
-         const je = performance.now();
- ... (29 more removed lines; see GitHub link above)
+       return zt(tt) ? "" : tp(tt)
```

#### 41. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1274-L1324` → after: `L936-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L936-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L936-L943) · [Before (L1274-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1274-L1324)

```diff
-     var lQ = je(42391),
-       MQ = je(42460);
-     const aQ = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class RQ {
-       constructor(ee, Qe, je) {
-         this.api = ee, this.localPlayerId = Qe, this.store = je, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = nQ(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ee => {
-           this.bar = ee ? {
-             root: ee,
- ... (35 more removed lines; see GitHub link above)
+ 
+     function tp(tt) {
+       if (!Vt(tt)) return "";
+       if ("string" === typeof tt.str) return tt.str;
+       if ("translationKey" in tt.str) {
+         const pt = Rt.f.get().getCurrentLanguageCode(),
+           ht = (0, Lt.q)(tt.str.params, Mt.e.shown);
+         return (0, Lt.w)(pt, tt.str.translationKey, ht)
```

#### 42. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1326-L1327` → after: `L945-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L945-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L945-L957) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1326-L1327)

```diff
-       refreshRootFont() {
-         this.rootFontPx = nQ()
+       return "entityName" in tt.str ? (0, Dt.g)(tt.str.entityName, Mt.e.shown) : ""
+     }
+ 
+     function pp(tt, pt) {
+       if ((0, Bt.I)(tt) || 0 === tt.length) return {
+         width: 0,
+         height: 0,
+         sizeCache: []
+       };
+       let ht = 0;
+       for (const bt of tt) {
+         const tt = Tp(bt);
+         ht = Math.max(ht, tt)
```

#### 43. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1329-L1330` → after: `L959-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L959-L964) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1329-L1330)

```diff
-       frame(ee) {
-         const Qe = (50 - ee.screenBandPct.y) / 100 * this.viewport.height,
+       const Lt = ht + yt.VERTICAL_PADDING,
+         Rt = [];
+       let At = 0;
+       At += Rp(void 0, tt[0]);
+       for (let bt = 0; bt < tt.length; bt++) {
+         const ht = tt[bt],
```

#### 44. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1332-L1375` → after: `L966-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L966-L969) · [Before (L1332-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1332-L1375)

```diff
-             x: 30,
-             top: Math.max(30, this.topBarBottom + 22),
-             bottom: 22 + Qe
-           },
-           Me = this.api.checkValid(this.localPlayerId) ? this.api.nG(this.localPlayerId) : null,
-           ae = performance.now(),
-           Re = this.store.self.frozenEndsAt > ae;
-         this.root && Re !== this.shownSelfFrozen && (this.shownSelfFrozen = Re, this.root.classList.toggle("SelfFrozen", Re)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ee => {
-           let [Qe] = ee;
-           return "frozenFriend" === Qe
-         })).length));
-         let ne = -1;
-         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
-         const Ye = (this.touch ? 3 : 2.5) * this.rootFontPx,
-           re = this.store.markers.map(((ee, Qe) => Qe)).sort(((ee, Qe) => {
-             var je, le;
- ... (28 more removed lines; see GitHub link above)
+             x: At,
+             width: 0
+           };
+         At += hp(ht, pt), At += Rp(ht, tt[bt + 1]), Lt.width = At - Lt.x, Rt.push(Lt)
```

#### 45. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1377-L1378` → after: `L971-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L971-L974) · [Before (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1377-L1378)

```diff
-       dispose() {
-         window.removeEventListener("resize", this.kS), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       return {
+         width: At,
+         height: Lt,
+         sizeCache: Rt
```

#### 46. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1380-L1391` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L976-L980) · [Before (L1380-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1380-L1391)

```diff
-       runThaw(ee, Qe, je, le, ae, Re) {
-         let ne = this.thaw.get(ee);
-         ne || (ne = {
-           shownPct: 0,
-           enteredAt: 0,
-           inRange: !1,
-           seconds: ""
-         }, this.thaw.set(ee, ne)), je && !ne.inRange && (ne.enteredAt = Re);
-         let Ye = 0;
-         var re;
-         (ae && (Ye = le + (Re - this.store.markersAt) / Me * 100), je && (Ye = Math.max(Ye, (Re - ne.enteredAt) / Me * 100)), Ye = je || ae ? Math.min(100, Math.max(Ye, ne.shownPct)) : 0, je !== ne.inRange && (ne.inRange = je, Qe.marker.classList.toggle("InRange", je)), Math.roun … [truncated]
-         ne.shownPct = Ye;
+     }
+ 
+     function hp(tt, pt) {
+       if (ct(tt)) return Tp(tt);
+       if (zt(tt)) return tt.icon === bt.m ? Ut.c + yt.HORIZONTAL_PADDING : function(tt) {
```

#### 47. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1393-L1427` → after: `L982-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L982-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L982-L1014) · [Before (L1393-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1393-L1427)

```diff
-         return Qe.seconds && oe !== ne.seconds && (ne.seconds = oe, Qe.seconds.textContent = oe), Ye
-       }
-       showFlags(ee, Qe, je, le) {
-         const Me = (je ? 1 : 0) | (le ? 2 : 0);
-         this.shownFlags.get(ee) === Me && this.shownMarkerEls.get(ee) === Qe || (this.shownFlags.set(ee, Me), this.shownMarkerEls.set(ee, Qe), Qe.classList.toggle("AtEdge", je), Qe.classList.toggle("NearCentre", le))
-       }
-       spreadOnScreen(ee) {
-         const {
-           width: Qe,
-           height: je
-         } = this.viewport;
-         for (let le = 0; le < 4; le++) {
-           const le = this.screenPlaced.find((le => Math.hypot((le.x - ee.x) / 100 * Qe, (le.y - ee.y) / 100 * je) < 52));
-           if (!le) break;
-           const Me = ee.x >= le.x ? 1 : -1;
-           ee.x = Math.max(2, Math.min(98, le.x + Me * (60 / Qe) * 100))
- ... (19 more removed lines; see GitHub link above)
+         if (!pt) return wt;
+         const [ht, Lt] = pt.icon;
+         return wt * (ht / Lt)
+       }(tt.icon) + yt.HORIZONTAL_PADDING;
+       const ht = Et(tt);
+       return function(tt, pt, ht) {
+         return ht.font = pt, ht.measureText(tt).width
+       }(tp(tt), ht, pt)
+     }
+ 
+     function Lp(tt) {
+       return Vt(tt) || ct(tt)
+     }
+ 
+     function Rp(tt, pt) {
+       const ht = Lp(tt),
+ ... (17 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1429-L1436` → after: `L1016-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1016-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1016-L1021) · [Before (L1429-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1429-L1436)

```diff
-       showBar(ee) {
-         var Qe;
-         if (!this.bar) return;
-         const je = Math.round(ee);
-         if (je === this.barShownPct) return;
-         const le = je >= 0;
-         if (le !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", le), this.barShownPct = je, je < 0) return;
-         null === (Qe = this.bar.fill) || void 0 === Qe || Qe.style.setProperty("transform", `scaleX(${je/100})`);
+     }
+ 
+     function ep(tt, pt, ht, Lt, Rt, Gt) {
+       var Ot;
+       let rt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Up;
+       if (ct(tt)) {
```

#### 49. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1438-L1456` → after: `L1023-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1023-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1023-L1043) · [Before (L1438-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1438-L1456)

```diff
-         this.bar.seconds && Me !== this.barSeconds && (this.barSeconds = Me, this.bar.seconds.textContent = Me)
-       }
-       keepThawFor(ee) {
-         ee !== this.shownCount && (this.shownCount = ee, this.thaw.clear())
-       }
-       drawRing(ee, Qe, je, Me, ae, Re) {
-         var ne;
-         const Ye = this.rings.get(ee);
-         if (!Ye) return;
-         const re = Re <= le;
-         Ye.group.classList.contains("InRange") !== re && Ye.group.classList.toggle("InRange", re);
-         let oe = "";
-         if (Re <= 24) {
-           let ee = !1;
-           for (let Re = 0; Re <= 40; Re++) {
-             const ne = Re / 40 * Math.PI * 2;
- ... (3 more removed lines; see GitHub link above)
+         return function(tt, pt, ht, Lt, Rt) {
+           var bt;
+           let Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Up;
+           const Gt = (0, Tt.h)(Rt);
+           ht += yt.VERTICAL_PADDING / 2;
+           const Ot = Ut(),
+             rt = (0, st.h)(tt.icon),
+             ft = (0, Ft.d)(tt.icon);
+           if (ft) {
+             var Kt;
+             const Rt = null !== (Kt = (0, At.fc)(tt.style)) && void 0 !== Kt ? Kt : "white";
+             return void
+             function(tt, pt, ht, Lt, Rt, At, bt) {
+               let {
+                 width: Ut,
+                 height: Gt,
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1458-L1460` → after: `L1045-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1045-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1045-L1115) · [Before (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1458-L1460)

```diff
-         }
-         if ((null === (ne = Ye.paths[0]) || void 0 === ne ? void 0 : ne.getAttribute("d")) !== oe)
-           for (const le of Ye.paths) le.setAttribute("d", oe)
+           const it = tt => {
+             if (Ot === Ut())
+               if (Gt.imageSmoothingEnabled = rt, rt && tt.width > tt.height) {
+                 const Rt = Lt * tt.height / tt.width;
+                 Gt.drawImage(tt, pt, ht + (Lt - Rt) / 2, Lt, Rt)
+               } else Gt.drawImage(tt, pt, ht, Lt, Lt)
+           };
+           if (Zt[tt.icon]) return void it(Zt[tt.icon]);
+           if (vt[tt.icon]) {
+             const pt = vt[tt.icon];
+             if (pt.complete) return void it(pt)
+           }
+           const qt = (0, dt.g)(tt.icon, Lt);
+           if (qt) return void it(qt);
+           const ot = function(tt) {
+               const pt = (0, st.g)(tt);
+ ... (55 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1462-L1467` → after: `L1117-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1117-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1117-L1140) · [Before (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1462-L1467)

```diff
-       turnArrow(ee) {
-         const [Qe, je, le] = this.store.frozenBy;
-         if (!this.arrow || !Qe || !this.api.checkValid(this.localPlayerId)) return;
-         const Me = this.api.nG(this.localPlayerId),
-           ae = Math.round(180 * (Math.atan2(je - Me[0], le - Me[2]) - ee) / Math.PI);
-         ae !== this.shownArrowDeg && (this.shownArrowDeg = ae, this.arrow.style.transform = `rotate(${ae}deg)`)
+       const ft = (0, Tt.h)(Rt);
+       if (zt(tt)) {
+         const Rt = null !== Gt && void 0 !== Gt ? Gt : hp(tt, ft);
+         return function(tt, pt, ht, Lt, Rt, At) {
+           var Gt, et;
+           if (tt.icon === bt.m) {
+             const tt = At;
+             return void(0, Ut.h)(tt, pt, ht, Lt, Rt, ((pt, ht, Lt, Rt, At, bt) => {
+               Pt(tt, pt, ht, Lt, Rt, At, bt, yt.TEXT_SHADOW_WIDTH)
+             }))
+           }
+           At.fillStyle = tt.mainRGB, At.fillRect(pt, ht, Lt, Rt);
+           const kt = St(tt.icon);
+           if (!kt) return;
+           const mt = (null === (Gt = tt.nameTag) || void 0 === Gt ? void 0 : Gt.iconRGB) || "white",
+             Tt = (null === (et = tt.nameTag) || void 0 === et ? void 0 : et.iconShadowRGB) || "black",
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1470-L1527` → after: `L1157-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1157-L1159) · [Before (L1470-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1470-L1527)

```diff
-     const nQ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       YQ = ee => `${Math.max(0,(100-ee)/100*1.5).toFixed(1)}s`,
-       rQ = "FortsHudActive";
-     class oQ {
-       constructor(ee, Qe, je) {
-         this.api = ee, this.localPlayerId = Qe, this.store = je, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ee => {
-           this.element = ee, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = ee => {
-           this.frostElement = ee
-         }, document.body.classList.add(rQ)
-       }
-       frame() {
-         const ee = this.element;
-         if (!ee) return;
-         const Qe = performance.now(),
-           {
- ... (42 more removed lines; see GitHub link above)
+ 
+     function kp(tt, pt, ht, Lt, Rt, At) {
+       tt.font = Rt, tt.fillStyle = At, tt.fillText(pt, ht, Lt)
```

#### 53. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1529-L1600` → after: `L1161-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1161-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1161-L1167) · [Before (L1529-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1529-L1600)

```diff
-     var KQ = je(3600),
-       iQ = je(117);
-     const AQ = [22, 7, 22],
-       wQ = [6, 8],
-       fQ = .35,
-       NQ = 1 / .6,
-       PQ = {
-         light: 30,
-         heavy: 120
-       },
-       mQ = {
-         light: 12,
-         heavy: 50
-       };
-     class pQ {
-       constructor(ee) {
- ... (56 more removed lines; see GitHub link above)
+     const mp = ["Gun"];
+ 
+     function Tp(tt) {
+       if (Vt(tt) || ct(tt)) {
+         var pt, ht;
+         const Lt = null !== (pt = null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
+         return Number(Lt.replace("px", "")) || yt.DEFAULT_FONT_SIZE
```

#### 54. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1603-L1638` → after: `L1171-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1171-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1171-L1219) · [Before (L1603-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1603-L1638)

```diff
-     class cQ {
-       constructor(ee) {
-         this.api = ee, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(ee, Qe, je) {
-         const le = document.createElement("div");
-         le.className = je ? "FortsSplat Froze" : "FortsSplat", le.hidden = !0;
-         for (let Me = 0; Me < 8; Me++) {
-           const ee = document.createElement("i");
-           ee.style.rotate = 45 * Me + "deg", le.append(ee)
-         }
-         if (je) {
-           const ee = document.createElement("b");
-           ee.textContent = "FROZEN!", le.append(ee)
-         }
-         this.root.append(le), this.splats.push({
- ... (20 more removed lines; see GitHub link above)
+ 
+     function Op(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const bt = tt.Wm.bJ(),
+         Ut = (0, It.c)(tt, `${ht}Tex`, Lt, Rt, {
+           mipped: Ot.g.nearestLinearMipLinear,
+           unmipped: Ot.g.nearestLinearMipNearest
+         }),
+         Gt = (0, rt.m)(tt.Wm, ht, (0, ft.j)({
+           width: 1,
+           height: 1
+         }));
+       Gt.metadata = new tt.Wm.eK, Gt.metadata[Kt.H] = !0, Gt.billboardMode = it.b.BILLBOARDMODE_ALL, Gt.renderingGroupId = qt.b;
+       const et = tt.fC.add([0, 0, 0], 1, 1, Gt, [0, 0, 0]);
+ ... (33 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1641-L1651` → after: `L1222-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1222-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1222-L1259) · [Before (L1641-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1641-L1651)

```diff
-     const vQ = function(ee, Qe, je, le) {
-       let {
-         localPlayerId: Me
-       } = le;
-       const ae = new Ge;
-       let Ye = null,
-         re = null,
-         oe = null;
-       const Ke = new pQ(ae);
-       let ie = null,
-         Ae = null;
+ 
+     function rp(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Rt = (0, qt.r)(pt, ht, Lt);
+       return tt.renderingGroupId = Rt ? qt.b : qt.h, Rt
+     }
+   },
+   42972: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => et,
+       c: () => bt,
+       g: () => Gt,
+       j: () => Ut
+     });
+     var Lt = ht(41398),
+ ... (22 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1653-L1704` → after: `L1261-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1261-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/317.js#L1261-L1266) · [Before (L1653-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/317.js#L1653-L1704)

```diff
-         onCreate: ee => {
-           ie = ee, Ye = new oQ(ee, Me, ae), re = new RQ(ee, Me, ae), oe = new cQ(ee), Ae = (0, ne.T)((0, Re.createElement)(xe, {
-             store: ae,
-             reticle: Ye,
-             markers: re
-           }))
-         },
-         onClose: () => {
-           var ee, Qe, je, le;
-           null === (ee = Ae) || void 0 === ee || ee(), null === (Qe = Ye) || void 0 === Qe || Qe.dispose(), Ye = null, null === (je = re) || void 0 === je || je.dispose(), re = null, null === (le = oe) || void 0 === le || le.dispose(), oe = null, Ke.dispose(), ie = null
-         },
-         onAfterRender: (ee, Qe) => {
-           var je, le, ae;
-           null === (je = Ye) || void 0 === je || je.frame(), null === (le = re) || void 0 === le || le.frame(Qe), null === (ae = oe) || void 0 === ae || ae.frame(Qe), ie && Ke.onAfterRender(ie, ie.getPositionView(Me))
-         },
-         onPlayerClick: ee => {
- ... (36 more removed lines; see GitHub link above)
+         diffuseTexture: tt,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: Rt.l.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: Rt.c.premultiplied,
+         forceDepthWrite: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L4-L6)

```diff
-   43976: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => re
+   44112: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => xh
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L9` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L8-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L8-L9)

```diff
-     var le = je(6379);
-     const Me = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     const Lt = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var Rt = ht(64),
+       At = ht(3981),
+       bt = ht(1330),
+       Ut = ht.n(bt),
+       Gt = ht(22),
+       et = ht(1702),
+       kt = ht(39),
+       mt = ht(1418),
+       Tt = ht(40550),
+       Ot = ht(1760),
+       rt = ht(26);
+     var ft = ht(42756),
+       Kt = ht(42748);
+     const it = 2 * Math.PI * 17;
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L11-L31` → after: `L24-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L24-L35) · [Before (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L11-L31)

```diff
-     function ae(ee) {
-       return new Promise(((Qe, je) => {
-         ee.onsuccess = () => {
-           Qe(ee.result)
-         }, ee.onerror = () => {
-           je(ee.error)
-         }
-       }))
-     }
- 
-     function Re(ee) {
-       return new Promise(((Qe, je) => {
-         ee.oncomplete = () => {
-           Qe()
-         }, ee.onerror = () => {
-           je(ee.error)
- ... (5 more removed lines; see GitHub link above)
+     function qt(tt, pt, ht) {
+       const {
+         santaMarketMinX: Lt,
+         santaMarketMinZ: Rt,
+         santaMarketSize: At
+       } = tt;
+       return (0, Kt.b)(pt, ht, {
+         mapMinX: Lt,
+         mapMaxX: Lt + At,
+         mapMinZ: Rt,
+         mapMaxZ: Rt + At
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L35` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L39-L40) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L35)

```diff
-       return IDBKeyRange.bound([ee], [ee, []])
+       const pt = 100 / 3;
+       return [tt % 3 * pt, Math.floor(tt / 3) * pt]
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L38-L39` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L43-L48) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L38-L39)

```diff
-     function Ye(ee, Qe) {
-       return IDBKeyRange.bound([ee, Qe], [ee, Qe, []])
+     function It(tt, pt, ht) {
+       return function(tt, pt, ht, Lt, Rt) {
+         const At = ht / 3,
+           bt = tt => Math.min(2, Math.max(0, Math.floor(tt / At)));
+         return 3 * bt(Rt - pt) + 2 - bt(Lt - tt)
+       }(tt.santaMarketMinX, tt.santaMarketMinZ, tt.santaMarketSize, pt, ht)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L43-L52` → after: `L54-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L54-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L54-L88) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L43-L52)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
+       }
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
+       }
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
+       }
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       }
+       update(tt, pt, ht, Lt, Rt) {
+         const At = performance.now(),
+           bt = 100 / tt.santaMarketSize,
+           Ut = 4 + .008 * Math.min(1e3, At - this.lastAt),
+           Gt = Math.hypot(pt - this.lastLeft, ht - this.lastTop) > Ut * bt;
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L55-L58` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L93-L94) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L55-L58)

```diff
-       putRecording(ee) {
-         this.write(["recordings"], (Qe => {
-           Qe.objectStore("recordings").put(ee)
-         }))
+       dispose() {
+         this.unbind(), this.reset()
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L60-L67` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L96-L97) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L60-L67)

```diff
-       putVideoSequence(ee, Qe, je) {
-         this.write(["recordings", "videoSequences"], (le => {
-           le.objectStore("recordings").put(ee), le.objectStore("videoSequences").put({
-             recordingId: ee.recordingId,
-             segmentId: Qe,
-             sequence: je
-           })
-         }))
+       setBanner(tt) {
+         null === tt && null === this.banner || (this.banner = tt, rt.m.bm(Qt, tt))
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L69-L74` → after: `L99-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L99-L115) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L69-L74)

```diff
-       appendVideo(ee, Qe) {
-         this.write(["videoHeaders", "videoChunks"], (je => {
-           je.objectStore("videoHeaders").put(ee);
-           const le = je.objectStore("videoChunks");
-           for (const ee of Qe) le.put(ee)
-         }))
+     }
+     const Dt = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
+       },
+       Mt = ["blend", "clues", "bells", "tree", "coal"],
+       Ct = "secretSantaGiftedTipNext";
+     const jt = "secretSantaTipChanged";
+     class lt {
+       constructor() {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L76-L85` → after: `L117-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L117-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L117-L136) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L76-L85)

```diff
-       putVideoProgress(ee, Qe) {
-         this.write(["videoProgress", "videoChunks"], (je => {
-           if (je.objectStore("videoProgress").put(ee), Qe > 0) {
-             const {
-               recordingId: le,
-               segmentId: Me
-             } = ee;
-             je.objectStore("videoChunks").delete(IDBKeyRange.bound([le, Me, 0], [le, Me, Qe], !1, !0))
-           }
-         }))
+       dm(tt) {
+         this.clearTimers(), this.gR = setTimeout((() => {
+           var pt;
+           this.gR = null;
+           const {
+             tip: ht,
+             next: Lt
+           } = function(tt, pt) {
+             if ("caught" === tt || "coaled" === tt) return {
+               tip: tt,
+               next: pt
+             };
+             const ht = pt % Mt.length;
+             return {
+               tip: Mt[ht],
+               next: ht + 1
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L87-L90` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L138-L139) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L87-L90)

```diff
-       removeVideoChunks(ee, Qe) {
-         this.write(["videoChunks"], (je => {
-           je.objectStore("videoChunks").delete(Ye(ee, Qe))
-         }))
+       show(tt) {
+         this.clearTimers(), this.showNow(tt)
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L92-L95` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L141-L142) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L92-L95)

```diff
-       removeVideo(ee, Qe) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (je => {
-           je.objectStore("videoHeaders").delete([ee, Qe]), je.objectStore("videoChunks").delete(Ye(ee, Qe)), je.objectStore("videoSequences").delete([ee, Qe]), je.objectStore("videoProgress").delete([ee, Qe])
-         }))
+       clear() {
+         this.clearTimers(), this.set(null)
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L97-L100` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L144-L150) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L97-L100)

```diff
-       putTelemetry(ee) {
-         this.write(["telemetry"], (Qe => {
-           Qe.objectStore("telemetry").put(ee)
-         }))
+       showNow(tt) {
+         this.set({
+           tip: tt,
+           id: ++this.count
+         }), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.set(null)
+         }), 6e3)
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L102-L105` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L152-L153) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L102-L105)

```diff
-       removeTelemetry(ee, Qe) {
-         this.write(["telemetry"], (je => {
-           je.objectStore("telemetry").delete([ee, Qe])
-         }))
+       getShown() {
+         return this.shown
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L107-L110` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L155-L156) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L107-L110)

```diff
-       putDom(ee) {
-         this.write(["dom"], (Qe => {
-           Qe.objectStore("dom").put(ee)
-         }))
+       set(tt) {
+         tt !== this.shown && (this.shown = tt, rt.m.bm(jt, tt))
```

#### 16. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L112-L119` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L158-L159) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L112-L119)

```diff
-       queueDom(ee, Qe, je) {
-         this.write(["recordings", "dom", "domTail"], (le => {
-           le.objectStore("recordings").put(ee), le.objectStore("dom").put(Qe), le.objectStore("domTail").delete(Ye(Qe.recordingId, je))
-         }), (le => {
-           console.warn(`Session replay couldn't journal page recording chunk ${Qe.sequence}; a closing tab may lose it.`, le), this.write(["recordings", "domTail"], (le => {
-             le.objectStore("recordings").put(ee), le.objectStore("domTail").delete(Ye(Qe.recordingId, je))
-           }))
-         }))
+       clearTimers() {
+         this.gR && (clearTimeout(this.gR), this.gR = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 17. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L121-L124` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L161-L165) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L121-L124)

```diff
-       putDomTail(ee) {
-         this.tailRecordings.add(ee.recordingId), this.write(["domTail"], (Qe => {
-           Qe.objectStore("domTail").put(ee)
-         }))
+     }
+     class Xt {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = tt, this.minSpanMs = pt, this.element = null, this.animation = null
```

#### 18. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L126-L129` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L167-L168) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L126-L129)

```diff
-       removeDomTail(ee, Qe) {
-         this.write(["domTail"], (je => {
-           je.objectStore("domTail").delete(Ye(ee, Qe))
-         }))
+       bind(tt, pt, ht) {
+         this.element = tt, this.run(pt, ht)
```

#### 19. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L131-L134` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L170-L180) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L131-L134)

```diff
-       removeDom(ee, Qe) {
-         this.write(["dom"], (je => {
-           je.objectStore("dom").delete([ee, Qe])
-         }))
+       run(tt) {
+         var pt;
+         let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (pt = this.animation) || void 0 === pt || pt.cancel(), this.animation = null, !this.element || null === tt) return;
+         const Lt = Math.max(1, ht, this.minSpanMs),
+           Rt = Lt - ht,
+           At = tt => Math.max(0, Math.min(1, tt / Lt));
+         this.animation = this.element.animate([this.at(At(Math.max(0, tt) + Rt)), this.at(At(Rt))], {
+           duration: Math.max(1, tt),
+           fill: "forwards"
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L136-L139` → after: `L182-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L182-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L182-L214) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L136-L139)

```diff
-       putTimeline(ee) {
-         this.write(["timeline"], (Qe => {
-           Qe.objectStore("timeline").put(ee)
-         }))
+     }
+ 
+     function st() {
+       return new Xt((tt => ({
+         opacity: .5 + .5 * tt
+       })), 5e3)
+     }
+     class dt {
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(tt, pt, ht) {
+         var Lt, Rt;
+         this.forgetOldRoundTrips(tt);
+         const At = tt - this.lastPressAt;
+         if (this.lastPressAt = tt, At < this.quietMs() || this.awaitingTimedOut(tt) || "idle" !== this.state || ht || tt < this.cooldownUntil || null === pt) return 0;
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L141-L145` → after: `L216-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L216-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L216-L227) · [Before (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L141-L145)

```diff
-       removeTimeline(ee, Qe) {
-         0 !== Qe.length && this.write(["timeline"], (je => {
-           const le = je.objectStore("timeline");
-           for (const Me of Qe) le.delete([ee, Me])
-         }))
+       stop() {
+         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
+       }
+       quietMs() {
+         var tt;
+         const pt = this.recentRoundTrips.reduce(((tt, pt) => {
+           let {
+             ms: ht
+           } = pt;
+           return Math.max(tt, ht)
+         }), null !== (tt = this.averageRoundTrip) && void 0 !== tt ? tt : 0);
+         return Math.max(300, pt > 0 ? 1.5 * pt + 300 : 1e3)
```

#### 22. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L147-L149` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L229-L230) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L147-L149)

```diff
-       async listRecordings() {
-         const ee = await this.open();
-         return await ae(ee.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       awaitingTimedOut(tt) {
+         return null !== this.timedOutPressAt && tt - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
```

#### 23. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L151-L171` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L232-L233) · [Before (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L151-L171)

```diff
-       async read(ee) {
-         const Qe = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
-           je = ne(ee.recordingId),
-           le = ee => ae(Qe.objectStore(ee).getAll(je)),
-           [Me, Re, Ye, re, oe, Ke, ie, Ae] = await Promise.all([le("videoHeaders"), le("videoChunks"), le("videoSequences"), le("videoProgress"), le("telemetry"), le("dom"), le("domTail"), le("timeline")]);
-         return {
-           recording: ee,
-           telemetry: oe,
-           dom: Ke,
-           domTails: ie,
-           timeline: Ae,
-           video: Me.map((ee => {
-             var Qe, je, le;
-             return {
-               header: ee,
-               sequence: null !== (Qe = null === (je = Ye.find((Qe => Qe.segmentId === ee.segmentId))) || void 0 === je ? void 0 : je.sequence) && void 0 !== Qe ? Qe : null,
- ... (5 more removed lines; see GitHub link above)
+       forgetOldRoundTrips(tt) {
+         for (; this.recentRoundTrips.length > 0 && tt - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
```

#### 24. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L173-L177` → after: `L235-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L235-L240) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L173-L177)

```diff
-       async deleteRecording(ee) {
-         const Qe = (await this.open()).transaction([...Me], "readwrite");
-         Qe.objectStore("recordings").delete(ee);
-         for (const je of Me.slice(1)) Qe.objectStore(je).delete(ne(ee));
-         await Re(Qe)
+       learnRoundTrip(tt, pt) {
+         const ht = Math.min(2e3, Math.max(0, pt));
+         this.averageRoundTrip = null === this.averageRoundTrip ? ht : this.averageRoundTrip + .3 * (ht - this.averageRoundTrip), this.recentRoundTrips.push({
+           at: tt,
+           ms: ht
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L179-L208` → after: `L242-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L242-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L242-L284) · [Before (L179-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L179-L208)

```diff
-       async forgetSent(ee, Qe) {
-         const je = (await this.open()).transaction([...Me], "readwrite"),
-           {
-             recordingId: le
-           } = ee;
-         je.objectStore("recordings").put(ee);
-         for (const Me of Qe.videoSegmentIds) je.objectStore("videoHeaders").delete([le, Me]), je.objectStore("videoChunks").delete(Ye(le, Me)), je.objectStore("videoSequences").delete([le, Me]), je.objectStore("videoProgress").delete([le, Me]);
-         for (const Me of Qe.telemetrySequences) je.objectStore("telemetry").delete([le, Me]);
-         for (const Me of Qe.domSequences) je.objectStore("dom").delete([le, Me]);
-         for (const Me of Qe.domTailChunks) je.objectStore("domTail").delete(Ye(le, Me));
-         for (const Me of Qe.timelineUuids) je.objectStore("timeline").delete([le, Me]);
-         await Re(je)
-       }
-       write(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee => {
-           this.fail(ee)
- ... (14 more removed lines; see GitHub link above)
+     }
+     const Wt = "secretSantaHudChanged",
+       ut = "SecretSantaHudShown",
+       Pt = "SecretSantaMatchOrFinish",
+       gt = "SecretSantaNaughtyLock",
+       Ft = ["Wrapping", "Naughty", "Cancelled"],
+       nt = {
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+ ... (27 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L210-L211` → after: `L286-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L286-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L286-L383) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L210-L211)

```diff
-       fail(ee) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ee), this.dropTails())
+       getView() {
+         return this.view
+       }
+       receiveMarket(tt) {
+         this.district.reset(), this.tips.clear(), this.bm({
+           ...this.view,
+           market: tt,
+           bells: 0,
+           rush: !1,
+           rushBannerAt: 0
+         })
+       }
+       receiveBells(tt) {
+         tt !== this.view.bells && this.bm({
+           ...this.view,
+           bells: tt
+ ... (82 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L213-L223` → after: `L385-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L385-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L385-L457) · [Before (L213-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L213-L223)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const ee = ee => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ee)
-         };
-         try {
-           const Qe = this.db.transaction(["domTail"], "readwrite");
-           for (const ee of this.tailRecordings) Qe.objectStore("domTail").delete(ne(ee));
-           Re(Qe).catch(ee)
-         } catch (Qe) {
-           ee(Qe)
+       dispose() {
+         var tt;
+         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Pt), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
+       }
+       bm(tt) {
+         this.view = tt, document.body.classList.toggle(ut, tt.shown), document.body.classList.toggle(gt, tt.shown && 0 !== tt.naughtyEndsAt), tt.shown && (this.clearFinishEnd(), document.body.classList.add(Pt)), rt.m.bm(Wt, tt, !0)
+       }
+       scheduleEnd(tt) {
+         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
+           this.endTimer = null, this.wrap.stop(), this.bm({
+             ...this.view,
+             shown: !1,
+             endsAt: 0,
+             naughtyEndsAt: 0,
+             treeLitAt: 0,
+             bells: 0,
+ ... (57 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L226-L262` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L460-L462) · [Before (L226-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L226-L262)

```diff
-       open() {
-         return this.opening ??= new Promise(((ee, Qe) => {
-           const je = indexedDB.open(le.k, 5);
-           je.onupgradeneeded = ee => {
-             const Qe = je.result;
-             ee.oldVersion < 1 && (Qe.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), Qe.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Qe.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), Qe.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Qe.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
-             })), ee.oldVersion < 2 && Qe.createObjectStore("videoProgress", {
- ... (21 more removed lines; see GitHub link above)
+       stopRing() {
+         var tt, pt, ht;
+         null === (tt = this.ringAnimation) || void 0 === tt || tt.cancel(), null === (pt = this.ringEndAnimation) || void 0 === pt || pt.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (ht = this.ring) || void 0 === ht || ht.classList.remove(...Ft)
```

#### 29. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L276-L277` → after: `L467-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L467-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L467-L558) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L276-L277)

```diff
-       return new Blob([Me.encode(`${JSON.stringify(ee)}\n`), Qe], {
-         type: "text/plain"
+       return 0 === tt || pt - tt > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? pt : Math.min(tt, pt)
+     }
+     var yt = ht(1504);
+     const Nt = "secretSantaControlsShown",
+       wt = (0, Rt.memo)((function(tt) {
+         let {
+           controller: pt
+         } = tt;
+         const {
+           isTouchScreen: ht
+         } = (0, Gt.l)(["isTouchScreen"]), Lt = (0, et.v)(), {
+           t: At
+         } = (0, mt.A)(), bt = (0, Ot.i)(Wt, pt.getView()).shown, rt = (0, Tt.l)(), [ft] = (0, Rt.useState)((() => {
+           var tt;
+           return null !== (tt = kt.g.getItem(Nt)) && void 0 !== tt ? tt : 0
+         })), [Kt, it] = (0, Rt.useState)(ft >= 2), [qt, ot] = (0, Rt.useState)(!1), It = (0, Rt.useRef)(!1), Qt = ht && !Lt, Yt = !Kt && qt && bt && !Qt;
+ ... (76 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L282-L307` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L581-L582) · [Before (L282-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L282-L307)

```diff
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ee, this.relay = Qe, this.nowMs = je, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(ee, Qe, je, Me, Re) {
-         if (this.goesDirect(Qe, je)) return null;
-         const ne = ae({
-             token: this.token,
-             contentType: je,
-             target: ee
-           }, Qe),
-           Ye = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
-             body: ne,
- ... (10 more removed lines; see GitHub link above)
+         this.api = tt, this.give = pt, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ri … [truncated]
+           this.key = tt, this.shownCheckedAt = -1 / 0, tt || (this.setShown(!1), this.setPicked(null))
```

#### 31. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L311-L318` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L585-L588) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L311-L318)

```diff
-       beacon(ee, Qe, je, le) {
-         if (this.goesDirect(Qe, je)) return null;
-         const Me = ae({
-           token: this.token,
-           contentType: je,
-           target: ee
-         }, Qe);
-         return le.sendUploadBeacon(this.relay.url, Me, Me.size)
+       frame(tt, pt, ht) {
+         this.refreshShown();
+         const Lt = this.shown && pt && !ht ? this.BO(tt, pt) : null;
+         this.setPicked(Lt), null !== Lt && this.drawRing(Lt)
```

#### 32. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L320-L321` → after: `L590-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L590-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L590-L595) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L320-L321)

```diff
-       goesDirect(ee, Qe) {
-         return this.refused || this.nowMs() < this.skipUntilMs || ee.byteLength > this.relay.maxBytes || "video/mp4" === Qe
+       press() {
+         const tt = performance.now();
+         null === this.picked || tt - this.lastSentAt < 300 || (this.lastSentAt = tt, this.give(this.picked))
+       }
+       dispose() {
+         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
```

#### 33. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L326` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L757) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L326)

```diff
-       return void 0 === (null === ee || void 0 === ee ? void 0 : ee.relay) ? null : new Re(ee.token, ee.relay)
+       return tt && Op[tt] || "snowflake"
```

#### 34. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L328-L334` → after: `L759-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L759-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L759-L1294) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L328-L334)

```diff
-     class Ye {
-       constructor() {
-         this.relays = new Map
-       }
-       for (ee) {
-         let Qe = this.relays.get(ee.recordingId);
-         return void 0 === Qe && (Qe = ne(ee.partJoiner), this.relays.set(ee.recordingId, Qe)), Qe
+     const fp = "SecretSantaDistrictBanner",
+       Kp = {
+         animationDuration: "2200ms"
+       },
+       ip = (0, Rt.memo)((function(tt) {
+         let {
+           controller: pt
+         } = tt;
+         const {
+           t: ht
+         } = (0, mt.A)(), Lt = (0, Ot.i)(Qt, pt.district.getBanner());
+         return Lt ? (0, yt.jsxs)("div", {
+           className: Ut()(fp, `District-${Lt.key}`),
+           style: Kp,
+           children: [(0, yt.jsx)("span", {
+             className: "SecretSantaDistrictBannerIcon",
+ ... (520 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L350` → after: `L1299-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1299-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1299-L1444) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L350)

```diff
-       return 6e4 + Math.ceil(ee / 16384 * 1e3)
+       return Math.min(91, Math.max(9, tt))
+     }
+ 
+     function xp(tt) {
+       let {
+         bells: pt
+       } = tt;
+       return (0, yt.jsx)("div", {
+         className: Ut()("SecretSantaFrost", `Bells-${pt}`),
+         "aria-hidden": "true",
+         children: (0, yt.jsx)("div", {
+           className: "SecretSantaFrostPulse"
+         })
+       })
+     }
+ 
+ ... (130 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L354-L361` → after: `L1448-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1448-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1448-L1463) · [Before (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L354-L361)

```diff
-       const Me = new FormData;
-       let ae = Qe.byteLength + Re;
-       for (const [Re, ne] of Object.entries(ee.fields)) Me.append(Re, ne), ae += (0, le.k)(Re) + (0, le.k)(ne);
-       return Me.append("file", new Blob([Qe], {
-         type: je
-       })), {
-         form: Me,
-         byteLength: ae
+       const Lt = null === ht ? "" : `${Math.ceil(ht)}px`;
+       tt.style.getPropertyValue(pt) !== Lt && tt.style.setProperty(pt, Lt)
+     }
+ 
+     function Jp(tt) {
+       const pt = document.querySelector(`.${Ap.i}`),
+         ht = new ResizeObserver(tt);
+       for (const At of [document.querySelector(`.${Ap.f}`), pt]) At && ht.observe(At);
+       const Lt = new MutationObserver(tt),
+         Rt = null === pt || void 0 === pt ? void 0 : pt.querySelector(".TopRightElementsRight");
+       return Rt && Lt.observe(Rt, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), () => {
+         ht.disconnect(), Lt.disconnect()
```

#### 37. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L366` → after: `L1682-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1682-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1682-L1686) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L366)

```diff
-       return new ae.c(`Segment ${ee} failed with ${Qe}${null===je?"":` (${je})`}`, Qe, je)
+       let [Lt, Rt, At] = tt;
+       return {
+         pos1: [Lt - pt, Rt, At - pt],
+         pos2: [Lt + pt, Rt + ht, At + pt]
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L370` → after: `L1690-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1690-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1690-L1767) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L370)

```diff
-       if (ee < 200 || ee > 299) throw re("POST", ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const ht = .45 * pt;
+       return [{
+         texture: "square_particle",
+         ...Oh(tt, ht, 1.4 * pt),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * pt,
+         maxSize: .34 * pt,
+         manualEmitCount: Math.round(26 * pt),
+         gravity: [0, .6, 0],
+         velocityGradients: [{
+ ... (62 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L374` → after: `L1771-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1771-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1771-L1792) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L374)

```diff
-       if ((ee < 200 || ee > 299) && (!Qe || 412 !== ee)) throw re("PUT", ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+       return {
+         texture: "glint",
+         ...Oh(tt, .9, 1.9),
+         dir1: [-.5, .6, -.5],
+         dir2: [.5, 1.6, .5],
+         minEmitPower: .6,
+         maxEmitPower: 1.2,
+         minLifeTime: .8,
+         maxLifeTime: 1.5,
+         minSize: .05,
+         maxSize: .13,
+         manualEmitCount: pt,
+         gravity: [0, .4, 0],
+         velocityGradients: [{
+           timeFraction: 0,
+           factor: 1,
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L376-L383` → after: `L1794-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1794-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1794-L1838) · [Before (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L376-L383)

```diff
-     async function ie(ee) {
-       var Qe, je;
-       if (ee.ok) return null;
-       let le;
-       try {
-         le = await ee.text()
-       } catch (Me) {
-         return console.warn("Session replay couldn't read storage's error answer", Me), null
+     var Kh = ht(97);
+     const ih = "harp_pling",
+       qh = "cloth1",
+       oh = [
+         [0, .55, 1],
+         [110, .55, 1.5]
+       ],
+       Ih = [
+         [0, .5, 1],
+         [85, .5, 1.26],
+         [170, .5, 1.5],
+         [255, .45, 2]
+       ],
+       Qh = [
+         [0, .5, 1.5],
+         [85, .45, 2]
+ ... (29 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L388-L391` → after: `L1842-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1842-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1842-L1874) · [Before (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L388-L391)

```diff
-       constructor(ee) {
-         var Qe;
-         let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ee, this.deadline = void 0, this.relay = void 0, this.deadline = je.deadline, this.relay = null !== (Qe = je.relay) && void 0 !== Qe ? Qe : null
+       constructor(tt, pt) {
+         this.api = tt, this.localPlayerId = pt, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Kh.isMobile)() ? .6 : 1, tt.preloadSounds([ih, Bh, qh])
+       }
+       reset() {
+         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L393-L394` → after: `L1876-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1876-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1876-L1885) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L393-L394)

```diff
-       requestPutUrl(ee) {
-         return this.presign(ee)
+       setBells(tt) {
+         this.bells = tt;
+         const pt = Dh[tt],
+           [ht, Lt] = this.rush ? [1.25, 1.2] : [1, 1];
+         this.layers.forEach(((tt, Rt) => {
+           var At;
+           const [bt, Ut] = null !== (At = pt[Rt]) && void 0 !== At ? At : [0, 1], Gt = Math.min(1, bt * ht), et = Ut * Lt;
+           var kt;
+           (0 === Gt && tt.target > 0 && tt.sound && this.stopLater(tt), tt.target = Gt, Gt > 0 && et !== tt.rate) && (tt.rate = et, null === (kt = tt.sound) || void 0 === kt || kt.rate(et))
+         }))
```

#### 43. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L396-L397` → after: `L1887-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1887-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1887-L1901) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L396-L397)

```diff
-       requestPostTargets(ee) {
-         return this.presign(ee)
+       receiveFx(tt) {
+         let {
+           santaFxKind: pt,
+           santaFxAt: ht
+         } = tt;
+         if (this.api.particlesEnabled())
+           if ("caughtSanta" === pt) ht && this.burst(rh(ht));
+           else if ("toTunnel" === pt) this.later(300, (() => {
+           const [tt, pt, ht] = this.ahead();
+           this.burst([fh([tt, pt - 1, ht], 36)])
+         }));
+         else {
+           const [tt, pt, ht] = this.ahead();
+           this.burst(rh([tt, pt - .6, ht], .8))
+         }
```

#### 44. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L399-L438` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1903) · [Before (L399-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L399-L438)

```diff
-       async presign(ee) {
-         const Qe = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(ee),
-           signal: this.signal(6e4)
-         });
-         if (!Qe.ok) throw new ae.c(`Segment presign failed with ${Qe.status}`, Qe.status);
-         return await Qe.json()
-       }
-       async put(ee, Qe, je, Me) {
-         const ae = await this.sendThroughRelay({
-           method: "PUT",
-           url: ee,
- ... (24 more removed lines; see GitHub link above)
+       frame(tt) {
```

#### 45. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L440-L447` → after: `L1905-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1905-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1905-L1919) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L440-L447)

```diff
-           form: ae,
-           byteLength: Re
-         } = Ye(ee, Qe, je), re = {
-           method: "POST",
-           body: ae,
-           signal: this.signal(ne(Re))
-         }, Ke = Re <= le.e ? await le.i.fetch(ee.url, re, Re, je) : await fetch(ee.url, re);
-         oe(Ke.status, await ie(Ke))
+           cameraPosition: pt,
+           cameraDirection: ht
+         } = tt;
+         this.camera[0] = pt[0], this.camera[1] = pt[1], this.camera[2] = pt[2], this.look[0] = ht[0], this.look[1] = ht[1], this.look[2] = ht[2];
+         const Lt = performance.now(),
+           Rt = Math.min(.1, (Lt - (this.lastFrameAt || Lt)) / 1e3);
+         this.lastFrameAt = Lt;
+         for (const bt of this.layers) {
+           if (0 === bt.volume && 0 === bt.target && !bt.sound) continue;
+           bt.target > 0 && !bt.sound && (bt.sound = this.api.playSound(this.localPlayerId, Bh, 0, bt.rate, void 0, !0));
+           const tt = (bt.target > bt.volume ? 3 : 1.2) * Rt;
+           var At;
+           if (bt.volume = bt.target > bt.volume ? Math.min(bt.target, bt.volume + tt) : Math.max(bt.target, bt.volume - tt), bt.volume <= 0 && 0 === bt.target) this.silence(bt);
+           else null === (At = bt.sound) || void 0 === At || At.setRelativeVolume(bt.volume)
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L449-L450` → after: `L1921-L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1921-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1921-L1924) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L449-L450)

```diff
-       async sendThroughRelay(ee, Qe, je) {
-         return null === this.relay ? null : await this.relay.send(ee, Qe, je, this.signal(ne(Qe.byteLength)), this.deadline)
+       dispose() {
+         for (const tt of this.timers) window.clearTimeout(tt);
+         this.timers.clear();
+         for (const tt of this.layers) tt.target = 0, this.silence(tt)
```

#### 47. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L452-L454` → after: `L1926-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1926-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1926-L1953) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L452-L454)

```diff
-       signal(ee) {
-         const Qe = (0, Me.A)(ee);
-         return void 0 === this.deadline ? Qe : (0, Me.p)([this.deadline, Qe])
+       silence(tt) {
+         var pt;
+         null === (pt = tt.sound) || void 0 === pt || pt.stop(), tt.sound = null, tt.volume = 0
+       }
+       stopLater(tt) {
+         const pt = tt.sound,
+           ht = window.setTimeout((() => {
+             this.timers.delete(ht), tt.sound === pt && 0 === tt.target && this.silence(tt)
+           }), tt.volume / 1.2 * 1e3 + 150);
+         this.timers.add(ht)
+       }
+       ahead() {
+         const [tt, pt, ht] = this.camera, [Lt, Rt, At] = this.look;
+         return [tt + 1.8 * Lt, pt + 1.8 * Rt - .35, ht + 1.8 * At]
+       }
+       later(tt, pt) {
+ ... (12 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L458-L462` → after: `L1957-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1957-L1958) · [Before (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L458-L462)

```diff
-       async requestPutUrl(ee) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
+       constructor(tt) {
+         this.api = tt, this.wait = null
```

#### 49. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L464-L472` → after: `L1960-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1960-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1960-L1969) · [Before (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L464-L472)

```diff
-       async requestPostTargets(ee) {
-         return {
-           targets: Array.from({
-             length: ee.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+       dm(tt) {
+         const pt = performance.now();
+         this.wait = {
+           min: tt.santaFlyoverMin,
+           max: tt.santaFlyoverMax,
+           start: tt.santaFlyoverStart,
+           until: pt + tt.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: pt
```

#### 50. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L475-L476` → after: `L1972-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1972-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1972-L1977) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L475-L476)

```diff
-       put() {
-         return Promise.resolve()
+       frame(tt) {
+         const pt = this.wait;
+         if (!pt) return;
+         const ht = performance.now(),
+           Lt = ht - pt.lastFrameAt;
+         pt.lastFrameAt = ht, ht > pt.until ? this.wait = null : null !== pt.loadedAt ? (pt.settledFrames = Lt <= 60 ? pt.settledFrames + 1 : 0, pt.settledFrames >= 6 && ht - pt.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L478-L479` → after: `L1979-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1979-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L1979-L1998) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L478-L479)

```diff
-       post() {
-         return Promise.resolve()
+       isLoaded(tt, pt) {
+         let {
+           min: ht,
+           max: Lt,
+           start: Rt
+         } = tt;
+         if (pt[0] < ht[0] || pt[0] > Lt[0] || pt[2] < ht[2] || pt[2] > Lt[2]) return !1;
+         const At = Jt.e.Bm,
+           bt = tt => tt.map((tt => Math.floor(tt / At))),
+           Ut = [bt(pt), bt(Rt)],
+           [Gt, et] = [bt(ht), bt(Lt)];
+         for (let kt = Gt[0]; kt <= et[0]; kt++)
+           for (let tt = Gt[1]; tt <= et[1]; tt++)
+             for (let pt = Gt[2]; pt <= et[2]; pt++) {
+               if (Ut.some((ht => {
+                   let [Lt, Rt, At] = ht;
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L482-L491` → after: `L2001-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2001-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2001-L2039) · [Before (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L482-L491)

```diff
-   },
-   43892: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Re
-     });
-     var le = je(39308),
-       Me = je.n(le);
- 
-     function ae() {
-       return Me()('(()=>{var ee={16:(ee,Qe,je)=>{function le(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Me(ee){return ee instanceof Uint8Array&&(!le()||!Buffer.isBuffer(ee))}function ae(ee){return ee  … [truncated]
+     var sh = ht(43191),
+       dh = ht(1526);
+     class Wh {
+       constructor(tt) {
+         this.api = tt, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.Km()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.Km()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.Km()
+       }
+       resend() {
+         this.sent = null, this.Km()
+       }
+       dispose() {
+ ... (23 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L495-L496` → after: `L2105-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2105-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2105-L2107) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L495-L496)

```diff
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ee, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = tt => {
+           this.element = tt, this.drawn = -1, this.drawnClosable = !1
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L498-L513` → after: `L2109-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2109-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2109-L2110) · [Before (L498-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L498-L513)

```diff
-       pack(ee) {
-         return new Promise(((Qe, je) => {
-           var le;
-           const Me = null !== (le = this.worker) && void 0 !== le ? le : this.start();
-           if (null === Me) return void je(this.failure);
-           const ae = this.nextId++;
-           this.waiting.set(ae, {
-             resolve: Qe,
-             reject: je
-           });
-           const Re = {
-             id: ae,
-             text: ee
-           };
-           Me.postMessage(Re), this.watchdog ??= this.startWatchdog()
-         }))
+       isFirstMatches() {
+         return this.introCount() < 3
```

#### 55. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L515-L516` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2112-L2113) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L515-L516)

```diff
-       forgetWaiting() {
-         this.waiting.clear(), this.stopWatchdog()
+       receiveFlyover(tt) {
+         this.armedUntil = performance.now() + tt + 3e3
```

#### 56. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L519-L526` → after: `L2116-L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2116-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2116-L2124) · [Before (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L519-L526)

```diff
-         this.fail(new Error("page recording packer closed"))
-       }
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new ae
-         } catch (ee) {
-           return this.broke(`didn't start: ${String(ee)}`), null
+         const tt = performance.now();
+         this.closable(tt) && this.fadeOut(tt, 1)
+       }
+       frame(tt) {
+         const pt = performance.now(),
+           ht = this.snowAlpha(pt);
+         if ("off" === this.stage) {
+           if (!(ht >= 1 && (!tt || pt < this.armedUntil))) return void this.draw(0);
+           this.setStage("hold", pt)
```

#### 57. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L528-L542` → after: `L2126-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2126-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2126-L2137) · [Before (L528-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L528-L542)

```diff
-         return this.worker.onmessage = ee => {
-           const {
-             id: Qe,
-             bytes: je,
-             inflatedBytes: le
-           } = ee.data, Me = this.waiting.get(Qe);
-           this.waiting.delete(Qe), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Me || void 0 === Me || Me.resolve({
-             bytes: je,
-             inflatedBytes: le
-           })
-         }, this.worker.onerror = ee => {
-           this.broke(ee.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
+         const Lt = Math.min(1, (pt - this.stageAt) / 300);
+         if ("hold" === this.stage) {
+           if (ht >= 1) return void this.draw(Lt);
+           if (!(pt < this.armedUntil)) return ht > 0 ? void this.draw(Lt * ht) : (this.setStage("off", pt), void this.draw(0));
+           this.armedUntil = 0, this.startIntro(pt, Lt)
+         }
+         if ("intro" === this.stage) {
+           if (this.drawClosable(this.closable(pt)), this.snowCleared ||= ht <= 0, !(pt >= this.introUntil || this.snowCleared && ht > 0)) return void this.draw(Lt);
+           this.fadeOut(pt, this.drawn)
+         }
+         const Rt = this.outFrom * (1 - (pt - this.stageAt) / 200);
+         Rt <= 0 && this.setStage("off", pt), this.draw(Math.max(0, Rt))
```

#### 58. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L544-L549` → after: `L2139-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2139-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2139-L2143) · [Before (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L544-L549)

```diff
-       startWatchdog() {
-         const ee = performance.now();
-         return setTimeout((() => {
-           if (!this.rearmed && performance.now() - ee > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
-           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
-         }), this.quietMs)
+       closable(tt) {
+         return "intro" === this.stage && tt - this.stageAt >= 1e3
+       }
+       setStage(tt, pt) {
+         this.stage = tt, this.stageAt = pt, this.drawClosable(!1)
```

#### 59. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L551-L552` → after: `L2145-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2145-L2147) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L551-L552)

```diff
-       stopWatchdog() {
-         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
+       startIntro(tt, pt) {
+         const ht = this.introCount();
+         kt.g.setItem(vh, ht + 1), this.introUntil = tt + (ht < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", tt), this.stageAt = tt - 300 * pt
```

#### 60. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L554-L555` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2149-L2150) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L554-L555)

```diff
-       broke(ee) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ee}`), this.fail(new Error(`page recording worker failed: ${ee}`))
+       fadeOut(tt, pt) {
+         this.outFrom = Math.max(0, pt), this.setStage("out", tt)
```

#### 61. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L557` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2152) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L557)

```diff
-       fail(ee) {
+       introCount() {
```

#### 62. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L559-L564` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2154) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L559-L564)

```diff
-         this.failure ??= ee, this.stopWatchdog(), null === (Qe = this.worker) || void 0 === Qe || Qe.terminate(), this.worker = null;
-         for (const {
-             reject: je
-           }
-           of this.waiting.values()) je(ee);
-         this.waiting.clear()
+         return null !== (tt = kt.g.getItem(vh)) && void 0 !== tt ? tt : 0
```

#### 63. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L566-L578` → after: `L2156-L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2156-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2156-L2162) · [Before (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L566-L578)

```diff
-     }
-   },
-   43873: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Me
-     });
-     var le = je(43877);
- 
-     function Me(ee) {
-       const Qe = (new TextEncoder).encode(ee);
-       return {
-         bytes: (0, le.c)(Qe),
-         inflatedBytes: Qe.byteLength
+       snowAlpha(tt) {
+         var pt, ht, Lt, Rt;
+         (null === (pt = this.fade) || void 0 === pt || !pt.isConnected) && tt - this.fadeLookedAt >= 250 && (this.fadeLookedAt = tt, this.fade = document.querySelector(`[${gh.c}]`));
+         const At = null === (ht = this.fade) || void 0 === ht ? void 0 : ht.style;
+         if (!At || "none" === At.display) return 0;
+         const bt = null !== (Lt = null === (Rt = At.backgroundColor.match(/\d+/g)) || void 0 === Rt ? void 0 : Rt.slice(0, 3).map(Number)) && void 0 !== Lt ? Lt : [];
+         return 3 === bt.length && bt.every((tt => tt >= 200)) && Number(At.opacity) || 0
```

#### 64. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L580-L611` → after: `L2164-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2164-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2164-L2169) · [Before (L580-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L580-L611)

```diff
-     }
-   },
-   43900: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ae
-     });
-     const le = 20;
-     let Me = Date.now() - performance.now();
- 
-     function ae() {
-       const ee = performance.now(),
-         Qe = Date.now();
-       return Math.abs(Qe - (ee + Me)) > le && (Me = Qe - ee), ee + Me
-     }
-   },
-   43907: (ee, Qe, je) => {
- ... (16 more removed lines; see GitHub link above)
+       draw(tt) {
+         const pt = Math.round(100 * tt) / 100;
+         this.element && pt !== this.drawn && (this.drawn = pt, this.element.style.opacity = String(pt), this.element.style.display = pt > 0 ? "flex" : "none")
+       }
+       drawClosable(tt) {
+         this.element && tt !== this.drawnClosable && (this.drawnClosable = tt, this.element.classList.toggle("Closable", tt))
```

#### 65. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L614-L622` → after: `L2172-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2172-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2172-L2210) · [Before (L614-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L614-L622)

```diff
-   },
-   43917: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me,
-       i: () => Re,
-       k: () => ae
-     });
-     var le = je(2027);
-     const Me = 32768;
+     const yh = (0, Rt.memo)((function(tt) {
+         let {
+           controller: pt
+         } = tt;
+         const {
+           t: ht
+         } = (0, mt.A)(), {
+           isTouchScreen: Lt
+         } = (0, Gt.l)(["isTouchScreen"]), At = (0, et.v)();
+         return (0, Rt.useEffect)((() => {
+           const tt = () => {
+             pt.close()
+           };
+           return window.addEventListener("pointerdown", tt, !0), () => {
+             window.removeEventListener("pointerdown", tt, !0)
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L625` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2213) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L625)

```diff
-       return (new TextEncoder).encode(ee).byteLength
+       document.body.classList.toggle("SecretSantaPodium", tt)
```

#### 67. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L627-L641` → after: `L2215-L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2215-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2215-L2237) · [Before (L627-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L627-L641)

```diff
-     const Re = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(ee, Qe, je, Me, ae) {
-         if (this.inFlightBytes + je > 49152) return await fetch(ee, Qe);
-         this.inFlightBytes += je, this.countLabel(Me, 1), null === ae || void 0 === ae || ae(!0);
-         const Re = () => {
-           this.inFlightBytes -= je, this.countLabel(Me, -1)
-         };
-         let ne;
-         try {
-           ne = await fetch(ee, {
-             ...Qe,
-             keepalive: !0
+     const xh = function(tt, pt, ht, Lt) {
+       let {
+         localPlayerId: bt
+       } = Lt;
+       const Ut = new vt((() => {
+           var tt;
+           null === (tt = Tt) || void 0 === tt || tt.wrapStarted()
+         })),
+         Gt = new Zh,
+         et = [0, 0, 0];
+       let kt = null,
+         mt = null,
+         Tt = null,
+         Ot = null,
+         rt = null,
+         ft = null,
+ ... (7 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L643` → after: `L2239-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2239-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2239-L2297) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L643)

```diff
-         } catch (re) {
+         },
+         ot = (tt, pt) => {
+           it = null, Ut.pressGift(tt.at, pt)
+         },
+         It = (tt, pt, ht) => {
+           const Lt = [0, 0, 0];
+           ht && tt.readDrawnPosition(pt.target, Lt) ? pt.first ? ot(pt, function(tt, pt, ht, Lt) {
+             const Rt = ht[0] - tt[0],
+               At = ht[1] - tt[1],
+               bt = ht[2] - tt[2],
+               Ut = Math.hypot(Rt, At, bt);
+             return 0 === Ut || Lt <= 0 ? {
+               LO: Ut,
+               awaySpeed: 0
+             } : {
+               LO: Ut,
+ ... (43 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L645-L646` → after: `L2299-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2299-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2299-L2333) · [Before (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L645-L646)

```diff
-           if (Re(), null !== (Ye = Qe.signal) && void 0 !== Ye && Ye.aborted || (0, le.d)()) throw re;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", re), null === ae || void 0 === ae || ae(!1), await fetch(ee, Qe)
+           if ("secretSantaHint" === tt) Ut.receiveHint(pt), null === (ht = Tt) || void 0 === ht || ht.receiveHint(pt);
+           else if ("secretSantaStatus" === tt) {
+             var Lt;
+             Ut.receiveStatus(pt), null === (Lt = Tt) || void 0 === Lt || Lt.receiveStatus(pt)
+           } else if ("secretSantaWrap" === tt) {
+             it && ot(it, null);
+             const {
+               santaWrapMs: tt,
+               santaWrapDone: ht
+             } = pt;
+             Ut.receiveWrap(tt, ht)
+           } else if ("secretSantaMarket" === tt) {
+             var Rt;
+             null === (Rt = Tt) || void 0 === Rt || Rt.reset(), Ut.receiveMarket(pt)
+           } else if ("secretSantaBells" === tt) {
+             var At;
+ ... (19 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L674-L702` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2338) · [Before (L674-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L674-L702)

```diff
-   43923: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(43917),
-       Me = je(1441);
-     const ae = 6e4;
-     async function Re(ee, Qe) {
-       const je = JSON.stringify(Qe);
-       try {
-         const Qe = await le.i.fetch(ee, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
-           body: je,
- ... (13 more removed lines; see GitHub link above)
+   43191: (tt, pt, ht) => {
```

#### 71. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L705` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2341) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L705)

```diff
-       f: () => Ye
+       h: () => At
```

#### 72. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L707-L710` → after: `L2343-L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2343-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2343-L2344) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L707-L710)

```diff
-     var le = je(43917);
-     const Me = 16384,
-       ae = 100,
-       Re = (0, le.k)(',"domSegments":[]');
+     const Lt = 1400,
+       Rt = .45;
```

#### 73. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L713-L745` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2347-L2348) · [Before (L713-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L713-L745)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me;
-       const {
-         domSegments: ne,
-         ...Ye
-       } = ee.manifest, re = () => ({
-         ...ee,
-         manifest: {
-           ...Ye,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), oe = (0, le.k)(JSON.stringify(re())), Ke = [];
-       let ie = {
-           request: re(),
- ... (17 more removed lines; see GitHub link above)
+       const ht = Math.max(tt, pt);
+       return ht < Lt ? Math.pow(Lt / ht, Rt) : 1
```

#### 74. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L748-L818` → after: `L2352-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/318.js#L2352-L2355) · [Before (L748-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/318.js#L748-L818)

```diff
-     function Ye(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me;
-       return ne(ee, function(ee) {
-         var Qe;
-         return [...ee.creatorGrants.map((ee => ({
-           list: "creatorGrants",
-           value: ee
-         }))), ...ee.manifest.games.map((ee => ({
-           list: "games",
-           value: ee
-         }))), ...ee.manifest.videoSegments.map((ee => ({
-           list: "videoSegments",
-           value: ee
-         }))), ...ee.manifest.telemetrySegments.map((ee => ({
-           list: "telemetrySegments",
-           value: ee
- ... (55 more removed lines; see GitHub link above)
+     function Ut(tt, pt, ht, Lt, Rt, At) {
+       if (!(Rt > 0 && Rt < At && pt > 0)) return tt;
+       const Ut = 2 * ht * Lt * (Rt / At);
+       return Ut > 0 ? Math.min(tt, bt * Ut / pt) : tt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   43996: (ee, Qe, je) => {
+   43448: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L6)

```diff
-       d: () => mr,
+       e: () => Ut,
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L234` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L9-L10) · [Before (L9-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L9-L234)

```diff
-     const le = "0.9.4",
-       Me = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: le
-       };
-     var ae = Me;
-     const Re = "$early_access_features",
-       ne = "$active_feature_flags",
-       Ye = "$feature_flag_details",
-       re = "$feature_flag_errors",
-       oe = "$feature_flag_evaluated_at",
-       Ke = "$feature_flag_request_id",
-       ie = "$minimal_flag_called_events",
-       Ae = "$enabled_feature_flags",
- ... (210 more removed lines; see GitHub link above)
+     var Lt = ht(3474);
+     let Rt = null;
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L237-L252` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L13) · [Before (L237-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L237-L252)

```diff
-       return function() {
-         var Qe = this,
-           je = arguments;
-         return new Promise((function(le, Me) {
-           var ae = ee.apply(Qe, je);
- 
-           function Re(ee) {
-             bj(ae, le, Me, Re, ne, "next", ee)
-           }
- 
-           function ne(ee) {
-             bj(ae, le, Me, Re, ne, "throw", ee)
-           }
-           Re(void 0)
-         }))
-       }
+       return null !== Rt && tt === Rt
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L274-L275` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L16-L17) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L274-L275)

```diff
-     function xj(ee, Qe, je, le, Me) {
-       return Qe > je && (le.warn("min cannot be greater than max."), Qe = je), Bj(ee) ? ee > je ? (le.warn(" cannot be  greater than max: " + je + ". Using max value instead."), je) : Qe > ee ? (le.warn(" cannot be less than min: " + Qe + ". Using min value instead."), Qe) : ee : … [truncated]
+     function bt() {
+       this.Ctt = !1, this.stopPropagation = !1, this.jtt = !1, this.disabled = !1
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L277-L293` → after: `L19-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L19-L37) · [Before (L277-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L277-L293)

```diff
-     var Ej = class {
-       constructor(ee) {
-         this._buckets = {}, this._onBucketRateLimited = ee._onBucketRateLimited, this._bucketSize = xj(ee.bucketSize, 0, 100, ee._logger), this._refillRate = xj(ee.refillRate, 0, this._bucketSize, ee._logger), this._refillInterval = xj(ee.refillInterval, 0, 864e5, ee._logger)
-       }
-       _applyRefill(ee, Qe) {
-         const je = Math.floor((Qe - ee.lastAccess) / this._refillInterval);
-         je > 0 && (ee.tokens = Math.min(ee.tokens + je * this._refillRate, this._bucketSize), ee.lastAccess = ee.lastAccess + je * this._refillInterval)
-       }
-       consumeRateLimit(ee) {
-         var Qe;
-         const je = Date.now(),
-           le = String(ee);
-         let Me = this._buckets[le];
-         return Me ? this._applyRefill(Me, je) : (Me = {
-           tokens: this._bucketSize,
-           lastAccess: je
- ... (1 more removed lines; see GitHub link above)
+     class Ut {
+       constructor(tt, pt) {
+         this.version = "0.7.0";
+         var ht = Object.assign({}, new bt, pt || {});
+         this.element = tt || document, this.Ctt = !!ht.Ctt, this.stopPropagation = !!ht.stopPropagation, this.jtt = !!ht.jtt, this.disabled = !!ht.disabled, this.filterEvents = (tt, pt) => !0, this.ignoreEvent = tt => !1, this.down = new Lt.EventEmitter, this.up = new Lt.EventEmi … [truncated]
+           dx: 0,
+           dy: 0,
+           WRt: 0,
+           uRt: 0,
+           PRt: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? et(this) : document.addEventListener("DOMContentLoaded", (tt => {
+           et(this)
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L295-L296` → after: `L39-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L39-L44) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       bind(tt) {
+         for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
+         ht.forEach((pt => {
+           var ht = this._keyBindmap[pt] || [];
+           ht.includes(tt) || (ht.push(tt), this._keyBindmap[pt] = ht)
+         })), this.state[tt] = !!this.state[tt], this.pressCount[tt] = this.pressCount[tt] || 0, this.releaseCount[tt] = this.releaseCount[tt] || 0
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L298-L483` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L46-L50) · [Before (L298-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L298-L483)

```diff
-     };
-     const Vj = "Mobile",
-       uj = "Android",
-       Zj = "Tablet",
-       Dj = "Android Tablet",
-       el = "iPad",
-       Ql = "Apple Watch",
-       jl = "Safari",
-       ll = "BlackBerry",
-       Ml = "Samsung Internet",
-       al = "Chrome",
-       Rl = "Chrome iOS",
-       nl = "Internet Explorer",
-       Yl = "Internet Explorer Mobile",
-       rl = "Opera",
-       ol = "Microsoft Edge",
- ... (170 more removed lines; see GitHub link above)
+       unbind(tt) {
+         for (var pt in this._keyBindmap) {
+           var ht = this._keyBindmap[pt],
+             Lt = ht.indexOf(tt);
+           Lt > -1 && ht.splice(Lt, 1)
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L486-L502` → after: `L53-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L53-L58) · [Before (L486-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L486-L502)

```diff
-       return Qe
-     }
- 
-     function MM(ee, Qe) {
-       if (!Qe) return ee;
-       let je = [];
-       try {
-         je = Object.keys(Qe)
-       } catch (ee) {
-         je = []
-       }
-       for (const le of je) {
-         let je;
-         try {
-           je = Qe[le]
-         } catch (ee) {
- ... (1 more removed lines; see GitHub link above)
+       getBindings() {
+         var tt = {};
+         for (var pt in this._keyBindmap) {
+           this._keyBindmap[pt].forEach((ht => {
+             tt[ht] = tt[ht] || [], tt[ht].push(pt)
+           }))
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L504-L536` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L60) · [Before (L504-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L504-L536)

```diff
-         Object.defineProperty(ee, le, {
-           value: je,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return ee
-     }
-     Date, Date;
-     const aM = 3e5;
-     var RM = class {
-       record(ee) {
-         if ("too-large" === ee.kind) return;
-         if ("retry-later" !== ee.kind) return void this.reset();
-         if (!ee.retryAfterMs) return;
- ... (17 more removed lines; see GitHub link above)
+         return tt
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L538-L539` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L62-L63) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       Pm() {
+         Gt(this.Xtt), Gt(this.pressCount), Gt(this.releaseCount)
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L563` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L68) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L563)

```diff
-       return ee ? ee.split("#")[0] : ee
+       for (var pt in tt) tt[pt] = 0
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L567-L571` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L72-L78) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L567-L571)

```diff
-       try {
-         return ee()
-       } catch (ee) {
-         return
-       }
+       window.addEventListener("keydown", Kt.bind(null, tt, !0), !1), window.addEventListener("keyup", Kt.bind(null, tt, !1), !1);
+       var pt = {
+         passive: !0
+       };
+       tt.element.addEventListener("touchstart", Ot.bind(void 0, tt), {
+         passive: !1
+       }), tt.element.addEventListener("touchend", ft.bind(void 0, tt), pt), tt.element.addEventListener("mousedown", it.bind(null, tt, !0), pt), window.document.addEventListener("mouseup", it.bind(null, tt, !1), pt), tt.element.addEventListener("touchmove", qt.bind(null, tt), pt) … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L575-L599` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L85) · [Before (L575-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L575-L599)

```diff
-       const je = setTimeout(ee, Qe);
-       return null != je && je.unref && (null == je || je.unref()), je
-     }
- 
-     function AM(ee, Qe, je) {
-       return wM.apply(this, arguments)
-     }
- 
-     function wM() {
-       return (wM = dj((function*(ee, Qe, je) {
-         let le;
-         try {
-           return yield Promise.race([ee, new Promise(((ee, Me) => {
-             le = iM((() => {
-               try {
-                 null == je || je(), ee()
- ... (9 more removed lines; see GitHub link above)
+       pt.preventDefault(), rt(pt)
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L603-L628` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L89-L97) · [Before (L603-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L603-L628)

```diff
-       return fM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
-         return typeof ee
-       } : function(ee) {
-         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
-       }, fM(ee)
-     }
- 
-     function NM(ee, Qe, je) {
-       return (Qe = function(ee) {
-         var Qe = function(ee) {
-           if ("object" != fM(ee) || !ee) return ee;
-           var Qe = ee[Symbol.toPrimitive];
-           if (void 0 !== Qe) {
-             var je = Qe.call(ee, "string");
-             if ("object" != fM(je)) return je;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
- ... (10 more removed lines; see GitHub link above)
+       let pt = !1;
+       for (let ht = 0; ht < tt.touches.length; ++ht)
+         if (tt.touches[ht].identifier === Tt) {
+           pt = !0;
+           break
+         } if (!pt) {
+         const pt = tt.changedTouches[0];
+         kt = pt.clientX, mt = pt.clientY, Tt = pt.identifier
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L632-L639` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L101) · [Before (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L632-L639)

```diff
-       var je = Object.keys(ee);
-       if (Object.getOwnPropertySymbols) {
-         var le = Object.getOwnPropertySymbols(ee);
-         Qe && (le = le.filter((function(Qe) {
-           return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
-         }))), je.push.apply(je, le)
-       }
-       return je
+       for (var ht = pt.changedTouches, Lt = 0; Lt < ht.length; ++Lt) ht[Lt].identifier === Tt && (Tt = null)
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L642-L649` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L104-L108) · [Before (L642-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L642-L649)

```diff
-     function mM(ee) {
-       for (var Qe = 1; arguments.length > Qe; Qe++) {
-         var je = null != arguments[Qe] ? arguments[Qe] : {};
-         Qe % 2 ? PM(Object(je), !0).forEach((function(Qe) {
-           NM(ee, Qe, je[Qe])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : PM(Object(je)).forEach((function(Qe) {
-           Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
-         }))
+     function Kt(tt, pt, ht) {
+       if (!tt.ignoreEvent(ht)) try {
+         Dt(tt, ht), pt && ht.isTrusted && !ht.repeat && tt._keyStates[ht.code] && jt(tt, ht.code)
+       } finally {
+         lt(ht.code, pt, tt, ht)
```

#### 18. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L688-L885` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L113-L126) · [Before (L688-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L688-L885)

```diff
-       return ee && je ? Qe.length === Object.keys(je).length && Qe.every((Qe => ee[Qe] === je[Qe])) : ee === je
-     }
-     var FM = class {
-       constructor(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = ee, this.stackParser = Qe, this.modifiers = je
-       }
-       buildFromUnknown(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const je = Qe && Qe.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           le = this.buildCoercingContext(je, Qe, 0).apply(ee),
-           Me = this.buildParsingContext(Qe),
-           ae = this.parseStacktrace(le, Me);
- ... (182 more removed lines; see GitHub link above)
+       if (!tt.ignoreEvent(ht)) try {
+         Dt(tt, ht), Ct(tt, ht, ht.button, pt)
+       } finally {
+         ! function(tt, pt, ht) {
+           if ("pointerId" in ht)
+             if (pt) {
+               if (null !== tt._touches.currID) return;
+               tt._touches.currID = ht.pointerId
+             } else {
+               if (tt._touches.currID !== ht.pointerId) return;
+               tt._touches.currID = null
+             } var Lt = "button" in ht ? ht.button + 1 : 1;
+           lt("Mouse" + Lt, pt, tt, ht)
+         }(tt, pt, ht)
```

#### 19. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L947-L965` → after: `L131-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L131-L143) · [Before (L947-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L947-L965)

```diff
-       return ee.filename === Qe.filename && ee.function === Qe.function && ee.module === Qe.module && ee.lineno === Qe.lineno && ee.colno === Qe.colno
-     }
- 
-     function sM(ee) {
-       for (let Qe = 1; 10 >= Qe; Qe++) {
-         const je = ee.length - 2 * Qe;
-         if (0 > je) break;
-         let le = !0;
-         for (let Me = 0; Qe > Me; Me++)
-           if (!HM(ee[je + Me], ee[je + Qe + Me])) {
-             le = !1;
-             break
-           } if (le) {
-           for (let le = 0; Qe > le; le++) ee[je + le] = ee[je + Qe + le];
-           return ee.length = je + Qe, {
-             start: je,
- ... (3 more removed lines; see GitHub link above)
+       var ht = pt.movementX || pt.mozMovementX || 0,
+         Lt = pt.movementY || pt.mozMovementY || 0;
+       if (pt.touches && 0 === (ht | Lt)) {
+         var Rt = function(tt) {
+           rt(tt);
+           for (let pt = 0; pt < tt.changedTouches.length; ++pt)
+             if (tt.changedTouches[pt].identifier == Tt) {
+               const ht = tt.changedTouches[pt],
+                 Lt = [ht.clientX - kt, ht.clientY - mt];
+               return kt = ht.clientX, mt = ht.clientY, Lt
+             } return console.error(`Did not find touch id ${Tt}`), [0, 0]
+         }(pt);
+         ht = Rt[0], Lt = Rt[1]
```

#### 20. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L970-L972` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L149-L161) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L970-L972)

```diff
-       const je = Qe.start + Qe.length,
-         le = kM(ee, Qe);
-       le && ee.splice(je + le === ee.length ? je : Qe.start, le)
+       Dt(tt, pt), Ct(tt, pt, -1, !1);
+       var ht = 1;
+       switch (pt.deltaMode) {
+         case 0:
+           ht = 1;
+           break;
+         case 1:
+           ht = 12;
+           break;
+         case 2:
+           ht = tt.element.clientHeight || window.innerHeight
+       }
+       tt.Xtt.WRt += (pt.deltaX || 0) * ht, tt.Xtt.uRt += (pt.deltaY || 0) * ht, tt.Xtt.PRt += (pt.deltaZ || 0) * ht
```

#### 21. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L976-L978` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L165) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L976-L978)

```diff
-       let je = Qe.start;
-       for (; je > 0 && HM(ee[je - 1], ee[je - 1 + Qe.length]);) je--;
-       return Qe.start - je
+       if (!tt.jtt) return pt.preventDefault(), !1
```

#### 22. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L982-L985` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L179) · [Before (L982-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L982-L985)

```diff
-       const je = Qe.start + Qe.length;
-       let le = je;
-       for (; ee.length > le && HM(ee[le], ee[le - Qe.length]);) le++;
-       return le - je
+       return !!tt[Qt[pt]] || ("AltRight" === pt || "ControlLeft" === pt) && "function" === typeof tt.getModifierState && !0 === tt.getModifierState("AltGraph")
```

#### 23. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L989-L1236` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L183-L188) · [Before (L989-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L989-L1236)

```diff
-       const je = Qe[0];
-       let le = ee.length - (je ? dM(ee, je) : 0);
-       for (const Me of Qe) le -= kM(ee, Me);
-       return le
-     }
- 
-     function XM(ee, Qe, je) {
-       for (let le = 0; ee.length > le; le++) {
-         const Me = ee[(Qe + le) % ee.length],
-           ae = ee[(je + le) % ee.length];
-         if (Me !== ae) return ae > Me
-       }
-       return !1
-     }
-     var xM = class {
-         match(ee) {
- ... (232 more removed lines; see GitHub link above)
+       for (var ht in tt._modifiersHeldThroughBlur = {}, Qt) tt._keyStates[ht] && (tt._modifiersHeldThroughBlur[ht] = !0);
+       pt && pt.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (tt) {
+           return !0
```

#### 24. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1238-L1252` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L190-L193) · [Before (L1238-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1238-L1252)

```diff
-       };
-     const aa = "$message",
-       Ra = "$timestamp",
-       na = new Set([aa, Ra]),
-       Ya = {
-         enabled: !0,
-         max_bytes: 32768
-       };
- 
-     function ra(ee) {
-       var Qe;
-       return ee ? {
-         enabled: null !== (Qe = ee.enabled) && void 0 !== Qe ? Qe : Ya.enabled,
-         max_bytes: Ka(ee.max_bytes, Ya.max_bytes)
-       } : mM({}, Ya)
+       }() && (clearTimeout(tt._blurRelease), tt._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var pt in tt._modifiersHeldThroughBlur = {}, tt._keyStates) tt._keyStates[pt] && !/^Mouse\d/.test(pt) && jt(tt, pt)
+       }), 160))
```

#### 25. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1316-L1330` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L197-L199) · [Before (L1316-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1316-L1330)

```diff
-       if (!Bj(ee) || 1 / 0 === ee || -1 / 0 === ee) return Qe;
-       const je = Math.floor(ee);
-       return 0 > je ? Qe : je
-     }
-     const ia = ee => {
-       if ("string" != typeof ee) return ee;
-       try {
-         return JSON.parse(ee)
-       } catch (Me) {
-         return ee
-       }
-     };
- 
-     function Aa(ee) {
-       return "string" == typeof ee || ee
+       var ht = tt._modifiersHeldThroughBlur;
+       if (ht && pt.isTrusted && document.hasFocus())
+         for (var Lt in ht) delete ht[Lt], tt._keyStates[Lt] && Lt !== pt.code && (Yt(pt, Lt) || jt(tt, Lt))
```

#### 26. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1334` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L203) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1334)

```diff
-       return "string" == typeof ee ? ee : void 0
+       return 1 === tt ? 4 : 2 === tt ? 2 : 1 << tt
```

#### 27. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1372-L1393` → after: `L206-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L206-L212) · [Before (L1372-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1372-L1393)

```diff
-     function Ga() {
-       return Ga = dj((function*(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           je = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const Qe = (new TextEncoder).encode(ee),
-             je = new globalThis.CompressionStream("gzip"),
-             Me = je.writable.getWriter(),
-             ae = Me.write(Qe).then((() => Me.close())).catch((le = dj((function*(ee) {
-               try {
-                 yield Me.abort(ee)
-               } catch (ee) {}
-               throw ee
-             })), function(ee) {
-               return le.apply(this, arguments)
-             })),
- ... (6 more removed lines; see GitHub link above)
+     function Ct(tt, pt, ht, Lt) {
+       var Rt = pt.isTrusted && "number" === typeof pt.buttons,
+         At = tt._maskedPresses || (tt._maskedPresses = {});
+       if (Lt && (At["Mouse" + (ht + 1)] = Rt && 0 !== (pt.buttons & Mt(ht))), Rt && (-1 === ht && 0 !== pt.buttons && (tt._wheelButtonsReported = !0), -1 !== ht || tt._wheelButtonsReported))
+         for (var bt = 0; bt < 5; bt++) {
+           var Ut = "Mouse" + (bt + 1);
+           bt === ht || !At[Ut] || !tt._keyStates[Ut] || pt.buttons & Mt(bt) || (At[Ut] = !1, jt(tt, Ut))
```

#### 28. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1400-L1412` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L217-L227) · [Before (L1400-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1400-L1412)

```diff
-       if (null == ee) return {};
-       var je, le, Me = function(ee, Qe) {
-         if (null == ee) return {};
-         var je = {};
-         for (var le in ee)
-           if ({}.hasOwnProperty.call(ee, le)) {
-             if (Qe.includes(le)) continue;
-             je[le] = ee[le]
-           } return je
-       }(ee, Qe);
-       if (Object.getOwnPropertySymbols) {
-         var ae = Object.getOwnPropertySymbols(ee);
-         for (le = 0; ae.length > le; le++) Qe.includes(je = ae[le]) || {}.propertyIsEnumerable.call(ee, je) && (Me[je] = ee[je])
+       const ht = {
+           code: pt,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         Lt = Rt;
+       Rt = ht;
+       try {
+         lt(pt, !1, tt, ht)
+       } finally {
+         Rt = Lt
```

#### 29. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1442-L1445` → after: `L231-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L231-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L231-L247) · [Before (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1442-L1445)

```diff
-     function Da(ee) {
-       return function(ee) {
-         return qa.test(ee)
-       }(ee) || sa.test(ee) || ba.test(ee)
+     function lt(tt, pt, ht, Lt) {
+       var Rt = ht._keyBindmap[tt];
+       Rt && (Xt(ht._keyStates[tt], pt) && (ht._keyStates[tt] = pt, Rt.forEach((tt => {
+         (!ht.filterEvents || ht.filterEvents(Lt, tt)) && function(tt, pt, ht, Lt) {
+           var Rt = pt ? ht.pressCount : ht.releaseCount;
+           Rt[tt] = (Rt[tt] || 0) + 1;
+           var At = ht._bindPressCount[tt] || 0;
+           (At += pt ? 1 : -1) < 0 && (At = 0);
+           ht._bindPressCount[tt] = At;
+           var bt = ht.state[tt];
+           if (Xt(bt, At)) {
+             ht.state[tt] = At > 0;
+             var Ut = pt ? ht.down : ht.up;
+             ht.disabled || Ut.emit(tt, Lt)
+           }
+         }(tt, pt, ht, Lt)
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1448-L1449` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L250-L251) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1448-L1449)

```diff
-     function eR(ee) {
-       return ee.split("&", 129).length > 128
+     function Xt(tt, pt) {
+       return tt ? !pt : pt
```

#### 31. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1451-L1458` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L253-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L253-L261) · [Before (L1451-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1451-L1458)

```diff
- 
-     function QR(ee, Qe, je) {
-       return Da(ee) || Qe.includes(";") && function(ee) {
-         return ee.split(";").some((ee => Da(ee.split("=", 1)[0])))
-       }(Qe) ? ga : Ca.test(Qe) ? je ? nR(Qe, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : ga : Qe
+   },
+   43322: (tt, pt, ht) => {
+     function Lt(tt, pt, ht, Lt, Rt) {
+       var At = {};
+       return Object.keys(Lt).forEach((function(tt) {
+         At[tt] = Lt[tt]
+       })), At.enumerable = !!At.enumerable, At.configurable = !!At.configurable, ("value" in At || At.initializer) && (At.writable = !0), At = ht.slice().reverse().reduce((function(ht, Lt) {
+         return Lt(tt, pt, ht) || ht
+       }), At), Rt && void 0 !== At.initializer && (At.value = At.initializer ? At.initializer.call(Rt) : void 0, At.initializer = void 0), void 0 === At.initializer && (Object.defineProperty(tt, pt, At), At = null), At
```

#### 32. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1460-L2436` → after: `L263-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L263-L267) · [Before (L1460-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L1460-L2436)

```diff
- 
-     function jR(ee, Qe) {
-       const je = new URLSearchParams;
-       let le = !1,
-         Me = !1;
-       for (const [ae, Re] of new URLSearchParams(ee)) {
-         const ee = YR(ae),
-           ne = YR(Re);
-         le || (le = ee !== ae || ne !== Re);
-         const Ye = QR(ee, ne, Qe);
-         le || (le = Ye !== ne), Me = Da(ee) || Ye !== ne, je.append(ee, Ye)
-       }
-       return {
-         changed: le,
-         lastFieldSensitive: Me,
-         serialized: je.toString()
- ... (961 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       b: () => Lt
+     })
+   },
+   43320: (tt, pt, ht) => {
```

#### 33. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2438-L2444` → after: `L269-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L269-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L269-L273) · [Before (L2438-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L2438-L2444)

```diff
-       const {
-         capture: Me = !1,
-         passive: ae = !0
-       } = null != le ? le : {};
-       null == ee || ee.addEventListener(Qe, je, {
-         capture: Me,
-         passive: ae
+       ht && Object.defineProperty(tt, pt, {
+         enumerable: ht.enumerable,
+         configurable: ht.configurable,
+         writable: ht.writable,
+         value: ht.initializer ? ht.initializer.call(Lt) : void 0
```

#### 34. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2447-L12783` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/319.js#L276-L278) · [Before (L2447-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/319.js#L2447-L12783)

```diff
- 
-     function ER(ee) {
-       return "ph_toolbar_internal" === ee.name
-     }
-     const VR = ee => {
-       if (DQ) {
-         try {
-           const Qe = ee + "=",
-             je = DQ.cookie.split(";").filter((ee => ee.length));
-           for (let ee = 0; je.length > ee; ee++) {
-             let le = je[ee];
-             for (;
-               " " == le.charAt(0);) le = le.substring(1, le.length);
-             if (0 === le.indexOf(Qe)) return decodeURIComponent(le.substring(Qe.length, le.length))
-           }
-         } catch (ee) {}
- ... (10321 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       c: () => Lt
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/320.js#L4-L91) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   44238: (ee, Qe, je) => {
+   45667: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ot,
+       c: () => et,
+       g: () => mt
+     });
+     var Lt = ht(43344),
+       Rt = ht(2395),
+       At = ht(1518),
+       bt = ht(45445),
+       Ut = ht(45451),
+       Gt = ht(45463);
+     const et = new Lt.e;
+     let kt = {};
+ 
+     function mt(tt) {
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/320.js#L93) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/320.js#L6)

```diff
-       playDocsSound: () => Ye
+       packetTapSource: () => Tt
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L29` → after: `L95-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L95-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/320.js#L95-L148) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/320.js#L8-L29)

```diff
-     var le = je(6908),
-       Me = je(39981),
-       ae = je(1426),
-       Re = je(39983);
-     const ne = new Map;
- 
-     function Ye(ee, Qe, je, Ye, re) {
-       let oe, Ke = 0;
-       if (Qe) oe = new le.Howl({
-         src: [`${ae.clientSideServerUrls.staticUrl}/sounds/music/${ee}.mp3`],
-         html5: !0,
-         volume: je
-       });
-       else {
-         const Qe = (0, Me.u)(ee);
-         Ke = Qe.ms / 1e3, oe = ne.get(ee), oe || (oe = new le.Howl({
- ... (6 more removed lines; see GitHub link above)
+     var Lt = ht(2419),
+       Rt = ht(45426),
+       At = ht(7131),
+       bt = ht(45667),
+       Ut = ht(40094),
+       Gt = ht(22),
+       et = ht(7139);
+ 
+     function kt(tt) {
+       const pt = tt.host(),
+         ht = [],
+         Lt = [NaN, NaN, NaN];
+       let At = Number.MAX_SAFE_INTEGER,
+         bt = !1;
+       if (null !== pt && void 0 !== pt && pt.isCoreRunning)
+         if (pt.api.readPosition(pt.api.localId, Lt)) {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L31-L48` → after: `L150-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L150-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/320.js#L150-L234) · [Before (L31-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/320.js#L31-L48)

```diff
-         const ee = oe.duration();
-         return Qe || ee > 0 ? ee : Ke
-       };
-       let we = !1;
-       const fe = ee => {
-           we || (we = !0, oe.off("play", Ne, ie), oe.off("end", Pe, ie), oe.off("loaderror", pe), oe.off("playerror", me, ie), Qe && oe.unload(), re.onEnd(ee))
-         },
-         Ne = () => {
-           re.onPlay(Ae())
-         },
-         Pe = () => {
-           fe(!1)
-         },
-         me = (Qe, je) => {
-           console.error(`Could not play docs sound ${ee}`, je), fe(!0)
-         },
- ... (2 more removed lines; see GitHub link above)
+           const tt = (0, Ut.k)();
+           return null !== tt && void 0 !== tt && tt.isCoreRunning ? tt : null
+         },
+         ht = [0, 0, 0];
+       return {
+         loadState: () => {
+           const ht = kt({
+               host: Ut.k,
+               ...tt
+             }),
+             Lt = pt(),
+             [At, bt, Gt] = ht.playerPosition;
+           let et = 0;
+           if (Lt && Number.isFinite(At) && Number.isFinite(bt) && Number.isFinite(Gt))
+             for (const [tt, pt, Ut] of mt) Lt.chunks.isLoaded(At + tt * Rt.L, bt + pt * Rt.L, Gt + Ut * Rt.L) || et++;
+           else et = 1;
+ ... (69 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L50-L71` → after: `L236-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/320.js#L236-L249) · [Before (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/320.js#L50-L71)

```diff
-       return oe.on("play", Ne, ie), oe.once("end", Pe, ie), oe.once("loaderror", pe), oe.once("playerror", me, ie), {
-         pause: () => {
-           oe.pause(ie)
-         },
-         resume: () => {
-           oe.play(ie)
-         },
-         seek: ee => {
-           const Qe = Ae(),
-             je = Math.max(ee, 0);
-           oe.seek(Qe > 0 ? Math.min(je, Qe) : je, ie)
-         },
-         nG: () => {
-           const ee = oe.seek(ie);
-           return "number" === typeof ee ? Math.max(0, ee) : 0
-         },
- ... (6 more removed lines; see GitHub link above)
+         for (const Lt of tt.NA) {
+           let tt = this.members.get(Lt.wA);
+           if (tt || (tt = {
+               name: null,
+               settings: {}
+             }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
+             const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
+             Object.assign(tt.settings, ht);
+             for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
+             pt.settingChanges.push({
+               playerId: Lt.wA,
+               settings: ht
+             })
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L4-L7)

```diff
-   44635: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Ne,
-       d: () => pe
+   44129: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => Hp
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L9-L614` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L8-L29) · [Before (L9-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L9-L614)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(44532),
-       Re = je(40942),
-       ne = je(40916),
-       Ye = je(44643),
-       re = je(42668),
-       oe = je(40959),
-       Ke = je(44307),
-       ie = je(41958),
-       Ae = je(41610),
-       we = je(44378),
-       fe = je(44441);
-     let Ne = (() => {
-       var ee;
-       let Qe, je, oe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te = Ye.b,
- ... (590 more removed lines; see GitHub link above)
+     let Lt = function(tt) {
+       return tt[tt.Info = 0] = "Info", tt[tt.Own = 1] = "Own", tt[tt.Present = 2] = "Present", tt[tt.Urgent = 3] = "Urgent", tt
+     }({});
+     const Rt = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
+       At = 2.5,
+       bt = 1500,
+       Ut = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var Gt = ht(64),
+       et = ht(3981),
+       kt = ht(43968),
+       mt = ht(43974),
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L617-L630` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L32-L36) · [Before (L617-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L617-L630)

```diff
-       const je = ee.type,
-         le = Ne.GetConstructorFromName(je, ee.name, Qe, ee.interaxial_distance, ee.isStereoscopicSideBySide),
-         Me = fe.c.Parse(le, ee, Qe);
-       if (void 0 !== ee.parentId && (Me._waitingParentId = ee.parentId), void 0 !== ee.parentInstanceIndex && (Me._waitingParentInstanceIndex = ee.parentInstanceIndex), Me.inputs && (Me.inputs.parse(ee), Me._setupInputs()), ee.upVector && (Me.upVector = ne.q.FromArray(ee.upVector … [truncated]
-         const Qe = ee.interaxial_distance ? {
-           interaxialDistance: ee.interaxial_distance
-         } : {};
-         Me.setCameraRigMode(ee.cameraRigMode, Qe)
-       }
-       if (ee.animations) {
-         for (let Qe = 0; Qe < ee.animations.length; Qe++) {
-           const je = ee.animations[Qe],
-             le = (0, oe.c)("BABYLON.Animation");
-           le && Me.animations.push(le.Parse(je))
+       (0, Gt.useLayoutEffect)((() => {
+         if (!pt) return;
+         const ht = document.documentElement.classList;
+         return ht.add(tt), () => {
+           ht.remove(tt)
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L632-L634` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L38) · [Before (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L632-L634)

```diff
-         Ye.b.ParseAnimationRanges(Me, ee, Qe)
-       }
-       return ee.autoAnimate && Qe.beginAnimation(Me, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), void 0 !== ee.isEnabled && Me.sG(ee.isEnabled), Me
+       }), [tt, pt])
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L636` → after: `L40-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L40-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L40-L51) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L636)

```diff
-     let me = !1;
+     var ot = ht(40803),
+       It = ht(26),
+       Qt = ht(39),
+       Yt = ht(43669);
+     const Bt = 180,
+       Dt = {
+         big: null,
+         lastBigAt: -1 / 0,
+         plate: null,
+         plateShownAt: 0,
+         waiting: []
+       };
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L638-L854` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L53-L55) · [Before (L638-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L638-L854)

```diff
-     function pe() {
-       me || (me = !0, Ne.Parse = Pe)
-     }
-   },
-   44653: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me
-     });
-     var le = je(40916);
-     class Me {
-       constructor(ee, Qe, je) {
-         this._cameraPosition = Qe, this._behavior = je, this.activeInput = !1, this.speed = 1, this.Wee = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const ee = this._scene.Dw().getDeltaTime(),
-           Qe = this._getEffectiveDeltaMs(ee);
- ... (201 more removed lines; see GitHub link above)
+     function Mt(tt, pt, ht) {
+       const [, , ...Lt] = tt;
+       return [pt, ht, ...Lt]
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1070-L1071` → after: `L58-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L58-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L58-L78) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1070-L1071)

```diff
-     function Pe() {
-       Ne || (Ne = !0, re.b.AddNodeConstructor("TargetCamera", ((ee, Qe) => () => new fe(ee, Re.q.Zero(), Qe))))
+     function Ct(tt, pt, ht) {
+       const Lt = JSON.stringify(pt.wire[1]),
+         Rt = tt.waiting.filter((tt => JSON.stringify(tt.wire[1]) !== Lt)),
+         At = pt.wire[5],
+         bt = Rt.findIndex((tt => tt.wire[5] < At)),
+         Ut = -1 === bt ? [...Rt, pt] : [...Rt.slice(0, bt), pt, ...Rt.slice(bt)];
+       if (Ut.length > 4) {
+         const tt = Ut[Ut.length - 1].wire[5];
+         Ut.splice(Ut.findIndex((pt => pt.wire[5] === tt)), 1)
+       }
+       const {
+         plate: Gt
+       } = tt, et = null !== Gt && Gt.until > ht ? {
+         ...Gt,
+         until: Math.max(ht, Math.min(Gt.until, tt.plateShownAt + 1800))
+       } : Gt;
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1081-L1096` → after: `L81-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L81-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L81-L102) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1081-L1096)

```diff
-     function ae() {
-       Me || (Me = !0, le.c.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, le.c.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, le.c.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, le.c.prototype.getAspectRatio = function(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const je = ee.viewport;
-         return this.getRenderWidth(Qe) * je.width / (this.getRenderHeight(Qe) * je.height)
-       }, le.c.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, le.c.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function jt(tt, pt) {
+       let ht = tt;
+       if (ht.big && pt >= ht.big.until + Bt && (ht = {
+           ...ht,
+           big: null
+         }), ht.plate && pt < ht.plate.until + Bt) return ht;
+       const Lt = ht.waiting.filter((tt => pt - tt.at < 8e3));
+       if (0 === Lt.length) return null === ht.plate && 0 === ht.waiting.length ? ht : {
+         ...ht,
+         plate: null,
+         waiting: []
+       };
+       const [Rt, ...At] = Lt, bt = At.length > 0 ? Math.min(Rt.wire[3], 1800) : Rt.wire[3];
+       return {
+         ...ht,
+         plate: {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1098-L1121` → after: `L104-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L104-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L104-L114) · [Before (L1098-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1098-L1121)

```diff
-   },
-   44460: (ee, Qe, je) => {
-     var le = je(44325),
-       Me = je(44462);
-     let ae = !1;
-     ae || (ae = !0, (0, Me.u)(), le.c.prototype._loadFileAsync = async function(ee, Qe, je) {
-       return await new Promise(((le, Me) => {
-         this._loadFile(ee, (ee => {
-           le(ee)
-         }), void 0, Qe, je, ((ee, Qe) => {
-           Me(Qe)
-         }))
-       }))
-     })
-   },
-   44453: (ee, Qe, je) => {
- ... (8 more removed lines; see GitHub link above)
+     const lt = "fortsRoundChanged",
+       Xt = "fortsSelfChanged",
+       st = "fortsToastChanged",
+       dt = "fortsMarkersChanged",
+       Wt = "fortsRoundEndChanged",
+       ut = "fortsFrozenByChanged",
+       Pt = "fortsItemChanged",
+       gt = "fortsBoardChanged",
+       Ft = "fortsIntroChanged",
+       nt = ["", !1, 0, 0, []],
+       vt = "snowballFortsHintsSeen";
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1124-L1144` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L117-L118) · [Before (L1124-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1124-L1144)

```diff
-       Me || (Me = !0, le.c.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, le.c.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, le.c.prototype.createRenderPassId = function(ee) {
-         const Qe = ++le.c._RenderPassIdCounter;
-         return this._renderPassNames[Qe] = ee ?? "NONAME", Qe
-       }, le.c.prototype.releaseRenderPassId = function(ee) {
-         this._renderPassNames[ee] = void 0;
-         for (let Qe = 0; Qe < this.scenes.length; ++Qe) {
-           const je = this.scenes[Qe];
-           for (let Qe = 0; Qe < je.meshes.length; ++Qe) {
-             const le = je.meshes[Qe];
-             if (le._releaseRenderPassId(ee), le.fT)
-               for (let Qe = 0; Qe < le.fT.length; ++Qe) {
-                 le.fT[Qe]._removeDrawWrapper(ee)
- ... (5 more removed lines; see GitHub link above)
+       var tt;
+       return null !== (tt = Qt.g.getItem(vt)) && void 0 !== tt ? tt : []
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1160-L1173` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L121-L124) · [Before (L1160-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1160-L1173)

```diff
-     function ae() {
-       Me || (Me = !0, le.ThinEngine.prototype.setAlphaMode = function(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[je] === ee) {
-           if (!Qe) {
-             const Qe = 0 === ee;
-             this.depthCullingState.depthMask !== Qe && (this.depthCullingState.depthMask = Qe)
-           }
-           return
-         }
-         const le = 0 === ee;
-         this._alphaState.setAlphaBlend(!le, je), this._alphaState.setAlphaMode(ee, je), Qe || (this.depthCullingState.depthMask = le), this._alphaMode[je] = ee
-       })
+     function yt(tt) {
+       var pt;
+       const ht = tt[1][0];
+       return null !== (pt = Rt.find((tt => tt === ht))) && void 0 !== pt ? pt : null
```

#### 12. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1175-L1195` → after: `L126-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L126-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L126-L251) · [Before (L1175-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1175-L1195)

```diff
-   },
-   44392: (ee, Qe, je) => {
-     var le = je(44266),
-       Me = je(42668),
-       ae = je(44273),
-       Re = je(44400),
-       ne = je(44369);
-     class Ye extends Re.e {
-       setDepthStencilTexture(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(ee, Qe), !ee) return;
-         const je = this._engine,
-           le = this._context,
-           Me = ee._hardwareTexture;
-         if (Me && ee._autoMSAAManagement && this._MSAAFramebuffer) {
-           const Qe = je._currentFramebuffer;
- ... (5 more removed lines; see GitHub link above)
+     class Nt {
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
+           protectedEndsAt: 0
+         }, this.toasts = Dt, this.intro = {
+           map: "",
+           isNew: !1,
+           modifier: "",
+ ... (110 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1197-L1199` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L253-L254) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1197-L1199)

```diff
-       _cloneRenderTargetWrapper() {
-         let ee;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (ee = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), ee.texture.isReady = !0) : ee = super._cloneRenderTargetWrapper(), ee
+       dispose() {
+         window.clearTimeout(this.toastTimer)
```

#### 14. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1201-L1202` → after: `L256-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L256-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L256-L273) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1201-L1202)

```diff
-       _swapRenderTargetWrapper(ee) {
-         super._swapRenderTargetWrapper(ee), ee._framebuffer = this._framebuffer, ee._depthStencilBuffer = this._depthStencilBuffer, ee._MSAAFramebuffer = this._MSAAFramebuffer, ee._colorTextureArray = this._colorTextureArray, ee._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       setToasts(tt) {
+         var pt;
+         window.clearTimeout(this.toastTimer);
+         const {
+           plate: ht
+         } = tt;
+         ht && ht.key !== (null === (pt = this.toasts.plate) || void 0 === pt ? void 0 : pt.key) && function(tt) {
+           const pt = yt(tt),
+             ht = Zt();
+           pt && !ht.includes(pt) && Qt.g.setItem(vt, [...ht, pt])
+         }(ht.wire), tt !== this.toasts && (this.toasts = tt, It.m.bm(st, this.toasts, !0));
+         const Lt = function(tt) {
+           const pt = [tt.big, tt.plate].filter((tt => null !== tt)).map((tt => tt.until + Bt));
+           return pt.length > 0 ? Math.min(...pt) : null
+         }(tt);
+         null !== Lt && (this.toastTimer = window.setTimeout((() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1204-L1215` → after: `L275-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L275-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L275-L297) · [Before (L1204-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1204-L1215)

```diff
-       createDepthStencilTexture() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           ae = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const ee = this._engine,
-             Qe = ee._currentFramebuffer,
-             je = this._context;
-           ee._bindUnboundFramebuffer(this._framebuffer), je.framebufferRenderbuffer(je.FRAMEBUFFER, je.DEPTH_STENCIL_ATTACHMENT, je.RENDERBUFFER, null), je.framebufferRenderbuffer(je.FRAMEBUFFER, je.DEPTH_ATTACHMENT, je.RENDERBUFFER, null), je.framebufferRenderbuffer(je.FRAMEBUFF … [truncated]
+     }
+     const wt = {
+         Ice: "snowballFortsHud:teamIce",
+         Snow: "snowballFortsHud:teamSnow"
+       },
+       xt = {
+         jingle: "snowballFortsHud:itemJingle",
+         reindeer: "snowballFortsHud:itemReindeer",
+         mistletoe: "snowballFortsHud:itemMistletoe",
+         scatter: "snowballFortsHud:itemScatter"
+       },
+       Ht = {
+         elfSpeed: {
+           name: "snowballFortsHud:modifierElfSpeed",
+           detail: "snowballFortsHud:modifierElfSpeedDetail"
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1217-L1306` → after: `L299-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L299-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L299-L367) · [Before (L1217-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1217-L1306)

```diff
-         return super.createDepthStencilTexture(ee, Qe, je, le, Me, ae)
-       }
-       shareDepth(ee) {
-         super.shareDepth(ee);
-         const Qe = this._context,
-           je = this._depthStencilBuffer,
-           le = ee._MSAAFramebuffer || ee._framebuffer,
-           Me = this._engine;
-         ee._depthStencilBuffer && ee._depthStencilBuffer !== je && Qe.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = je;
-         const ae = ee._generateStencilBuffer ? Qe.DEPTH_STENCIL_ATTACHMENT : Qe.DEPTH_ATTACHMENT;
-         Me._bindUnboundFramebuffer(le), Qe.framebufferRenderbuffer(Qe.FRAMEBUFFER, ae, Qe.RENDERBUFFER, je), Me._bindUnboundFramebuffer(null)
-       }
-       _bindTextureRenderTarget(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           je = arguments.length > 2 ? arguments[2] : void 0,
-           le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
- ... (74 more removed lines; see GitHub link above)
+       },
+       Vt = {
+         snowdrift: {
+           title: "snowballFortsHud:momentSnowdrift",
+           detail: "snowballFortsHud:momentSnowdriftDetail"
+         },
+         crumble: {
+           title: "snowballFortsHud:momentCrumble",
+           detail: "snowballFortsHud:momentCrumbleDetail"
+         },
+         avalanche: {
+           title: "snowballFortsHud:momentAvalanche",
+           detail: "snowballFortsHud:momentAvalancheDetail"
+         },
+         sleighRun: {
+           title: "snowballFortsHud:momentSleighRun",
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1308-L1322` → after: `L369-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L369-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L369-L398) · [Before (L1308-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1308-L1322)

```diff
-       } else this.updateRenderTargetTextureSampleCount(je, Ye);
-       return je
-     }, ae.ThinEngine.prototype._createDepthStencilTexture = function(ee, Qe, je) {
-       const ae = this._gl,
-         Re = ee.layers || 0,
-         Ye = ee.depth || 0;
-       let re = ae.TEXTURE_2D;
-       0 !== Re ? re = ae.TEXTURE_2D_ARRAY : 0 !== Ye && (re = ae.TEXTURE_3D);
-       const oe = new le.c(this, 12);
-       if (oe.label = Qe.label, !this._caps.depthTextureExtension) return Me.d.Error("Depth texture is not supported by your browser or hardware."), oe;
-       const Ke = {
-         bilinearFiltering: !1,
-         comparisonFunction: 0,
-         generateStencil: !1,
-         ...Qe
+       },
+       ct = {
+         throw: ["snowballFortsHud:toastThrow", ""],
+         blizzard: ["snowballFortsHud:toastBlizzard", "snowballFortsHud:toastBlizzardDetail"],
+         suddenDeath: ["snowballFortsHud:toastSuddenDeath", "snowballFortsHud:toastSuddenDeathDetail"],
+         buildHint: ["snowballFortsHud:toastBuildHint", "snowballFortsHud:toastBuildHintDetail"],
+         hutThrow: ["snowballFortsHud:toastHutThrow", "snowballFortsHud:toastHutThrowDetail"],
+         cantCross: ["snowballFortsHud:toastCantCross", "snowballFortsHud:toastCantCrossDetail"],
+         buildOnYourSide: ["snowballFortsHud:toastBuildOnYourSide", "snowballFortsHud:toastBuildOnYourSideDetail"],
+         friendFrozen: ["snowballFortsHud:toastFriendFrozen", "snowballFortsHud:toastFriendFrozenDetail"],
+         warmGot: ["snowballFortsHud:toastWarmGot", "snowballFortsHud:toastWarmGotDetail"],
+         fortDanger: ["snowballFortsHud:toastFortDanger", "snowballFortsHud:toastFortDangerDetail"],
+         lobbyStar: ["snowballFortsHud:toastLobbyStar", "snowballFortsHud:toastLobbyStarDetail"],
+         mvp: ["snowballFortsHud:toastMvp", "snowballFortsHud:toastMvpDetail"],
+         teamNeedsYou: ["snowballFortsHud:toastTeamNeedsYou", "snowballFortsHud:toastTeamNeedsYouDetail"],
+         warmReady: ["snowballFortsHud:toastWarmReady", "snowballFortsHud:toastInYourHotbar"],
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1324-L1387` → after: `L400-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L400-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L400-L432) · [Before (L1324-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1324-L1387)

```diff
-       if (this._bindTextureDirectly(re, oe, !0), this._setupDepthStencilTexture(oe, ee, 0 !== Ke.comparisonFunction && Ke.bilinearFiltering, Ke.comparisonFunction, Ke.samples), void 0 !== Ke.depthTextureFormat) {
-         if (15 !== Ke.depthTextureFormat && 16 !== Ke.depthTextureFormat && 17 !== Ke.depthTextureFormat && 13 !== Ke.depthTextureFormat && 14 !== Ke.depthTextureFormat && 18 !== Ke.depthTextureFormat) return Me.d.Error(`Depth texture ${Ke.depthTextureFormat} format is not suppor … [truncated]
-         oe.format = Ke.depthTextureFormat
-       } else oe.format = Ke.generateStencil ? 13 : 16;
-       const ie = (0, ne.e)(oe.format),
-         Ae = this._getWebGLTextureTypeFromDepthTextureFormat(oe.format),
-         we = ie ? ae.DEPTH_STENCIL : ae.DEPTH_COMPONENT,
-         fe = this._getInternalFormatFromDepthTextureFormat(oe.format, !0, ie);
-       return oe.is2DArray ? ae.texImage3D(re, 0, fe, oe.width, oe.height, Re, 0, we, Ae, null) : oe.is3D ? ae.texImage3D(re, 0, fe, oe.width, oe.height, Ye, 0, we, Ae, null) : ae.texImage2D(re, 0, fe, oe.width, oe.height, 0, we, Ae, null), this._bindTextureDirectly(re, null), thi … [truncated]
-     }, ae.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ee, Qe) {
-       if (this.Lf < 2 || !ee) return 1;
-       if (ee.samples === Qe) return Qe;
-       const je = this._gl;
-       Qe = Math.min(Qe, this.getCaps().maxMSAASamples), ee._depthStencilBuffer && (je.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = null), ee._MSAAFramebuffer && (je.deleteFramebuffer(ee._MSAAFramebuffer), ee._MSAAFramebuffer = null);
-       const le = ee.texture?._hardwareTexture;
-       if (le?.releaseMSAARenderBuffers(), ee.texture && Qe > 1 && "function" === typeof je.renderbufferStorageMultisample) {
- ... (48 more removed lines; see GitHub link above)
+ 
+     function St(tt) {
+       return tt.length > 12 ? `${tt.slice(0,12)}\u2026` : tt
+     }
+     var Jt = ht(1504);
+ 
+     function tp(tt) {
+       let {
+         className: pt
+       } = tt;
+       return (0, Jt.jsx)("svg", {
+         className: pt,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, Jt.jsx)("g", {
+           stroke: "currentColor",
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1389-L1405` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L434) · [Before (L1389-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1389-L1405)

```diff
-     }();
-     var Re = je(44266),
-       ne = je(42668),
-       Ye = je(44362);
-     let re = !1;
-     ! function() {
-       function ee(ee, Qe, je, le) {
-         let Me, ae = 1;
-         1 === le ? Me = new Float32Array(Qe * je * 4) : 2 === le ? (Me = new Uint16Array(Qe * je * 4), ae = 15360) : Me = 7 === le ? new Uint32Array(Qe * je * 4) : new Uint8Array(Qe * je * 4);
-         for (let Re = 0; Re < Qe; Re++)
-           for (let le = 0; le < je; le++) {
-             const je = 3 * (le * Qe + Re),
-               ne = 4 * (le * Qe + Re);
-             Me[ne + 0] = ee[je + 0], Me[ne + 1] = ee[je + 1], Me[ne + 2] = ee[je + 2], Me[ne + 3] = ae
-           }
-         return Me
- ... (1 more removed lines; see GitHub link above)
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1407-L1418` → after: `L436-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L436-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L436-L481) · [Before (L1407-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1407-L1418)

```diff
-       function Qe(ee) {
-         return function(Qe, je, le, Me, ae, ne, Ye, re) {
-           let oe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const ie = ee ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Ae = ee ? 10 : 11,
-             we = new Re.c(this, Ae);
-           we.baseWidth = je, we.baseHeight = le, we.baseDepth = Me, we.width = je, we.height = le, we.depth = Me, we.format = ae, we.type = Ke, we.generateMipMaps = ne, we.samplingMode = re, ee ? we.is3D = !0 : we.is2DArray = !0, this._doNotHandleContextLost || (we._bufferView =  … [truncated]
-           const fe = this._getSamplingParameters(re, ne);
-           return this._gl.texParameteri(ie, this._gl.TEXTURE_MAG_FILTER, fe.mag), this._gl.texParameteri(ie, this._gl.TEXTURE_MIN_FILTER, fe.min), ne && this._gl.generateMipmap(ie), this._bindTextureDirectly(ie, null), this._internalTexturesCache.push(we), we
-         }
-       }
+     function pp(tt) {
+       let {
+         className: pt
+       } = tt;
+       return (0, Jt.jsxs)("svg", {
+         className: pt,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, Jt.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, Jt.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1420-L1465` → after: `L483-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L483-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L483-L545) · [Before (L1420-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1420-L1465)

```diff
-       function je(ee) {
-         return function(Qe, je, le, Me) {
-           let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const ne = ee ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Ye = this._getWebGLTextureType(Re),
-             re = this._getInternalFormat(le),
-             oe = this._getRGBABufferInternalSizedFormat(Re, le);
-           this._bindTextureDirectly(ne, Qe, !0), this._unpackFlipY(void 0 === Me || !!Me), this._doNotHandleContextLost || (Qe._bufferView = je, Qe.format = le, Qe.invertY = Me, Qe._compression = ae), Qe.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), ae && … [truncated]
-         }
-       }
-       re || (re = !0, Me.ThinEngine.prototype.updateRawTexture = function(ee, Qe, je, le) {
-         let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!ee) return;
- ... (30 more removed lines; see GitHub link above)
+     function hp(tt) {
+       let {
+         className: pt
+       } = tt;
+       return (0, Jt.jsxs)("svg", {
+         className: pt,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, Jt.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, Jt.jsx)("rect", {
+           x: "2",
+ ... (47 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1467-L1512` → after: `L547-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L547-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L547-L580) · [Before (L1467-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1467-L1512)

```diff
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ie, !0), ee && Me && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
-         const Pe = this._getSamplingParameters(re, Me);
-         return Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MAG_FILTER, Pe.mag), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MIN_FILTER, Pe.min), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_WRAP_S, Ke.CLAMP_TO_EDGE), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_ … [truncated]
-       }, Me.ThinEngine.prototype.updateRawCubeTexture = function(Qe, je, le, Me, ae) {
-         let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         Qe._bufferViewArray = je, Qe.format = le, Qe.type = Me, Qe.invertY = ae, Qe._compression = Re;
-         const re = this._gl,
-           oe = this._getWebGLTextureType(Me);
-         let Ke = this._getInternalFormat(le);
-         const ie = this._getRGBABufferInternalSizedFormat(Me);
-         let Ae = !1;
-         Ke === re.RGB && (Ke = re.RGBA, Ae = !0), this._bindTextureDirectly(re.TEXTURE_CUBE_MAP, Qe, !0), this._unpackFlipY(void 0 === ae || !!ae), Qe.width % 4 !== 0 && re.pixelStorei(re.UNPACK_ALIGNMENT, 1);
-         for (let Ye = 0; Ye < 6; Ye++) {
-           let le = je[Ye];
-           Re ? re.compressedTexImage2D(re.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, ne, this.getCaps().s3tc[Re], Qe.width, Qe.height, 0, le) : (Ae && (le = ee(le, Qe.width, Qe.height, Me)), re.texImage2D(re.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, ne, ie, Qe.width, Qe.height, 0, Ke, oe, le))
- ... (30 more removed lines; see GitHub link above)
+       },
+       bp = (0, Gt.memo)((function(tt) {
+         let {
+           store: pt
+         } = tt;
+         const {
+           t: ht
+         } = (0, ft.A)(), Lt = (0, it.i)(Wt, pt.roundEnd), Rt = Math.max(0, Math.ceil((0, ot.i)(Lt.closesAt))), At = "roundEnd" === Lt.wire[0];
+         if (qt("FortsStateRoundOver", At), !At) return null;
+         const [, bt, Ut, Gt, et, kt, , mt, Tt, rt] = Lt.wire;
+         return (0, Jt.jsxs)("div", {
+           className: Ot()("FortsRoundEnd", `Result-${bt}`, Ut && `Winner-${Ut}`),
+           children: [(0, Jt.jsx)("div", {
+             className: "FortsRibbonWrap",
+             children: (0, Jt.jsx)("div", {
+               className: "FortsRibbon",
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1514-L1564` → after: `L582-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L582-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L582-L674) · [Before (L1514-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1514-L1564)

```diff
-               }
-               this._bindTextureDirectly(Ae.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(we, Re, Me, ae, ie);
-             we.isReady = !0, je?.removePendingData(we), we.onLoadedObservable.notifyObservers(we), we.onLoadedObservable.clear(), re && re()
-           };
-         return this._loadFile(Qe, (ee => {
-           Ne(ee).catch((ee => {
-             fe(void 0, ee)
-           }))
-         }), void 0, je?.offlineProvider, !0, fe), we
-       }, Me.ThinEngine.prototype.createRawTexture2DArray = Qe(!1), Me.ThinEngine.prototype.createRawTexture3D = Qe(!0), Me.ThinEngine.prototype.updateRawTexture2DArray = je(!1), Me.ThinEngine.prototype.updateRawTexture3D = je(!0))
-     }();
-     var oe = je(44300);
-     let Ke = !1;
-     Ke || (Ke = !0, Me.ThinEngine.prototype._readTexturePixelsSync = function(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
- ... (35 more removed lines; see GitHub link above)
+               }), (0, Jt.jsx)("b", {
+                 style: {
+                   left: Gt / et * 100 + "%"
+                 }
+               })]
+             }), (0, Jt.jsx)(pp, {
+               className: "FortsRoundEndCrest Snow"
+             })]
+           }), (0, Jt.jsx)("div", {
+             className: "FortsRoundEndYou",
+             children: ht("snowballFortsHud:youStats", {
+               freezes: Tt,
+               thaws: rt
+             })
+           }), kt.length > 0 && (0, Jt.jsx)("div", {
+             className: "FortsAwards",
+ ... (77 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1566-L1709` → after: `L676-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L676-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L676-L747) · [Before (L1566-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1566-L1709)

```diff
-         Me = this._gl;
-       this._bindTextureDirectly(Me.TEXTURE_CUBE_MAP, je, !0), this._setupDepthStencilTexture(je, ee, le.bilinearFiltering, le.comparisonFunction);
-       for (let ae = 0; ae < 6; ae++) le.generateStencil ? Me.texImage2D(Me.TEXTURE_CUBE_MAP_POSITIVE_X + ae, 0, Me.DEPTH24_STENCIL8, ee, ee, 0, Me.DEPTH_STENCIL, Me.UNSIGNED_INT_24_8, null) : Me.texImage2D(Me.TEXTURE_CUBE_MAP_POSITIVE_X + ae, 0, Me.DEPTH_COMPONENT24, ee, ee, 0, M … [truncated]
-       return this._bindTextureDirectly(Me.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(je), je
-     }, Me.ThinEngine.prototype._setCubeMapTextureParams = function(ee, Qe, je) {
-       const le = this._gl;
-       le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_MAG_FILTER, le.LINEAR), le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_MIN_FILTER, Qe ? le.LINEAR_MIPMAP_LINEAR : le.LINEAR), le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_WRAP_S, le.CLAMP_TO_EDGE), le.texParameteri(le.T … [truncated]
-     }, Me.ThinEngine.prototype.createCubeTexture = function(ee, Qe, je, le) {
-       let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Re = arguments.length > 6 ? arguments[6] : void 0,
-         re = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         oe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-         ie = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
-         Ae = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
- ... (128 more removed lines; see GitHub link above)
+         fill: "Gold"
+       },
+       jingle: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsx)("path", {
+               d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
+               fill: "#ffcc4d",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+ ... (56 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1711-L1712` → after: `L749-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L749-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L749-L796) · [Before (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1711-L1712)

```diff
-       set: function(ee) {
-         this._loadingScreen = ee
+       reindeer: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsxs)("g", {
+               stroke: "#b9773e",
+               strokeWidth: "2.2",
+               strokeLinecap: "round",
+               fill: "none",
+               children: [(0, Jt.jsx)("path", {
+                 d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
+ ... (32 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1714-L1718` → after: `L798-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L798-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L798-L847) · [Before (L1714-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1714-L1718)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(ve.c.prototype, "loadingUIText", {
-       set: function(ee) {
-         this.loadingScreen.loadingUIText = ee
+       mistletoe: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsx)("path", {
+               d: "M12 2 L12 8",
+               stroke: "#c8102e",
+               strokeWidth: "2",
+               strokeLinecap: "round"
+             }), (0, Jt.jsx)("path", {
+               d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1720-L1724` → after: `L849-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L849-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L849-L870) · [Before (L1720-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1720-L1724)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(ve.c.prototype, "loadingUIBackgroundColor", {
-       set: function(ee) {
-         this.loadingScreen.loadingUIBackgroundColor = ee
+       warm: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsx)("path", {
+               d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
+               fill: "#ff7a1a",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, Jt.jsx)("path", {
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1726-L1882` → after: `L872-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L872-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L872-L908) · [Before (L1726-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1726-L1882)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), (0, je(44375).c)();
-     let he = !1;
-     he || (he = !0, ve.c.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, ve.c.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, ve.c.prototype.setDepthFunction = function(ee) {
-       this._depthCullingState.depthFunc = ee
-     }, ve.c.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, ve.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, ve.c.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (141 more removed lines; see GitHub link above)
+       snowflake: {
+         Icon: tp,
+         fill: "Ice"
+       },
+       snowman: {
+         Icon: pp,
+         fill: "Ice"
+       },
+       star: {
+         Icon: Lp,
+         fill: "Pine"
+       },
+       wall: {
+         Icon: function(tt) {
+           let {
+             className: pt
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1885-L1910` → after: `L927-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L927-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L927-L963) · [Before (L1885-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1885-L1910)

```diff
-     class Ye {
-       constructor(ee) {
-         this._samples = new Array(ee), this.reset()
-       }
-       add(ee) {
-         let Qe;
-         if (this.isSaturated()) {
-           const ee = this._samples[this._pos];
-           Qe = ee - this.average, this.average -= Qe / (this._sampleCount - 1), this._m2 -= Qe * (ee - this.average)
-         } else this._sampleCount++;
-         Qe = ee - this.average, this.average += Qe / this._sampleCount, this._m2 += Qe * (ee - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ee, this._pos++, this._pos %= this._samples.length
-       }
-       history(ee) {
-         if (ee >= this._sampleCount || ee >= this._samples.length) return 0;
-         const Qe = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(Qe - ee)]
- ... (10 more removed lines; see GitHub link above)
+     const mp = "snowballFortsIntroShown";
+ 
+     function Tp(tt) {
+       var pt;
+       const ht = (0, it.i)(Ft, tt.intro),
+         [Lt, Rt] = (0, Gt.useState)(null);
+       (0, Gt.useEffect)((() => {
+         var tt;
+         const pt = performance.now();
+         if (ht.until <= pt) return;
+         const Lt = null !== (tt = Qt.g.getItem(mp)) && void 0 !== tt ? tt : 0;
+         Qt.g.setItem(mp, Lt + 1);
+         const At = Lt < 3;
+         Rt({
+           view: ht,
+           card: At,
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1920-L1977` → after: `L968-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L968-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L968-L979) · [Before (L1920-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1920-L1977)

```diff
-       const Qe = function(ee) {
-         if (!(0, Ae.e)() || !document.body) return null;
-         const Qe = document.createElement("span");
-         Qe.textContent = "Hg", Qe.style.font = ee;
-         const je = document.createElement("div");
-         je.style.display = "inline-block", je.style.width = "1px", je.style.height = "0px", je.style.verticalAlign = "bottom";
-         const le = document.createElement("div");
-         let Me, ae;
-         le.style.whiteSpace = "nowrap", le.appendChild(Qe), le.appendChild(je), document.body.appendChild(le);
-         try {
-           ae = je.getBoundingClientRect().top - Qe.getBoundingClientRect().top, je.style.verticalAlign = "baseline", Me = je.getBoundingClientRect().top - Qe.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(le)
-         }
-         const Re = {
-           ascent: Me,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         view: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)();
+       return (0, Jt.jsxs)(Jt.Fragment, {
+         children: [pt.map, pt.isNew && (0, Jt.jsx)("span", {
+           className: "FortsNewMap",
+           children: ht("clientGameLobby:new")
+         }), pt.modifier && `${pt.map?" \xb7 ":""}${ht(Ht[pt.modifier].name)}`]
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1981` → after: `L983-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L983-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L983-L1048) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1981)

```diff
-       return Number.isFinite(ee.ascent) && Number.isFinite(ee.height) && Number.isFinite(ee.descent) && ee.height > 0
+       var pt, ht;
+       let {
+         shown: Lt,
+         team: Rt,
+         close: At
+       } = tt;
+       const {
+         t: bt
+       } = (0, ft.A)(), {
+         isTouchScreen: Ut
+       } = (0, Up.l)(["isTouchScreen"]), et = (0, Gp.v)(), [kt, mt] = (0, Gt.useState)(null), {
+         top: Tt
+       } = (0, Kt.r)(kt), rt = null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.card) && void 0 !== pt && pt;
+       qt("FortsStateIntro", rt);
+       const it = null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.closableAt) && void 0 !== ht ? ht : 0;
+       if ((0, Gt.useEffect)((() => {
+ ... (50 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1985-L1990` → after: `L1052-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1052-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1052-L1074) · [Before (L1985-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1985-L1990)

```diff
-       if (ee.requestPointerLock) {
-         const Qe = ee.requestPointerLock();
-         Qe instanceof Promise ? Qe.then((() => {
-           ee.focus()
-         })).catch((() => {})) : ee.focus()
-       }
+       let {
+         shown: pt,
+         team: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)();
+       if (!pt || pt.card) return null;
+       const Rt = Boolean(pt.view.map || pt.view.modifier);
+       return (0, Jt.jsxs)("div", {
+         className: Ot()("FortsTeamChip", `Team-${ht}`),
+         children: ["Ice" === ht ? (0, Jt.jsx)(tp, {
+           className: "FortsTeamChipCrest"
+         }) : (0, Jt.jsx)(pp, {
+           className: "FortsTeamChipCrest"
+         }), (0, Jt.jsx)("b", {
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1992-L2277` → after: `L1076-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1076-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1076-L1090) · [Before (L1992-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L1992-L2277)

```diff
-     var Pe = je(44372),
-       me = je(44319),
-       pe = je(44375),
-       ce = je(44378);
-     class ve extends ae.ThinEngine {
-       static get NpmPackage() {
-         return ie.c.NpmPackage
-       }
-       static get Version() {
-         return ie.c.Version
-       }
-       static get Instances() {
-         return Me.b.Instances
-       }
-       static get LastCreatedEngine() {
-         return Me.b.LastCreatedEngine
- ... (270 more removed lines; see GitHub link above)
+ 
+     function Kp(tt) {
+       let {
+         icon: pt,
+         text: ht
+       } = tt;
+       return (0, Jt.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, Jt.jsx)(kp, {
+           icon: pt,
+           className: "FortsStepBadge"
+         }), (0, Jt.jsx)("span", {
+           children: ht
+         })]
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2279-L6324` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1092-L1093) · [Before (L2279-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L2279-L6324)

```diff
-     ve.ALPHA_DISABLE = 0, ve.ALPHA_ADD = 1, ve.ALPHA_COMBINE = 2, ve.ALPHA_SUBTRACT = 3, ve.ALPHA_MULTIPLY = 4, ve.ALPHA_MAXIMIZED = 5, ve.ALPHA_ONEONE = 6, ve.ALPHA_PREMULTIPLIED = 7, ve.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, ve.ALPHA_INTERPOLATE = 9, ve.ALPHA_SCREENMODE = 10, ve.D … [truncated]
-   },
-   44400: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me
-     });
-     var le = je(44369);
-     class Me {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(ee) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ee, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, e … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
- ... (4030 more removed lines; see GitHub link above)
+     var ip = ht(43674),
+       qp = ht(43677);
```

#### 35. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6326-L6874` → after: `L1095-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1095-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1095-L1120) · [Before (L6326-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L6326-L6874)

```diff
-     function De() {
-       Ze || (Ze = !0, (0, Ie.e)("BABYLON.Mesh", ue))
-     }(le = ue.prototype).VV ?? (le.VV = (0, He.k)("Mesh", "VV")), (Me = ue.prototype).simplify ?? (Me.simplify = (0, He.k)("Mesh", "simplify")), (ae = ue.prototype).thinInstanceAdd ?? (ae.thinInstanceAdd = (0, He.k)("Mesh", "thinInstanceAdd")), (Re = ue.prototype).thinInstanceAdd … [truncated]
-   },
-   44852: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => we
-     });
-     var le = je(44416),
-       Me = je(40916),
-       ae = je(44558),
-       Re = je(44307),
-       ne = je(41046),
-       Ye = je(42668),
-       re = je(44419),
-       oe = je(44849),
- ... (533 more removed lines; see GitHub link above)
+     function op(tt) {
+       let {
+         store: pt,
+         roundOver: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)(), {
+         wire: Rt,
+         startsAt: At
+       } = (0, it.i)(gt, pt.board), [bt, Ut, , Gt] = Rt, et = Gt > 0;
+       return !bt || ht && !et ? null : (0, Jt.jsx)(ip.e, {
+         status: (0, Jt.jsx)(qp.j, {
+           waiting: et,
+           waitingFor: Gt,
+           startsAt: At,
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6877-L6878` → after: `L1123-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1123-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1123-L1152) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L6877-L6878)

```diff
-       const Qe = ee.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return Qe instanceof Float32Array || Qe instanceof Uint16Array
+       let {
+         store: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)(), Lt = (0, it.i)(gt, pt.board).wire[4];
+       return 0 === Lt.length ? null : (0, Jt.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [(0, Jt.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+           children: [(0, Jt.jsx)(Lp, {
+             className: "FortsStarBoardIcon"
+           }), ht("snowballFortsHud:starBoard")]
+         }), Lt.map(((tt, pt) => {
+           let [ht, Lt] = tt;
+           return (0, Jt.jsxs)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6881-L6888` → after: `L1161-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1161-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1161-L1202) · [Before (L6881-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L6881-L6888)

```diff
-     function oe(ee, Qe, je, le) {
-       je.yje(Number.POSITIVE_INFINITY), le.yje(Number.NEGATIVE_INFINITY);
-       for (let Me = 0; Me < 3 * Qe; Me += 3) {
-         const Qe = ee[Me],
-           ae = ee[Me + 1],
-           Re = ee[Me + 2];
-         Qe < je.x && (je.x = Qe), ae < je.y && (je.y = ae), Re < je.z && (je.z = Re), Qe > le.x && (le.x = Qe), ae > le.y && (le.y = ae), Re > le.z && (le.z = Re)
-       }
+     function Yp(tt) {
+       let {
+         store: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)(), Lt = (0, it.i)(Pt, pt.item), Rt = (0, ot.i)(Lt.endsAt);
+       if (!Lt.item || Rt <= 0) return null;
+       const At = Ut[Lt.item];
+       return (0, Jt.jsxs)("div", {
+         className: Ot()("FortsItemChip", `Item-${Lt.item}`),
+         children: [(0, Jt.jsx)(kp, {
+           icon: Lt.item,
+           className: "FortsItemBadge"
+         }), (0, Jt.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6891-L6892` → after: `L1230-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1230-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1230-L1280) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L6891-L6892)

```diff
-     function Ke(ee, Qe, je) {
-       je && (ee.x -= ee.x * je.x + je.y, ee.y -= ee.y * je.x + je.y, ee.z -= ee.z * je.x + je.y, Qe.x += Qe.x * je.x + je.y, Qe.y += Qe.y * je.x + je.y, Qe.z += Qe.z * je.x + je.y)
+     function Cp(tt) {
+       let {
+         store: pt,
+         reticle: ht,
+         markers: Lt
+       } = tt;
+       const Rt = (0, it.i)(lt, pt.round),
+         At = (0, it.i)(Xt, pt.self),
+         bt = (0, it.i)(st, pt.toasts),
+         Ut = (0, it.i)(dt, pt.markers),
+         Gt = (0, it.i)(ut, pt.frozenBy),
+         et = "roundEnd" === (0, it.i)(Wt, pt.roundEnd).wire[0],
+         kt = "round" === Rt.wire[0] ? Rt.wire[1] : null,
+         mt = Tp(pt);
+       return (0, Jt.jsxs)(Jt.Fragment, {
+         children: [(0, Jt.jsx)(dp, {
+ ... (35 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6895-L6900` → after: `L1356-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1356-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1356-L1381) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L6895-L6900)

```diff
-     function ie(ee, Qe, je, Me, ae) {
-       const Re = le.m.Qf[7],
-         ne = le.m.Qf[8];
-       for (let Ye = 0; Ye < 2; ++Ye)
-         for (let re = 0; re < 2; ++re)
-           for (let oe = 0; oe < 2; ++oe) Re.set(Ye ? Qe.x : ee.x, re ? Qe.y : ee.y, oe ? Qe.z : ee.z), le.q.TransformCoordinatesToRef(Re, je, ne), Me.minimizeInPlace(ne), ae.maximizeInPlace(ne)
+     function lp(tt) {
+       let {
+         round: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)(), Lt = Math.max(0, Math.ceil((0, ot.i)(pt.endsAt)));
+       if ("round" !== pt.wire[0]) return null;
+       const Rt = pt.wire[5],
+         At = "starting" === Rt ? Math.ceil(pt.wire[4] / 1e3) : Lt,
+         bt = "starting" !== Rt && Lt <= 10;
+       return (0, Jt.jsxs)("div", {
+         className: Ot()("FortsClock", {
+           Urgent: bt
+         }),
+         children: ["blizzard" === Rt && (0, Jt.jsx)("span", {
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6903-L6905` → after: `L1414-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1414-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1414-L1467) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L6903-L6905)

```diff
-     function Ae(ee, Qe, je, Me, ae) {
-       const Re = le.m.Qf[7];
-       for (let ne = 0; ne < 3 * Qe; ne += 3) le.q.TransformCoordinatesFromFloatsToRef(ee[ne], ee[ne + 1], ee[ne + 2], je, Re), Me.minimizeInPlace(Re), ae.maximizeInPlace(Re)
+     function sp(tt) {
+       let {
+         self: pt,
+         frozenByName: ht,
+         markers: Lt
+       } = tt;
+       const {
+         t: Rt
+       } = (0, ft.A)(), At = (0, ot.i)(pt.frozenEndsAt), bt = 0 !== pt.frozenEndsAt && At > 0, Ut = (0, ot.i)(pt.protectedEndsAt) > 0 && 0 !== pt.protectedEndsAt;
+       return qt("FortsStateFrozen", bt), bt ? (0, Jt.jsxs)("div", {
+         className: Ot()("FortsFrozen", {
+           Thawing: pt.thawing
+         }),
+         children: [(0, Jt.jsx)("div", {
+           className: "FortsFrost"
+         }), (0, Jt.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6907-L7065` → after: `L1469-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1469-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1469-L1564) · [Before (L6907-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L6907-L7065)

```diff
-     let we = !1;
-     we || (we = !0, Re.b.prototype.thinInstanceAdd = function(ee) {
-       let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.yE().Dw().getCaps().instancedArrays) return Me.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ee) ? ee.length : 1);
-       const je = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(ee))
-         for (let le = 0; le < ee.length; ++le) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ee[le], le === ee.length - 1 && Qe);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ee, Qe);
-       return je
-     }, Re.b.prototype.thinInstanceAddSelf = function() {
-       let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       return this.thinInstanceAdd(le.b.IdentityReadOnly, ee)
-     }, Re.b.prototype.thinInstanceRegisterAttribute = function(ee, Qe) {
-       ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind), this.removeVerticesData(ee), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ee] = Qe, this._userThinInstanceBuffersStorage.sizes[ee] = Qe * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, Re.b.prototype.thinInstanceSetMatrixAt = function(ee, Qe) {
- ... (143 more removed lines; see GitHub link above)
+     const dp = (0, Gt.memo)((function(tt) {
+       let {
+         wire: pt,
+         markers: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)();
+       return (0, Jt.jsxs)("div", {
+         ref: ht.bindRoot,
+         className: "FortsMarkers",
+         children: [(0, Jt.jsxs)("div", {
+           ref: ht.bindThawBar,
+           className: "FortsThawBar",
+           children: [(0, Jt.jsx)("span", {
+             children: Lt("snowballFortsHud:thawingFriend")
+ ... (80 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7067-L7409` → after: `L1566-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1566-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1566-L1583) · [Before (L7067-L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7067-L7409)

```diff
-     }, Re.b.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
-   },
-   44883: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => me,
-       h: () => fe
-     });
-     var le, Me, ae, Re, ne = je(44416),
-       Ye = je(44419),
-       re = je(44441),
-       oe = je(40942),
-       Ke = je(40916),
-       ie = je(44643),
-       Ae = je(40959),
- ... (327 more removed lines; see GitHub link above)
+     }));
+ 
+     function Wp(tt) {
+       let {
+         toast: pt,
+         className: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)(), Rt = function(tt) {
+         const [, pt] = (0, Gt.useState)(0);
+         (0, Gt.useEffect)((() => {
+           if (!tt) return;
+           const ht = [tt.until, tt.until + Bt].map((tt => window.setTimeout((() => {
+             pt((tt => tt + 1))
+           }), Math.max(0, tt - performance.now()))));
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7411-L7478` → after: `L1585-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1585-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1585-L1616) · [Before (L7411-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7411-L7478)

```diff
-           if (Re.fle(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
-             if (this._rotationQuaternion._isDirty = !1, ne = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Ke.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.fle(0, 0, 0))
-             }
-           } else ne = ee._TmpRotation, Ke.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, ne);
-           if (this._usePivotMatrix) {
-             const ee = Ke.m.Matrix[1];
-             Ke.b.ScalingToRef(Re.x, Re.y, Re.z, ee);
-             const Qe = Ke.m.Matrix[0];
-             ne.toRotationMatrix(Qe), this._pivotMatrix.multiplyToRef(ee, Ke.m.Matrix[4]), Ke.m.Matrix[4].multiplyToRef(Qe, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else Ke.b.ComposeToRef(Re, ne, Ye, this._localMatrix);
-           if (ae && ae.getWorldMatrix) {
-             if (Qe && ae.computeWorldMatrix(Qe), this.billboardMode) {
-               if (this._transformToBoneReferal) {
-                 const ee = this.parent;
-                 ee.getSkeleton().prepare(), ee.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Ke.m.Matrix[7])
- ... (52 more removed lines; see GitHub link above)
+         }), [tt]);
+         const ht = performance.now();
+         if (!tt || ht >= tt.until + Bt) return "hidden";
+         return ht >= tt.until ? "leaving" : "shown"
+       }(pt);
+       if ("hidden" === Rt || !pt) return null;
+       const [, At, bt, , Ut] = pt.wire, {
+         title: et,
+         detail: kt
+       } = function(tt, pt) {
+         switch (pt[0]) {
+           case "countdown":
+             return {
+               title: String(pt[1]), detail: ""
+             };
+           case "momentSoon":
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7481-L7504` → after: `L1619-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1619-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1619-L1709) · [Before (L7481-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7481-L7504)

```diff
-           this.JK.fle(1, 1, 1), this.position.fle(0, 0, 0), this.rotation.fle(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Ke.f.Identity()), this._worldMatrix = Ke.b.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(ee) {
-           return this.onAfterWorldMatrixUpdateObservable.add(ee), this
-         }
-         unregisterAfterWorldMatrixUpdate(ee) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(ee), this
-         }
-         getPositionInCameraSpace() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return ee || (ee = this.yE().activeCamera), Ke.q.TransformCoordinates(this.getAbsolutePosition(), ee.getViewMatrix())
-         }
-         getDistanceToCamera() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return ee || (ee = this.yE().activeCamera), this.getAbsolutePosition().subtract(ee.globalPosition).length()
- ... (8 more removed lines; see GitHub link above)
+           case "streakLost":
+           case "streakStopped":
+             return {
+               title: tt("streakLost" === pt[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: tt("snowballFortsHud:toastStreakEnded", {
+                 by: St(pt[1]),
+                 name: St(pt[2]),
+                 rows: pt[3]
+               })
+             };
+           case "streakYou":
+             return {
+               title: tt("snowballFortsHud:toastStreakYou", {
+                 count: pt[1]
+               }), detail: tt("snowballFortsHud:toastStreakYouDetail")
+             };
+           case "streakEnemy":
+ ... (75 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7507-L7662` → after: `L1712-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1712-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1712-L1806) · [Before (L7507-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7507-L7662)

```diff
-           return Me
-         }
-         serialize(ee) {
-           const Qe = re.c.Serialize(this, ee);
-           return Qe.type = this.getClassName(), Qe.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Qe), Qe.localMatrix = this.getPivotMatrix().XRe(), Qe.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Qe.QV = !0), re.c.AppendSerializedAnimation … [truncated]
-         }
-         getChildTransformNodes(Qe, je) {
-           const le = [];
-           return this._getDescendants(le, Qe, (Qe => (!je || je(Qe)) && Qe instanceof ee)), le
-         }
-         dispose(ee) {
-           let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.yE().stopAnimation(this), this.yE().removeTransformNode(this), this._parentContainer) {
-             const ee = this._parentContainer.transformNodes.indexOf(this);
-             ee > -1 && this._parentContainer.transformNodes.splice(ee, 1), this._parentContainer = null
-           }
- ... (140 more removed lines; see GitHub link above)
+           default: {
+             const [ht, Lt] = ct[pt[0]];
+             return {
+               title: tt(ht),
+               detail: Lt ? tt(Lt) : ""
+             }
+           }
+         }
+       }(Lt, At), mt = (0, Jt.jsxs)("div", {
+         className: Ot()(ht, `Tone-${bt}`, {
+           Leaving: "leaving" === Rt,
+           HasIcon: !!Ut
+         }),
+         children: [(0, Jt.jsx)(kp, {
+           icon: Ut,
+           className: `${ht}Badge`
+ ... (79 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7664-L7669` → after: `L1808-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1808-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1808-L1884) · [Before (L7664-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7664-L7669)

```diff
-           metadata: re
-         }, qe, Je), re && Object.defineProperty(ee, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: re
+           Lt = this.api.checkValid(this.localPlayerId) ? this.api.EY(this.localPlayerId) : null,
+           Rt = performance.now(),
+           bt = this.store.self.frozenEndsAt > Rt;
+         this.root && bt !== this.shownSelfFrozen && (this.shownSelfFrozen = bt, this.root.classList.toggle("SelfFrozen", bt)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((tt => {
+           let [pt] = tt;
+           return "frozenFriend" === pt
+         })).length));
+         let Ut = -1;
+         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
+         const Gt = (this.touch ? 3 : 2.5) * this.rootFontPx,
+           et = this.store.markers.map(((tt, pt) => pt)).sort(((tt, pt) => {
+             var ht, Lt;
+             return (null !== (ht = Fp[this.store.markers[tt][0]]) && void 0 !== ht ? ht : 9) - (null !== (Lt = Fp[this.store.markers[pt][0]]) && void 0 !== Lt ? Lt : 9)
+           }));
+         for (const kt of et) {
+           const [pt, et, mt, Tt, Ot, rt] = this.store.markers[kt], ft = this.markers.get(kt);
+ ... (61 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7671-L7680` → after: `L1886-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1886-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1886-L1929) · [Before (L7671-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7671-L7680)

```diff
-       })(), ee.BILLBOARDMODE_NONE = 0, ee.BILLBOARDMODE_X = 1, ee.BILLBOARDMODE_Y = 2, ee.BILLBOARDMODE_Z = 4, ee.BILLBOARDMODE_ALL = 7, ee.BILLBOARDMODE_USE_POSITION = 128, ee.BillboardUseParentOrientation = !1, ee._TmpRotation = Ke.f.Zero(), ee._TmpScaling = Ke.q.Zero(), ee._Tm … [truncated]
-     })();
- 
-     function Ne(ee, Qe, je) {
-       const le = re.c.Parse((() => new fe(ee.name, Qe)), ee, Qe, je);
-       if (ee.localMatrix ? le.setPreTransformMatrix(Ke.b.FromArray(ee.localMatrix)) : ee.pivotMatrix && le.setPivotMatrix(Ke.b.FromArray(ee.pivotMatrix)), le.sG(ee.isEnabled), le._waitingParsedUniqueId = ee.uniqueId, void 0 !== ee.parentId && (le._waitingParentId = ee.parentId),  … [truncated]
-         for (let Qe = 0; Qe < ee.animations.length; Qe++) {
-           const je = ee.animations[Qe],
-             Me = (0, Ae.c)("BABYLON.Animation");
-           Me && le.animations.push(Me.Parse(je))
+       }
+       spreadOnEdge(tt) {
+         const {
+           width: pt,
+           height: ht
+         } = this.viewport, Lt = Math.abs(tt.x - 50) / 100 >= Math.abs(tt.y - 50) / 100 - .001 && (tt.x < 10 || tt.x > 90);
+         for (let Rt = 0; Rt < 6; Rt++) {
+           if (!this.edgePlaced.some((Lt => Math.hypot((Lt.x - tt.x) / 100 * pt, (Lt.y - tt.y) / 100 * ht) < 48))) break;
+           Lt ? tt.y = Math.min(90, tt.y + 48 / ht * 100) : tt.x = Math.min(90, tt.x + 48 / pt * 100)
+         }
+         this.edgePlaced.push({
+           x: tt.x,
+           y: tt.y
+         })
+       }
+       showBar(tt) {
+ ... (28 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7682` → after: `L1931-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1931-L1939) · [Before (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7682)

```diff
-         ie.b.ParseAnimationRanges(le, ee, Qe)
+         if ((null === (Ut = Gt.paths[0]) || void 0 === Ut ? void 0 : Ut.getAttribute("d")) !== kt)
+           for (const At of Gt.paths) At.setAttribute("d", kt)
+       }
+       turnArrow(tt) {
+         const [pt, ht, Lt] = this.store.frozenBy;
+         if (!this.arrow || !pt || !this.api.checkValid(this.localPlayerId)) return;
+         const Rt = this.api.EY(this.localPlayerId),
+           At = Math.round(180 * (Math.atan2(ht - Rt[0], Lt - Rt[2]) - tt) / Math.PI);
+         At !== this.shownArrowDeg && (this.shownArrowDeg = At, this.arrow.style.transform = `rotate(${At}deg)`)
```

#### 49. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7686-L7700` → after: `L1942-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1942-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1942-L1985) · [Before (L7686-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7686-L7700)

```diff
-     let Pe = !1;
- 
-     function me() {
-       Pe || (Pe = !0, fe.Parse = Ne)
-     }(le = fe.prototype).k_ ?? (le.k_ = (0, we.k)("TransformNode", "k_")), (Me = fe.prototype).applyImpulse ?? (Me.applyImpulse = (0, we.k)("TransformNode", "applyImpulse")), (ae = fe.prototype).applyAngularImpulse ?? (ae.applyAngularImpulse = (0, we.k)("TransformNode", "applyAng … [truncated]
-   },
-   44849: (ee, Qe, je) => {
-     function le(ee, Qe, je) {
-       try {
-         const le = ee.next();
-         le.done ? Qe(le) : le.value ? le.value.then((() => {
-           le.value = void 0, Qe(le)
-         }), je) : Qe(le)
-       } catch (le) {
-         je(le)
+     const vp = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       Zp = tt => `${Math.max(0,(100-tt)/100*1.5).toFixed(1)}s`,
+       yp = "FortsHudActive";
+     class Np {
+       constructor(tt, pt, ht) {
+         this.api = tt, this.localPlayerId = pt, this.store = ht, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = tt => {
+           this.element = tt, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, document.body.classList.add(yp)
+       }
+       frame() {
+         const tt = this.element;
+         if (!tt) return;
+         const pt = performance.now(),
+           {
+             reloadEndsAt: ht,
+             reloadMs: Lt,
+ ... (28 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7703-L7706` → after: `L1988-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1988-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L1988-L2008) · [Before (L7703-L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7703-L7706)

```diff
- 
-     function Me() {
-       let ee, Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (je, Me, ae) => {
+     class wp {
+       constructor(tt) {
+         this.api = tt, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       }
+       add(tt, pt) {
+         const ht = document.createElement("div");
+         ht.className = "FortsSplat Froze", ht.hidden = !0;
+         for (let Rt = 0; Rt < 8; Rt++) {
+           const tt = document.createElement("i");
+           tt.style.rotate = 45 * Rt + "deg", ht.append(tt)
+         }
+         const Lt = document.createElement("b");
+         Lt.textContent = "FROZEN!", ht.append(Lt), this.root.append(ht), this.splats.push({
+           element: ht,
+           victimId: tt,
+           feet: pt,
+ ... (5 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7708-L7710` → after: `L2010-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2010-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L2010-L2020) · [Before (L7708-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7708-L7710)

```diff
-         void 0 === ee || Re - ee > Qe ? (ee = Re, setTimeout((() => {
-           le(je, Me, ae)
-         }), 0)) : le(je, Me, ae)
+         this.splats = this.splats.filter((ht => {
+           var Lt;
+           if (pt >= ht.until) return ht.element.remove(), !1;
+           const Rt = null !== (Lt = this.api.getPositionView(ht.victimId)) && void 0 !== Lt ? Lt : ht.feet;
+           this.target[0] = Rt[0], this.target[1] = Rt[1] + 1.1, this.target[2] = Rt[2];
+           const At = tt.projectWorldPosToViewport(this.target);
+           return (0, Pp.f)(ht.element, !At), At && (0, Pp.d)(ht.element, At.x, At.y), !0
+         }))
+       }
+       dispose() {
+         this.root.remove(), this.splats = []
```

#### 52. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L7713-L7741` → after: `L2023-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2023-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/321.js#L2023-L2103) · [Before (L7713-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/321.js#L7713-L7741)

```diff
- 
-     function ae(ee, Qe, je, le, Me) {
-       const ae = () => {
-         let Re;
-         const ne = ee => {
-           ee.done ? je(ee.value) : void 0 === Re ? Re = !0 : ae()
-         };
-         do {
-           Re = void 0, Me && Me.aborted ? le(new Error("Aborted")) : Qe(ee, ne, le), void 0 === Re && (Re = !1)
-         } while (Re)
-       };
-       ae()
-     }
- 
-     function Re(ee, Qe) {
-       let je;
- ... (13 more removed lines; see GitHub link above)
+     const xp = {
+       ...mt.h,
+       desktop: {
+         capacity: 1400,
+         perS: 120
+       },
+       touch: {
+         capacity: 600,
+         perS: 50
+       },
+       roofThickness: 1
+     };
+     const Hp = function(tt, pt, ht, Lt) {
+       let {
+         localPlayerId: Rt
+       } = Lt;
+ ... (65 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   44558: (ee, Qe, je) => {
+   44351: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L6-L9)

```diff
-       e: () => ne,
-       i: () => fe,
-       l: () => re,
-       m: () => Ye
+       b: () => et
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L11-L14` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L8-L40) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L11-L14)

```diff
-     var le = je(44355),
-       Me = je(42668),
-       ae = je(44487),
-       Re = je(44390);
+     var Lt = ht(6686);
+     const Rt = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function At(tt) {
+       return new Promise(((pt, ht) => {
+         tt.onsuccess = () => {
+           pt(tt.result)
+         }, tt.onerror = () => {
+           ht(tt.error)
+         }
+       }))
+     }
+ 
+     function bt(tt) {
+       return new Promise(((pt, ht) => {
+         tt.oncomplete = () => {
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16-L45` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L42-L43) · [Before (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L16-L45)

```diff
-       get mq() {
-         return this._isDisposed
-       }
-       constructor(ee, Qe, je) {
-         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           re = arguments.length > 7 ? arguments[7] : void 0,
-           oe = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Re.e)(), ee && ee.yE ? this._engine = ee.yE().Dw() : this._engine = ee, this._updatable = je, this._instanced = ne, this._divisor = re || 1, this._label = oe, Qe instanceof le.e ? (this._data = null, this._buffer = Qe) … [truncated]
-       }
-       createVertexBuffer(ee, Qe, je, le, Me) {
-         let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Re = arguments.length > 6 ? arguments[6] : void 0;
-         const ne = ae ? Qe : Qe * Float32Array.BYTES_PER_ELEMENT,
- ... (14 more removed lines; see GitHub link above)
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L47-L49` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L45-L46) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L47-L49)

```diff
-       create() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !ee && this._buffer || (ee = ee || this._data, ee && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ee), this._data = ee) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(ee, this._label), this._data = ee … [truncated]
+       get working() {
+         return !this.failed
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L51-L56` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L48-L52) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L51-L56)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
-           Me.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L59-L70` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L55-L58) · [Before (L59-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L59-L70)

```diff
-       update(ee) {
-         this.create(ee)
-       }
-       updateDirectly(ee, Qe, je) {
-         let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ee, le ? Qe : Qe * Float32Array.BYTES_PER_ELEMENT, je ? je * this.byteStride : void 0), this._data = 0 === Qe && void 0 === je ? ee : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       putRecording(tt) {
+         this.write(["recordings"], (pt => {
+           pt.objectStore("recordings").put(tt)
+         }))
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L72-L75` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L60-L67) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L72-L75)

```diff
-     }
-     class Ye {
-       get mq() {
-         return this._isDisposed
+       putVideoSequence(tt, pt, ht) {
+         this.write(["recordings", "videoSequences"], (Lt => {
+           Lt.objectStore("recordings").put(tt), Lt.objectStore("videoSequences").put({
+             recordingId: tt.recordingId,
+             segmentId: pt,
+             sequence: ht
+           })
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L77-L78` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L69-L74) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L77-L78)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
+       appendVideo(tt, pt) {
+         this.write(["videoHeaders", "videoChunks"], (ht => {
+           ht.objectStore("videoHeaders").put(tt);
+           const Lt = ht.objectStore("videoChunks");
+           for (const tt of pt) Lt.put(tt)
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L80-L82` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L76-L85) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L80-L82)

```diff
-       set instanceDivisor(ee) {
-         const Qe = 0 != ee;
-         this._instanceDivisor = ee, Qe !== this._instanced && (this._instanced = Qe, this._computeHashCode())
+       putVideoProgress(tt, pt) {
+         this.write(["videoProgress", "videoChunks"], (ht => {
+           if (ht.objectStore("videoProgress").put(tt), pt > 0) {
+             const {
+               recordingId: Lt,
+               segmentId: Rt
+             } = tt;
+             ht.objectStore("videoChunks").delete(IDBKeyRange.bound([Lt, Rt, 0], [Lt, Rt, pt], !1, !0))
+           }
+         }))
```

#### 11. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L84-L86` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L87-L90) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L84-L86)

```diff
-       get _maxVerticesCount() {
-         const ee = this.getData();
-         return ee ? Array.isArray(ee) ? ee.length / (this.byteStride / 4) - this.byteOffset / 4 : (ee.byteLength - this.byteOffset) / this.byteStride : 0
+       removeVideoChunks(tt, pt) {
+         this.write(["videoChunks"], (ht => {
+           ht.objectStore("videoChunks").delete(Gt(tt, pt))
+         }))
```

#### 12. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L88-L98` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L92-L95) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L88-L98)

```diff
-       constructor(ee, Qe, je, le, Me, Re, Ke, ie, Ae, we) {
-         let fe, Ne = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           Pe = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           me = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           pe = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = ee, "object" === typeof le && null !== le ? (fe = le.updatable ?? !1, Me = le.postponeInternalCreation, Re = le.stride, Ke = le.instanced, ie = le.offset, Ae = le.size, we = le.type, Ne = le.normalized ?? !1, Pe = le.useBytes ?? !1 … [truncated]
-           const ee = this.getData();
-           this.type = ee ? oe(ee) : Ye.FLOAT
-         } else this.type = we;
-         const ce = (0, ae.p)(this.type);
-         Pe ? (this._size = Ae || (Re ? Re / ce : re(je)), this.byteStride = Re || this._buffer.byteStride || this._size * ce, this.byteOffset = ie || 0) : (this._size = Ae || Re || re(je), this.byteStride = Re ? Re * ce : this._buffer.byteStride || this._size * ce, this.byteOffse … [truncated]
+       removeVideo(tt, pt) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (ht => {
+           ht.objectStore("videoHeaders").delete([tt, pt]), ht.objectStore("videoChunks").delete(Gt(tt, pt)), ht.objectStore("videoSequences").delete([tt, pt]), ht.objectStore("videoProgress").delete([tt, pt])
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L100-L120` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L97-L100) · [Before (L100-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L100-L120)

```diff
-       static _GetTypeHashIndex(ee) {
-         switch (ee) {
-           case Ye.BYTE:
-             return 0;
-           case Ye.UNSIGNED_BYTE:
-             return 1;
-           case Ye.SHORT:
-             return 2;
-           case Ye.UNSIGNED_SHORT:
-             return 3;
-           case Ye.INT:
-             return 4;
-           case Ye.UNSIGNED_INT:
-             return 5;
-           case Ye.FLOAT:
-             return 6;
- ... (5 more removed lines; see GitHub link above)
+       putTelemetry(tt) {
+         this.write(["telemetry"], (pt => {
+           pt.objectStore("telemetry").put(tt)
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L122-L123` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L102-L105) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L122-L123)

```diff
-       _computeHashCode() {
-         this.hashCode = (Ye._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       removeTelemetry(tt, pt) {
+         this.write(["telemetry"], (ht => {
+           ht.objectStore("telemetry").delete([tt, pt])
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L125-L126` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L107-L110) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L125-L126)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+       putDom(tt) {
+         this.write(["dom"], (pt => {
+           pt.objectStore("dom").put(tt)
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L128-L129` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L112-L119) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L128-L129)

```diff
-       getKind() {
-         return this._kind
+       queueDom(tt, pt, ht) {
+         this.write(["recordings", "dom", "domTail"], (Lt => {
+           Lt.objectStore("recordings").put(tt), Lt.objectStore("dom").put(pt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
+         }), (Lt => {
+           console.warn(`Session replay couldn't journal page recording chunk ${pt.sequence}; a closing tab may lose it.`, Lt), this.write(["recordings", "domTail"], (Lt => {
+             Lt.objectStore("recordings").put(tt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
+           }))
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L131-L132` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L121-L124) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L131-L132)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+       putDomTail(tt) {
+         this.tailRecordings.add(tt.recordingId), this.write(["domTail"], (pt => {
+           pt.objectStore("domTail").put(tt)
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L134-L135` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L126-L129) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L134-L135)

```diff
-       getData() {
-         return this._buffer.getData()
+       removeDomTail(tt, pt) {
+         this.write(["domTail"], (ht => {
+           ht.objectStore("domTail").delete(Gt(tt, pt))
+         }))
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L137-L139` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L131-L134) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L137-L139)

```diff
-       getFloatData(ee, Qe) {
-         const je = this.getData();
-         return je ? (0, ae.n)(je, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ee, Qe) : null
+       removeDom(tt, pt) {
+         this.write(["dom"], (ht => {
+           ht.objectStore("dom").delete([tt, pt])
+         }))
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L141-L142` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L136-L139) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L141-L142)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       putTimeline(tt) {
+         this.write(["timeline"], (pt => {
+           pt.objectStore("timeline").put(tt)
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L144-L145` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L141-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L144-L145)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       removeTimeline(tt, pt) {
+         0 !== pt.length && this.write(["timeline"], (ht => {
+           const Lt = ht.objectStore("timeline");
+           for (const Rt of pt) Lt.delete([tt, Rt])
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L147-L148` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L147-L149) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L147-L148)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, ae.p)(this.type)
+       async listRecordings() {
+         const tt = await this.open();
+         return await At(tt.transaction("recordings", "readonly").objectStore("recordings").getAll())
```
